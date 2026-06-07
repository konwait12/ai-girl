const http = require("node:http");
const fs = require("node:fs/promises");
const path = require("node:path");
const { URL } = require("node:url");

const PORT = Number(process.env.PORT || 4173);
const PUBLIC_DIR = path.join(__dirname, "public");
const MAX_BODY_BYTES = 1024 * 1024;
const SERVER_API_KEY = process.env.LIORA_API_KEY || process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY || "";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp"
};

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
}

function sendText(res, status, text, contentType = "text/plain; charset=utf-8") {
  res.writeHead(status, { "Content-Type": contentType });
  res.end(text);
}

async function readJson(req) {
  let total = 0;
  const chunks = [];

  for await (const chunk of req) {
    total += chunk.length;
    if (total > MAX_BODY_BYTES) {
      throw new Error("Request body is too large.");
    }
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

function normalizeTarget(endpoint, mode) {
  const fallback =
    mode === "responses"
      ? "https://api.openai.com/v1/responses"
      : "https://api.openai.com/v1/chat/completions";
  const target = new URL(endpoint || fallback);

  if (!["https:", "http:"].includes(target.protocol)) {
    throw new Error("Only http/https endpoints are supported.");
  }

  if (mode === "chat") {
    const cleanPath = target.pathname.replace(/\/+$/, "");
    if (!cleanPath || cleanPath === "/" || cleanPath === "/v1" || cleanPath === "/beta") {
      target.pathname = `${cleanPath === "/" ? "" : cleanPath}/chat/completions`;
    }
  }

  return target;
}

function buildPayload(body) {
  const mode = body.mode === "responses" ? "responses" : "chat";
  const messages = Array.isArray(body.messages) ? body.messages : [];
  const cleanMessages = messages
    .filter((message) => ["user", "assistant"].includes(message.role))
    .map((message) => ({
      role: message.role,
      content: String(message.content || "").slice(0, 12000)
    }));

  if (mode === "responses") {
    return {
      payload: {
        model: body.model || "gpt-4.1-mini",
        instructions: String(body.instructions || ""),
        input: cleanMessages,
        temperature: Number(body.temperature ?? 0.75)
      },
      mode
    };
  }

  return {
    payload: {
      model: body.model || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: String(body.instructions || "")
        },
        ...cleanMessages
      ],
      temperature: Number(body.temperature ?? 0.75)
    },
    mode
  };
}

function extractResponseText(data) {
  if (typeof data?.output_text === "string" && data.output_text.trim()) {
    return data.output_text.trim();
  }

  if (Array.isArray(data?.output)) {
    const parts = [];
    for (const item of data.output) {
      if (!Array.isArray(item?.content)) continue;
      for (const content of item.content) {
        if (typeof content?.text === "string") parts.push(content.text);
        if (typeof content?.output_text === "string") parts.push(content.output_text);
      }
    }
    if (parts.length) return parts.join("\n").trim();
  }

  return "";
}

function extractChatText(data) {
  return data?.choices?.[0]?.message?.content?.trim() || "";
}

async function handleChat(req, res) {
  try {
    const body = await readJson(req);

    if (!body.apiKey && !SERVER_API_KEY) {
      sendJson(res, 400, {
        error: "Missing API key. Add one in API Settings or set LIORA_API_KEY, DEEPSEEK_API_KEY, or OPENAI_API_KEY on the server."
      });
      return;
    }

    const { payload, mode } = buildPayload(body);
    const target = normalizeTarget(body.endpoint, mode);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);

    const upstream = await fetch(target, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${body.apiKey || SERVER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    clearTimeout(timeout);

    const raw = await upstream.text();
    let data;
    try {
      data = raw ? JSON.parse(raw) : {};
    } catch {
      data = { raw };
    }

    if (!upstream.ok) {
      sendJson(res, upstream.status, {
        error: data?.error?.message || data?.message || raw || "Provider request failed."
      });
      return;
    }

    const text = mode === "responses" ? extractResponseText(data) : extractChatText(data);
    sendJson(res, 200, {
      text: text || "我收到了，但这次模型没有返回可显示的文本。",
      provider: mode
    });
  } catch (error) {
    sendJson(res, 500, {
      error: error.name === "AbortError" ? "Provider request timed out." : error.message
    });
  }
}

async function serveStatic(req, res) {
  const parsed = new URL(req.url, `http://${req.headers.host}`);
  const cleanPath = decodeURIComponent(parsed.pathname);
  const requested = cleanPath === "/" ? "/index.html" : cleanPath;
  const filePath = path.normalize(path.join(PUBLIC_DIR, requested));

  if (!filePath.startsWith(PUBLIC_DIR)) {
    sendText(res, 403, "Forbidden");
    return;
  }

  try {
    const data = await fs.readFile(filePath);
    const contentType = mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    const noStore = [".html", ".js", ".css", ".webmanifest"].includes(path.extname(filePath).toLowerCase());
    res.writeHead(200, {
      "Content-Type": contentType,
      "Cache-Control": noStore ? "no-store" : "public, max-age=3600"
    });
    res.end(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      const index = await fs.readFile(path.join(PUBLIC_DIR, "index.html"));
      sendText(res, 200, index, mimeTypes[".html"]);
      return;
    }
    sendText(res, 500, error.message);
  }
}

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url.startsWith("/api/chat")) {
    handleChat(req, res);
    return;
  }

  if (req.method === "GET" && req.url.startsWith("/api/health")) {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "GET" || req.method === "HEAD") {
    serveStatic(req, res);
    return;
  }

  sendText(res, 405, "Method not allowed");
});

server.listen(PORT, () => {
  console.log(`Virtual Girlfriend Mobile running at http://localhost:${PORT}`);
});
