const CACHE_NAME = "liora-local-20260607-media-profile";
const CORE_ASSETS = [
  "/",
  "/index.html",
  "/styles.css",
  "/app.js",
  "/manifest.webmanifest",
  "/icon.svg",
  "/assets/anime-liora.svg",
  "/assets/vn-room.svg",
  "/assets/liora.png",
  "/assets/cozy-room.png",
  ...Array.from({ length: 26 }, (_, index) => `/assets/kon/kon-${String(index + 1).padStart(2, "0")}.jpg`)
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
        .keys()
        .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
        .then(() => clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const request = event.request;
  const freshFirst = request.mode === "navigate" || ["document", "script", "style", "manifest"].includes(request.destination);

  event.respondWith(
    freshFirst
      ? fetch(request)
          .then((response) => {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            return response;
          })
          .catch(() => caches.match(request))
      : caches.match(request).then((cached) => {
          if (cached) return cached;
          return fetch(request).then((response) => {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            return response;
          });
        })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const targetUrl = data.url || "/";
  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          const clientUrl = new URL(client.url);
          const target = new URL(targetUrl, clientUrl.origin);
          if (clientUrl.origin === target.origin && "focus" in client) {
            if ("navigate" in client) return client.navigate(target.href).then((focused) => (focused || client).focus());
            return client.focus();
          }
        }
        if (clients.openWindow) return clients.openWindow(targetUrl);
        return null;
      })
  );
});
