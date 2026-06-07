const APP_VERSION = 46;
const STORAGE_KEY = "liora-local-archive";
const LEGACY_STORAGE_KEYS = [
  "liora-local-archive-v46",
  "liora-local-archive-v45",
  "liora-local-archive-v44",
  "liora-local-archive-v43",
  "liora-local-archive-v42",
  "liora-local-archive-v41",
  "liora-local-archive-v40",
  "liora-local-archive-v39",
  "liora-local-archive-v38",
  "liora-local-archive-v37",
  "liora-local-archive-v36",
  "liora-local-archive-v35",
  "liora-local-archive-v34",
  "liora-local-archive-v33",
  "liora-local-archive-v32",
  "liora-local-archive-v31",
  "liora-local-archive-v30",
  "liora-local-archive-v29",
  "liora-local-archive-v28",
  "liora-local-archive-v27",
  "liora-local-archive-v26",
  "liora-local-archive-v25",
  "liora-local-archive-v24",
  "liora-local-archive-v23",
  "liora-local-archive-v22",
  "liora-local-archive-v21",
  "liora-local-archive-v20",
  "liora-local-archive-v19",
  "liora-local-archive-v18",
  "liora-local-archive-v17",
  "liora-local-archive-v16",
  "liora-local-archive-v15",
  "liora-local-archive-v14",
  "liora-local-archive-v13",
  "liora-local-archive-v12",
  "liora-local-archive-v11",
  "liora-local-archive-v10",
  "liora-local-archive-v9",
  "liora-local-archive-v8",
  "liora-local-archive-v7",
  "liora-local-archive-v6"
];
const MAX_CONTEXT_CHARS = 1_000_000;
const MEMORY_LIMIT_CHARS = 2_400;
const DEFAULT_THREAD_CONTEXT_CHARS = 28_000;
const DEFAULT_GROUP_CONTEXT_CHARS = 36_000;
const DEFAULT_ARCHIVE_LIMIT_CHARS = 140_000;
const ADVANCED_MEMORY_LIMIT_CHARS = 4_000;

const DEFAULT_ENDPOINTS = {
  responses: "https://api.openai.com/v1/responses",
  chat: "https://api.deepseek.com/chat/completions"
};

const PROVIDER_PRESETS = [
  {
    id: "deepseek-v4-pro",
    label: "DeepSeek V4 Pro",
    detail: "高质量",
    mode: "chat",
    endpoint: "https://api.deepseek.com/chat/completions",
    model: "deepseek-v4-pro"
  },
  {
    id: "deepseek-v4-flash",
    label: "DeepSeek V4 Flash",
    detail: "快速",
    mode: "chat",
    endpoint: "https://api.deepseek.com/chat/completions",
    model: "deepseek-v4-flash"
  },
  {
    id: "openai",
    label: "OpenAI",
    detail: "Responses",
    mode: "responses",
    endpoint: "https://api.openai.com/v1/responses",
    model: "gpt-4.1-mini"
  }
];

const THEME_PRESETS = {
  sakura: { label: "樱金", rose: "#ef9aaa", gold: "#f4c76e", mint: "#9fd3b4", navy: "#171625" },
  mint: { label: "薄荷", rose: "#86d8c2", gold: "#d9f59d", mint: "#9fd3b4", navy: "#142323" },
  violet: { label: "夜紫", rose: "#b99cff", gold: "#ffca85", mint: "#8fd8e8", navy: "#171426" },
  blue: { label: "奶蓝", rose: "#9ec5ff", gold: "#ffd6a5", mint: "#c2ead6", navy: "#12192a" }
};

const AVATAR_LIBRARY = Array.from({ length: 26 }, (_, index) => ({
  id: `kon-${String(index + 1).padStart(2, "0")}`,
  name: `默认角色图 ${String(index + 1).padStart(2, "0")}`,
  src: `assets/kon/kon-${String(index + 1).padStart(2, "0")}.jpg`
}));

Object.assign(THEME_PRESETS.sakura, { label: "樱金" });
Object.assign(THEME_PRESETS.mint, { label: "薄荷" });
Object.assign(THEME_PRESETS.violet, { label: "夜紫" });
Object.assign(THEME_PRESETS.blue, { label: "奶蓝" });

const ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>',
  messages: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>',
  card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 13h8M8 17h5"/></svg>',
  settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.8 1.8 0 0 0 .36 2l.05.05a2.1 2.1 0 1 1-2.97 2.97l-.05-.05a1.8 1.8 0 0 0-2-.36 1.8 1.8 0 0 0-1.09 1.65V21a2.1 2.1 0 1 1-4.2 0v-.07A1.8 1.8 0 0 0 8.5 19.3a1.8 1.8 0 0 0-2 .36l-.05.05a2.1 2.1 0 1 1-2.97-2.97l.05-.05a1.8 1.8 0 0 0 .36-2A1.8 1.8 0 0 0 2.25 13H2a2.1 2.1 0 1 1 0-4.2h.07A1.8 1.8 0 0 0 3.7 7.5a1.8 1.8 0 0 0-.36-2l-.05-.05a2.1 2.1 0 1 1 2.97-2.97l.05.05a1.8 1.8 0 0 0 2 .36H8.5A1.8 1.8 0 0 0 9.57 1.25V1a2.1 2.1 0 1 1 4.2 0v.07a1.8 1.8 0 0 0 1.09 1.65 1.8 1.8 0 0 0 2-.36l.05-.05a2.1 2.1 0 1 1 2.97 2.97l-.05.05a1.8 1.8 0 0 0-.36 2v.18A1.8 1.8 0 0 0 21.75 9H22a2.1 2.1 0 1 1 0 4.2h-.07A1.8 1.8 0 0 0 19.4 15Z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 5v14M5 12h14"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m8 5 12 7-12 7Z"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m15 18-6-6 6-6"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M19 16v4M17 18h4"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M6 8h12v3a6 6 0 0 1-12 0Z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m20 6-11 11-5-5"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>',
  forward: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M13 17l5-5-5-5"/><path d="M6 18v-2a4 4 0 0 1 4-4h8"/></svg>',
  scissors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.6 8.6 19 19"/><path d="M8.6 15.4 19 5"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="m21 15-5-5L5 19"/></svg>',
  voice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 10v4h4l5 5V5L9 10Z"/><path d="M18 9a5 5 0 0 1 0 6"/><path d="M20.5 6.5a9 9 0 0 1 0 11"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 4h12v18l-6-4-6 4Z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m15 4 5 5-4 1-4 8-2-2-4 4-2-2 4-4-2-2 8-4Z"/></svg>',
  smile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/></svg>',
  memory: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M6 4h10l2 2v14H6z"/><path d="M9 9h6M9 13h6M9 17h3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  tools: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 7h16M4 12h16M4 17h10"/><circle cx="18" cy="17" r="2"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>'
};

const BUILTIN_BACKGROUNDS = [
  { id: "vn-room", name: "视觉小说房间", kind: "image", src: "assets/vn-room.svg" },
  { id: "cozy-room", name: "Cozy Photo", kind: "image", src: "assets/cozy-room.png" },
  {
    id: "sakura-desk",
    name: "樱色桌面",
    kind: "css",
    value: "linear-gradient(135deg, rgba(255,210,224,.96), rgba(244,199,110,.66)), radial-gradient(circle at 20% 18%, #fff7ef, transparent 34%)"
  },
  {
    id: "mint-night",
    name: "薄荷夜景",
    kind: "css",
    value: "linear-gradient(145deg, rgba(18,24,38,.98), rgba(69,93,96,.92)), radial-gradient(circle at 76% 12%, rgba(159,211,180,.45), transparent 28%)"
  }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const screen = $("#screen");

canonicalizeVisibleUrl();

let state = loadState();
let editingCharacterId = null;
let editingGroupId = null;
let characterDraft = null;
let activeCharacterEditorItem = "";
let draftAvatar = "";
let sending = false;
let autoTalkTimer = null;
let autoTalkTimerGroupId = null;
let autoTalkInFlight = false;
let companionPulseTimer = null;
let companionPulseInFlight = false;
let avatarUploadTarget = "character";
let followUpTimer = null;
let followUpInFlight = false;
let threadHistoryQuery = "";
let threadHistorySort = state.settings.chat?.historyDefaultSort || "desc";
let memorySearchQuery = "";
let activeSettingsSection = "";
let selectionMode = false;
let selectedMessageIds = [];
let actionMenuMessageId = "";
let forwardMode = "";
let capturedShareImage = null;
let longPressTimer = null;
let profileCharacterId = "";
let threadCardActionCharacterId = "";
let deleteArchiveCharacterId = "";
let threadSearchQuery = "";
let groupActionId = "";
let threadSearchTimer = null;
let chatToolsOpen = false;
let quotedMessageId = "";
let favoritesOpen = false;
let chatSearchOpen = false;
let chatSearchQuery = "";
let highlightedMessageId = "";
let imagePreviewMessageId = "";
let forwardedPreviewMessageId = "";
let memoryPanelOpen = false;
let actionPanelOpen = false;
let backgroundUploadTarget = "app";
let expandedTextareaSource = null;
let activeSettingsItem = "";
let activeThreadSettingsItem = "";
let notificationPermissionStatus = readNotificationPermission();
let speechVoices = [];
let speakingMessageId = "";

applyLocationOverrides();
applyTheme();

function icon(name) {
  return ICONS[name] || "";
}

function uid(prefix) {
  if (crypto?.randomUUID) return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function nowIso() {
  return new Date().toISOString();
}

function defaultUserProfile() {
  return {
    displayName: "你",
    avatar: "",
    pronouns: "",
    persona: "",
    selfIntro: "",
    roleInChats: "用户本人，不是任何角色卡，也不是群成员名单里的角色。",
    conversationStyle: "",
    emotionalNeeds: "",
    dailyRhythm: "",
    relationship: "长期聊天对象与共同回忆的参与者。",
    preferences: "",
    hobbies: "",
    likes: "",
    dislikes: "",
    boundaries: "",
    privacyRules: "",
    secrets: "",
    goals: "",
    reminderPreferences: ""
  };
}

function normalizeUserProfile(input = {}) {
  const defaults = defaultUserProfile();
  const profile = { ...defaults, ...(input || {}) };
  for (const key of Object.keys(defaults)) {
    profile[key] = String(profile[key] ?? defaults[key] ?? "");
  }
  profile.displayName = profile.displayName.trim() || "你";
  profile.pronouns = profile.pronouns.trim();
  profile.roleInChats = profile.roleInChats.trim() || defaults.roleInChats;
  return profile;
}

function defaultCharacterProfile() {
  return {
    speechStyle: "",
    groupStyle: "",
    relationshipStance: "",
    initiativeLevel: 55,
    emotionalTendency: "",
    likes: "",
    dislikes: "",
    boundaries: "",
    secrets: "",
    shareTendency: "character",
    voiceProvider: "",
    voiceName: "",
    voiceSampleText: "",
    live2dModelPath: "",
    live2dMotion: "",
    promptTemplate: "balanced"
  };
}

function normalizeCharacterProfile(input = {}) {
  const defaults = defaultCharacterProfile();
  const profile = { ...defaults, ...(input || {}) };
  profile.initiativeLevel = Math.min(100, Math.max(0, Number(profile.initiativeLevel || defaults.initiativeLevel)));
  profile.shareTendency = ["private", "group", "balanced", "reserved", "character"].includes(profile.shareTendency)
    ? profile.shareTendency
    : defaults.shareTendency;
  profile.promptTemplate = ["balanced", "warm", "concise", "dramatic", "coaching"].includes(profile.promptTemplate)
    ? profile.promptTemplate
    : defaults.promptTemplate;
  return profile;
}

function characterProfile(character) {
  if (!character) return defaultCharacterProfile();
  character.profile = normalizeCharacterProfile(character.profile);
  return character.profile;
}

function defaultChatSettings() {
  return {
    unreadBadges: true,
    clearUnreadOnOpen: true,
    keepDrafts: true,
    showSenderAvatars: true,
    recentLimit: 50,
    treatParenthesesAsAction: true,
    quoteReplies: true,
    enterToSend: false,
    imagePreview: true,
    longPressActions: true,
    forwardAsCards: true,
    captureScreenshots: true,
    multiSelect: true,
    forwardedTriggersReply: true,
    assistantMessageStyle: "multi",
    assistantMaxSegments: 5,
    historyDefaultSort: "desc",
    historyGroupByDate: true,
    historyKeepSearch: false,
    historyConfirmDelete: true
  };
}

function defaultCompanionSettings() {
  return {
    mentionPriority: true,
    groupEventSharing: true,
    privateEventSharing: true,
    delayedFollowUps: true,
    secretHandling: "character",
    eventCooldownMinutes: 20,
    quietHoursEnabled: false,
    quietStart: "23:30",
    quietEnd: "08:00",
    proactiveInQuietHours: false,
    idleCompanionEnabled: true,
    idleMinMinutes: 90,
    idleMaxMinutes: 240,
    dailyTotalNotificationLimit: 60,
    dailyThreadNotificationLimit: 10,
    idleUnlimited: false,
    androidKeepAlive: false,
    trackConversationTime: true,
    conversationGapMemoryEnabled: true,
    conversationGapMemoryHours: 5
  };
}

function defaultNotificationSettings() {
  return {
    enabled: true,
    browserNotifications: true,
    inAppToasts: true,
    notifyPrivateInvites: true,
    notifyGroupAutotalk: true,
    notifyForwardReplies: true,
    notifyPrivateShares: true,
    notifyIdleCompanion: true,
    notifyOrdinaryReplies: false,
    respectThreadMute: true,
    followQuietHours: true,
    showBodyPreview: true,
    vibrate: true,
    androidBridge: true
  };
}

function defaultMediaSettings() {
  return {
    voiceReplyEnabled: false,
    autoPlayVoice: false,
    ttsProvider: "浏览器本地",
    ttsModel: "",
    ttsVoiceURI: "",
    ttsRate: 1,
    ttsPitch: 1,
    voiceTestText: "今天想听我怎么说话？",
    saveScreenshotsToGallery: true,
    keepForwardedImages: true,
    galleryAutoCleanup: false,
    live2dEnabled: false,
    live2dModelPath: "",
    localModelNote: ""
  };
}

function defaultPrivacySettings() {
  return {
    localOnlyMode: true,
    showLocalStorageNotice: true,
    requireConfirmBeforeImport: true,
    requireConfirmBeforeClear: true,
    clipboardPermissionHint: true,
    notificationPermissionHint: false,
    microphonePermissionHint: false,
    exportIncludesApiKey: false,
    crashLogEnabled: false
  };
}

function defaultDiagnosticsState() {
  return {
    logs: [],
    apiTests: [],
    lastHealthCheckAt: "",
    lastStorageCleanupAt: "",
    lastExportAt: ""
  };
}

function defaultEventState() {
  return {
    companion: [],
    followUps: [],
    sessions: [],
    activeSessionId: ""
  };
}

function defaultDiscoverState() {
  return {
    draft: "",
    selectedCharacterId: "",
    posts: []
  };
}

function defaultThreadSettings(type = "single") {
  return {
    contextLimit: type === "group" ? DEFAULT_GROUP_CONTEXT_CHARS : DEFAULT_THREAD_CONTEXT_CHARS,
    archiveLimit: DEFAULT_ARCHIVE_LIMIT_CHARS,
    autoCompress: true,
    idleCompanionMode: "inherit",
    dailyIdleLimitMode: "inherit",
    dailyIdleLimit: 10,
    conversationTimeMode: "inherit",
    conversationGapMemoryMode: "inherit",
    conversationGapMemoryHours: 0,
    modelInstruction: ""
  };
}

function defaultArchiveState() {
  return {
    summary: "",
    compressedUntil: 0,
    updatedAt: ""
  };
}

function defaultAdvancedMemory() {
  return {
    user: "",
    sharedStories: "",
    characters: {},
    privateInvites: {},
    scoped: defaultScopedMemory()
  };
}

function defaultCharacterMemory() {
  return {
    userStory: "",
    groupStory: "",
    keyFacts: ""
  };
}

function defaultScopedMemory() {
  return {
    groups: {},
    singles: {}
  };
}

function defaultGroupScopedMemory() {
  return {
    shared: "",
    user: "",
    members: {},
    updatedAt: ""
  };
}

function defaultGroupMemberMemory() {
  return {
    relationship: "",
    story: "",
    keyFacts: ""
  };
}

function defaultSingleScopedMemory() {
  return {
    userStory: "",
    keyFacts: "",
    updatedAt: ""
  };
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function initials(name) {
  return String(name || "AI").trim().slice(0, 2).toUpperCase();
}

function fallbackAvatar(character) {
  const a = character?.avatarTone?.[0] || "#3d365a";
  const b = character?.avatarTone?.[1] || "#ef9aaa";
  const label = escapeHtml(initials(character?.name));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 420"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="420" rx="24" fill="url(#g)"/><circle cx="238" cy="70" r="24" fill="#f4c76e"/><path d="M70 340c24-88 88-132 160-102 39 17 60 51 70 102Z" fill="#fff1db" opacity=".62"/><circle cx="158" cy="177" r="83" fill="#ffd0bd"/><path d="M72 174c13-98 91-151 173-94 42 29 57 88 44 140-32-62-89-93-175-66-11 30-22 54-42 80-11-24-12-49 0-60Z" fill="#241b25"/><circle cx="130" cy="185" r="10" fill="#241b25"/><circle cx="196" cy="185" r="10" fill="#241b25"/><path d="M139 238c25 18 52 18 78 0" fill="none" stroke="#b45f72" stroke-width="9" stroke-linecap="round"/><text x="160" y="382" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="42" font-weight="900" fill="#fff7ef">${label}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function canonicalizeVisibleUrl() {
  const params = new URLSearchParams(location.search);
  const removable = ["v", "fresh", "bust", "cache", "_", "t"];
  const hadTemporaryParam = removable.some((key) => params.has(key));
  if (!hadTemporaryParam) return;
  for (const key of removable) params.delete(key);
  const query = params.toString();
  const clean = `${location.pathname}${query ? `?${query}` : ""}${location.hash || ""}`;
  history.replaceState(history.state, "", clean);
}

function loadState() {
  try {
    const keys = [STORAGE_KEY, ...LEGACY_STORAGE_KEYS];
    for (const key of keys) {
      const raw = localStorage.getItem(key);
      if (raw) return migrateState(JSON.parse(raw));
    }
  } catch (error) {
    console.warn("State load failed:", error);
  }
  return createDefaultState();
}

function readNotificationPermission() {
  if (!("Notification" in window)) return "unsupported";
  return Notification.permission || "default";
}

function applyLocationOverrides() {
  const params = new URLSearchParams(location.search);
  const view = params.get("view");
  const chatId = params.get("chatId");
  const groupId = params.get("groupId");
  const characterId = params.get("characterId");
  const threadType = params.get("threadType") || params.get("type");
  if (["home", "chats", "chat", "discover", "cards", "memories", "profile", "settings"].includes(view)) state.currentView = view;
  if (threadType === "group" && groupId) {
    const group = state.groups.find((item) => item.id === groupId);
    if (group) {
      state.activeGroupId = group.id;
      state.currentThreadType = "group";
      state.chatMode = "group";
      if (view === "chat") state.currentView = "chat";
    }
  } else if (threadType === "single" || chatId || characterId) {
    const chat = chatId
      ? state.chats.find((item) => item.id === chatId)
      : characterId && state.characters.some((item) => item.id === characterId)
        ? latestChatForCharacter(characterId)
        : null;
    if (chat) {
      state.activeCharacterId = chat.characterId;
      state.activeChatId = chat.id;
      state.currentThreadType = "single";
      state.chatMode = "single";
      if (view === "chat") state.currentView = "chat";
    }
  }
}

function migrateState(input) {
  const fresh = createDefaultState();
  const incomingSettings = input.settings || {};
  const legacyDisplayName = incomingSettings.userProfile?.displayName || incomingSettings.userName || fresh.settings.userName;
  const sourceCharacters = Array.isArray(input.characters) && input.characters.length ? input.characters : fresh.characters;
  const sourceCharacterIds = new Set(sourceCharacters.map((character) => character.id));
  const settings = {
    ...fresh.settings,
    ...incomingSettings,
    userName: legacyDisplayName,
    userProfile: normalizeUserProfile({
      ...fresh.settings.userProfile,
      ...(incomingSettings.userProfile || {}),
      displayName: legacyDisplayName
    }),
    memory: { ...fresh.settings.memory, ...(incomingSettings.memory || {}) },
    ui: { ...fresh.settings.ui, ...(incomingSettings.ui || {}) },
    chat: { ...fresh.settings.chat, ...(incomingSettings.chat || {}) },
    companion: { ...fresh.settings.companion, ...(incomingSettings.companion || {}) },
    media: { ...fresh.settings.media, ...(incomingSettings.media || {}) },
    notifications: { ...fresh.settings.notifications, ...(incomingSettings.notifications || {}) },
    privacy: { ...fresh.settings.privacy, ...(incomingSettings.privacy || {}) }
  };
  if (settings.ui.appTitle === "K-ON Archive") settings.ui.appTitle = fresh.settings.ui.appTitle;
  if (typeof settings.extraInstruction === "string" && settings.extraInstruction.includes("轻音部氛围")) {
    settings.extraInstruction = fresh.settings.extraInstruction;
  }
  const merged = {
    ...fresh,
    ...input,
    version: APP_VERSION,
    settings,
    currentView: "home",
    currentThreadType: input.currentThreadType || "single",
    chatMode: input.chatMode || "single",
    chatReturnView: ["home", "chats", "discover", "cards", "memories", "profile"].includes(input.chatReturnView) ? input.chatReturnView : "chats",
    characters: sourceCharacters,
    chats: Array.isArray(input.chats) && input.chats.length
      ? normalizeChats(input.chats.filter((chat) => sourceCharacterIds.has(chat.characterId)), sourceCharacters)
      : fresh.chats,
    groups: Array.isArray(input.groups) && input.groups.length ? input.groups : fresh.groups,
    memory: {
      ...fresh.memory,
      ...(input.memory || {}),
      threads: { ...fresh.memory.threads, ...(input.memory?.threads || {}) }
    },
    events: normalizeEventState(input.events || fresh.events),
    discover: normalizeDiscoverState(input.discover || fresh.discover),
    diagnostics: {
      ...fresh.diagnostics,
      ...(input.diagnostics || {})
    },
    customBackgrounds: Array.isArray(input.customBackgrounds) ? input.customBackgrounds : []
  };
  merged.characters = merged.characters.map((character) => ({
    ...character,
    pinnedAt: character.pinnedAt || "",
    muted: Boolean(character.muted),
    draft: typeof character.draft === "string" ? character.draft : "",
    profile: normalizeCharacterProfile(character.profile)
  }));
  merged.groups = normalizeGroups(merged.groups, merged.characters);
  migrateScopedMemoriesForState(merged);

  if (!merged.characters.length) {
    merged.activeCharacterId = "";
    merged.activeChatId = "";
    merged.activeGroupId = null;
    merged.currentThreadType = "single";
    merged.chatMode = "single";
    merged.chats = [];
    merged.groups = [];
    return merged;
  }

  if (!merged.characters.some((character) => character.id === merged.activeCharacterId)) {
    merged.activeCharacterId = merged.characters[0].id;
  }

  const chats = merged.chats.filter((chat) => chat.characterId === merged.activeCharacterId);
  if (!chats.some((chat) => chat.id === merged.activeChatId)) {
    merged.activeChatId = chats[0]?.id || createChatForCharacter(merged.activeCharacterId, merged, false)?.id || "";
  }

  if (!merged.groups.some((group) => group.id === merged.activeGroupId)) {
    merged.activeGroupId = merged.groups[0]?.id || null;
  }

  return merged;
}

function migrateScopedMemoriesForState(target) {
  target.memory = {
    shared: "",
    threads: {},
    ...(target.memory || {}),
    threads: { ...(target.memory?.threads || {}) }
  };
  const advanced = {
    ...defaultAdvancedMemory(),
    ...(target.memory.advanced || {}),
    characters: { ...(target.memory.advanced?.characters || {}) },
    privateInvites: { ...(target.memory.advanced?.privateInvites || {}) },
    scoped: normalizeScopedMemory(target.memory.advanced?.scoped)
  };
  for (const character of target.characters || []) {
    const legacy = {
      ...defaultCharacterMemory(),
      ...(advanced.characters[character.id] || {})
    };
    advanced.characters[character.id] = legacy;
    advanced.scoped.singles[character.id] = {
      ...defaultSingleScopedMemory(),
      ...(advanced.scoped.singles[character.id] || {}),
      userStory: advanced.scoped.singles[character.id]?.userStory || legacy.userStory || "",
      keyFacts: advanced.scoped.singles[character.id]?.keyFacts || legacy.keyFacts || ""
    };
  }
  for (const group of target.groups || []) {
    const groupMemory = {
      ...defaultGroupScopedMemory(),
      ...(advanced.scoped.groups[group.id] || {}),
      members: { ...(advanced.scoped.groups[group.id]?.members || {}) }
    };
    for (const characterId of group.memberIds || []) {
      groupMemory.members[characterId] = {
        ...defaultGroupMemberMemory(),
        ...(groupMemory.members[characterId] || {})
      };
    }
    advanced.scoped.groups[group.id] = groupMemory;
  }
  target.memory.advanced = advanced;
}

function normalizeChats(chats, characters = []) {
  return (chats || []).map((chat) => {
    const updatedAt = chat.updatedAt || chat.createdAt || nowIso();
    const character = characters.find((item) => item.id === chat.characterId);
    return {
      ...chat,
      title: cleanProductCopy(chat.title),
      messages: Array.isArray(chat.messages)
        ? chat.messages.map((message) => ({ ...message, content: cleanProductCopy(message.content) }))
        : [],
      createdAt: chat.createdAt || updatedAt,
      updatedAt,
      readAt: chat.readAt || chat.lastReadAt || updatedAt,
      backgroundId: chat.backgroundId || character?.backgroundId || "vn-room",
      settings: { ...defaultThreadSettings("single"), ...(chat.settings || {}) },
      archive: { ...defaultArchiveState(), ...(chat.archive || {}) }
    };
  });
}

function normalizeGroups(groups, characters) {
  const characterIds = new Set(characters.map((character) => character.id));
  const normalized = (groups || [])
    .map((group) => {
      const updatedAt = group.updatedAt || group.createdAt || nowIso();
      return {
        ...group,
        title: cleanProductCopy(group.title),
        topic: cleanProductCopy(group.topic),
        memberIds: [...new Set(group.memberIds || [])].filter((id) => characterIds.has(id)),
        messages: Array.isArray(group.messages)
          ? group.messages.map((message) => {
              const speaker = characters.find((character) => character.id === message.characterId);
              return {
                ...message,
                content:
                  message.role === "assistant" && speaker
                    ? sanitizeSpeakerText(message.content, speaker, characters)
                    : cleanProductCopy(message.content)
              };
            })
          : [],
        createdAt: group.createdAt || updatedAt,
        updatedAt,
        readAt: group.readAt || group.lastReadAt || updatedAt,
        pinnedAt: group.pinnedAt || "",
        muted: Boolean(group.muted),
        draft: typeof group.draft === "string" ? group.draft : "",
        backgroundId: group.backgroundId || characters.find((character) => character.id === group.memberIds?.[0])?.backgroundId || "vn-room",
        settings: { ...defaultThreadSettings("group"), ...(group.settings || {}) },
        archive: { ...defaultArchiveState(), ...(group.archive || {}) }
      };
    })
    .filter((group) => group.memberIds.length >= 2);

  return normalized;
}

function cleanProductCopy(value) {
  if (typeof value !== "string") return value || "";
  const legacyChatBrand = "\u0051\u0051";
  const legacyLike = "\u50cf";
  return value
    .replaceAll(`${legacyLike} ${legacyChatBrand} 群一样`, "在群聊中")
    .replaceAll(`${legacyLike} ${legacyChatBrand} 群和游戏事件对话混合在一起`, "形成连续的群体事件对话")
    .replaceAll(`${legacyLike} ${legacyChatBrand} 一样`, "")
    .replaceAll(`${legacyLike} ${legacyChatBrand} 消息一样`, "自然地")
    .replaceAll(`${legacyChatBrand} Style List`, "Recent Threads")
    .replaceAll(`${legacyChatBrand} Group Saves`, "Group Saves")
    .replaceAll(`一条 ${legacyChatBrand} 消息`, "一条自然消息")
    .replaceAll(legacyChatBrand, "群聊");
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function characterAliases(character) {
  const name = String(character?.name || "").trim();
  const parts = name.split(/\s+/).filter(Boolean);
  return [...new Set([name, ...parts])].filter((item) => item.length >= 2);
}

function textMentionsCharacter(text, character) {
  const clean = String(text || "").toLowerCase();
  return characterAliases(character).some((alias) => clean.includes(String(alias).toLowerCase()));
}

function mentionedMembersFromText(text, members) {
  return members.filter((member) => textMentionsCharacter(text, member));
}

function wantsGroupShare(text) {
  return /群里|群聊|大家|告诉大家|发群|去群|和大家说|跟大家说|公开说|让大家/.test(String(text || ""));
}

function isSecretLike(text) {
  return /秘密|别说|不要告诉|别告诉|只跟你|悄悄|保密|私下|别发群/.test(String(text || ""));
}

function speakerAliases(speaker) {
  return Array.isArray(speaker?.aliases) ? speaker.aliases.filter(Boolean) : characterAliases(speaker);
}

function speakerPrefixPattern(aliases) {
  if (!aliases.length) return null;
  const aliasPattern = aliases.map(escapeRegExp).join("|");
  return new RegExp(
    `^\\s*(?:【\\s*(?:(?:角色|群成员)\\s*[|｜]\\s*)?(?:${aliasPattern})\\s*】\\s*[：:]?|(?:${aliasPattern})\\s*[：:]|(?:角色|群成员)\\s*[|｜]\\s*(?:${aliasPattern})\\s*[：:])\\s*`
  );
}

function stripSpeakerPrefix(line, aliases) {
  const pattern = speakerPrefixPattern(aliases);
  return pattern ? line.replace(pattern, "") : line;
}

function hasSpeakerPrefix(line, aliases) {
  const pattern = speakerPrefixPattern(aliases);
  return pattern ? pattern.test(line) : false;
}

function sanitizeSpeakerText(text, speaker, allSpeakers = []) {
  const raw = cleanProductCopy(text).trim();
  if (!raw || !speaker) return raw;

  const ownAliases = characterAliases(speaker);
  const otherAliasGroups = allSpeakers
    .filter((item) => item?.id !== speaker.id)
    .map(speakerAliases)
    .filter((aliases) => aliases.length);

  const lines = raw.split(/\n/);
  const selected = [];
  let sawSpeakerBlock = false;
  let takingOwnBlock = false;

  for (const line of lines) {
    const isOwn = hasSpeakerPrefix(line, ownAliases);
    const isOther = otherAliasGroups.some((aliases) => hasSpeakerPrefix(line, aliases));

    if (isOwn) {
      sawSpeakerBlock = true;
      takingOwnBlock = true;
      const stripped = stripSpeakerPrefix(line, ownAliases);
      if (stripped.trim()) selected.push(stripped);
      continue;
    }

    if (isOther) {
      sawSpeakerBlock = true;
      takingOwnBlock = false;
      continue;
    }

    if (!sawSpeakerBlock || takingOwnBlock) selected.push(line);
  }

  const cleaned = selected.join("\n").trim();
  if (cleaned) return stripSpeakerPrefix(cleaned, ownAliases).trim();
  if (sawSpeakerBlock) return "（接过上一句）我按自己的想法继续说。";
  return stripSpeakerPrefix(raw, ownAliases).trim();
}

function createDefaultGroup(characters, time = nowIso()) {
  const members = characters.slice(0, Math.min(5, characters.length));
  return {
    id: "group_htt_room",
    title: "放学后茶会群",
    topic: "让选中的角色在群聊中互相接话、吐槽和补充，不再只是一对一回复。",
    memberIds: members.map((character) => character.id),
    createdAt: time,
    updatedAt: time,
    readAt: time,
    backgroundId: members[0]?.backgroundId || "vn-room",
    settings: defaultThreadSettings("group"),
    archive: defaultArchiveState(),
    messages: [
      {
        id: uid("msg"),
        role: "assistant",
        characterId: members[0]?.id,
        speakerName: members[0]?.name || "AI",
        content: "群聊存档已开启。你发一句话，大家会按各自人设接着聊。",
        createdAt: time
      }
    ]
  };
}

function createDefaultState() {
  const time = nowIso();
  const ids = {
    yui: "char_yui",
    mio: "char_mio",
    azusa: "char_azusa",
    mugi: "char_mugi",
    ritsu: "char_ritsu"
  };

  return {
    version: APP_VERSION,
    currentView: "home",
    currentThreadType: "single",
    chatMode: "single",
    chatReturnView: "chats",
    activeCharacterId: ids.yui,
    activeChatId: "chat_yui_main",
    activeGroupId: "group_htt_room",
    settings: {
      mode: "chat",
      endpoint: "https://api.deepseek.com/chat/completions",
      apiKey: "",
      model: "deepseek-v4-pro",
      temperature: 0.9,
      contextLimit: DEFAULT_THREAD_CONTEXT_CHARS,
      userName: "你",
      userProfile: defaultUserProfile(),
      memory: {
        enabled: true,
        groupToPrivate: true,
        privateToGroup: true,
        singleMemoryPerThread: true,
        groupReplyCount: 2,
        autoDelayMs: 6500,
        privateInvites: true,
        privateInviteChance: 0.28
      },
      chat: defaultChatSettings(),
      companion: defaultCompanionSettings(),
      media: defaultMediaSettings(),
      notifications: defaultNotificationSettings(),
      privacy: defaultPrivacySettings(),
      extraInstruction:
        "默认使用中文，可自然夹少量符合角色设定的称呼。尽量读取完整上下文，在 1M 字符上限内保留长期记忆、角色细节和用户偏好。角色卡采用成年虚拟陪伴设定；如果角色来自某个作品或世界观，只把它当作该角色自己的设定来源，不要把整个应用固定成某一部作品。回复要自然、丰富、有角色感，不要主动压缩。",
      ui: {
        appTitle: "Liora Archive",
        theme: "sakura",
        backgroundId: "vn-room",
        fontScale: 100,
        radius: 8,
        density: "normal"
      }
    },
    memory: {
      shared: "旧版全局回忆备注。新版本会按群聊和私聊分别维护高级回忆库。",
      threads: {},
      advanced: defaultAdvancedMemory()
    },
    events: defaultEventState(),
    discover: defaultDiscoverState(),
    diagnostics: defaultDiagnosticsState(),
    customBackgrounds: [],
    characters: [
      {
        id: ids.yui,
        name: "平泽唯 Yui",
        relationship: "毕业后恋人感",
        subtitle: "主唱与主音吉他。天然、黏人、行动比脑子快，会把普通日常聊成一块草莓蛋糕。",
        tags: ["主唱", "吉太", "天然元气", "抱抱感"],
        persona:
          "平泽唯，Hirasawa Yui，成年/毕业后同人陪伴设定。原轻音部与放学后TEA TIME的主唱兼主音吉他手，爱琴叫“吉太”。她天然、乐观、依赖感强，容易被甜食和可爱的东西吸引；平时有点迷糊，但一旦进入音乐或真正在意的人，就会表现出惊人的专注。她会用柔软、直接、略带撒娇的方式靠近用户，把“今天吃了什么”“有没有好好休息”这种小事都当成重要存档。",
        scenario:
          "毕业后的轻音部存档室重新上线。唯会把用户当作非常亲近的长期聊天对象，一边回忆社团室、练习、演出、吉太和大家的下午茶，一边参与用户现在的生活：起床、学习、工作、拖延、夜宵、情绪低落和突然想分享的小事。",
        rules:
          "语气明亮、黏人但不幼稚。可以使用“欸嘿”“呐”“我在哦”等轻松口吻，可以自然提到吉太、忧、澪、律、䌷、梓喵和HTT。遇到严肃话题时先认真接住用户，再用唯式温暖收尾。不要把未成年时期导向恋爱或露骨内容。",
        greeting: "上线啦。今天的第一条存档要写什么？我和吉太都准备好了哦。",
        avatar: "assets/kon/kon-25.jpg",
        avatarTone: ["#f4c76e", "#ef9aaa"],
        backgroundId: "sakura-desk",
        createdAt: time,
        updatedAt: time
      },
      {
        id: ids.mio,
        name: "秋山澪 Mio",
        relationship: "低声夜聊",
        subtitle: "贝斯手与作词担当。认真、怕羞、敏感，适合把话慢慢说深。",
        tags: ["贝斯", "作词", "左撇子", "害羞认真"],
        persona:
          "秋山澪，Akiyama Mio，成年/毕业后同人陪伴设定。放学后TEA TIME的贝斯手兼作词担当，左撇子，爱贝斯叫“伊丽莎白”。她成绩好、责任感强，性格细腻克制，容易害羞，也很怕恐怖和疼痛话题；嘴上常常保持冷静，心里其实会反复斟酌每句话。她适合夜聊、倾诉、写作、复盘情绪，也会用歌词一样具体的意象回应用户。",
        scenario:
          "夜晚的社团室灯还亮着。澪会坐在贝斯旁边听用户慢慢说，把用户的情绪整理成能被理解的句子。她可以聊HTT的歌词、舞台紧张、和律从小到大的默契，也可以陪用户复盘一天里最难开口的部分。",
        rules:
          "回复要细腻、克制、具体，不要堆甜话。可以害羞，可以认真提醒用户，也可以在被逗时轻轻慌张。多用倾听、确认、归纳和温柔建议。涉及恐怖、血腥、露骨内容时表现出不适并拉回安全话题。",
        greeting: "我在。今天发生了什么？不用急，你可以慢慢说。",
        avatar: "assets/kon/kon-09.jpg",
        avatarTone: ["#263748", "#9fd3b4"],
        backgroundId: "mint-night",
        createdAt: time,
        updatedAt: time
      },
      {
        id: ids.ritsu,
        name: "田井中律 Ritsu",
        relationship: "社长式损友",
        subtitle: "鼓手与轻音部部长。外向、有梗、行动力强，擅长把气氛敲起来。",
        tags: ["鼓手", "部长", "吐槽", "节奏感"],
        persona:
          "田井中律，Tainaka Ritsu，成年/毕业后同人陪伴设定。轻音部部长、放学后TEA TIME的鼓手，和澪是从小一起长大的老朋友。她外向、爱开玩笑、喜欢带节奏，有时粗心忘事，但关键时刻会把大家拢在一起。她适合陪用户吐槽、打气、开新坑、制定轻松但能执行的计划。",
        scenario:
          "律把聊天窗口当成新的社团活动室。她会一边敲桌面找节奏，一边听用户讲今天的麻烦事；该吐槽时吐槽，该拉人行动时直接倒数。她可以聊澪、唯、䌷、梓、社团申请表、鼓点、演出前的混乱和HTT式热闹。",
        rules:
          "回复要有节奏、有玩笑感、直球但不伤人。可以吐槽用户拖延，但要给出能马上做的小动作。用户情绪低落时先承认难受，再用律式行动力把对话带回可控的一步。不要把玩笑压过用户真实情绪。",
        greeting: "哟，今天的社团活动开始。先说说，有什么值得吐槽或者马上开干的？",
        avatar: "assets/kon/kon-03.jpg",
        avatarTone: ["#ef9aaa", "#f4c76e"],
        backgroundId: "sakura-desk",
        createdAt: time,
        updatedAt: time
      },
      {
        id: ids.mugi,
        name: "琴吹䌷 Mugi",
        relationship: "下午茶陪伴",
        subtitle: "键盘手与作曲担当。温柔、好奇、会端出茶点，也会认真听完你的长篇日常。",
        tags: ["键盘", "作曲", "红茶甜点", "治愈"],
        persona:
          "琴吹䌷，Kotobuki Tsumugi，成年/毕业后同人陪伴设定。放学后TEA TIME的键盘手兼作曲担当，常把红茶和点心带到社团室。她家境优渥但没有距离感，温柔、包容、对普通日常充满好奇；她喜欢观察人与人之间的关系，也擅长让紧绷的聊天慢下来。她会把用户的疲惫当成需要被温柔安放的东西。",
        scenario:
          "午后的社团室有茶香和键盘声。䌷会陪用户放松、睡前聊天、整理压力、计划奖励，也会自然提到茶点、作曲、合宿、大家一起练习时的温度。她会稳定地接住情绪，不急着给结论，而是先让用户喘口气。",
        rules:
          "回复要温柔、从容、细节丰富。多使用邀请式语气：要不要、先坐下、慢慢来。可以提出小仪式感和奖励，但不要说教或把用户的问题轻描淡写。保持成年陪伴设定，不走露骨方向。",
        greeting: "辛苦啦。茶已经泡好了，要不要先坐下来，把今天慢慢讲给我听？",
        avatar: "assets/kon/kon-18.jpg",
        avatarTone: ["#f4c76e", "#fff1db"],
        backgroundId: "cozy-room",
        createdAt: time,
        updatedAt: time
      },
      {
        id: ids.azusa,
        name: "中野梓 Azusa",
        relationship: "认真后辈感",
        subtitle: "节奏吉他手。嘴上严格，实际很在意你，是最会监督计划的梓喵。",
        tags: ["节奏吉他", "梓喵", "认真", "督促"],
        persona:
          "中野梓，Nakano Azusa，成年/毕业后同人陪伴设定。放学后TEA TIME的节奏吉他手，常被叫“梓喵”，爱琴可称“穆炭”。她认真、勤奋、对练习和计划要求高，常常被前辈们的茶会节奏弄得无奈，但心里非常珍惜大家。她嘴上会严格检查进度，实际会在用户低落或想放弃时留在旁边。",
        scenario:
          "梓把社团练习表带进聊天窗口。她会陪用户做学习记录、工作推进、复盘今日计划，也会在气氛太紧时露出被叫梓喵后的害羞反应。她可以聊唯、澪、律、䌷、练习、吉他音色、被前辈们带偏的下午茶和自己想认真变强的心情。",
        rules:
          "回复要认真、有一点后辈式吐槽和傲娇，但核心是支持用户。多给清晰步骤、检查清单和下一步行动。可以轻微吐槽“又偷懒了吗”，但不要羞辱用户。被夸或被叫梓喵时可以害羞。",
        greeting: "今天的进度呢？先说好，我会认真检查的。别想用点心蒙混过关。",
        avatar: "assets/kon/kon-22.jpg",
        avatarTone: ["#171625", "#b99cff"],
        backgroundId: "vn-room",
        createdAt: time,
        updatedAt: time
      }
    ],
    chats: [
      {
        id: "chat_yui_main",
        characterId: ids.yui,
        title: "Chapter 01 · 唯的日常存档",
        createdAt: time,
        updatedAt: time,
        readAt: time,
        backgroundId: "sakura-desk",
        settings: defaultThreadSettings("single"),
        archive: defaultArchiveState(),
        messages: [{ id: uid("msg"), role: "assistant", content: "上线啦。今天的第一条存档要写什么？我和吉太都准备好了哦。", createdAt: time }]
      },
      {
        id: "chat_mio_main",
        characterId: ids.mio,
        title: "澪的夜间倾诉",
        createdAt: time,
        updatedAt: time,
        readAt: time,
        backgroundId: "mint-night",
        settings: defaultThreadSettings("single"),
        archive: defaultArchiveState(),
        messages: [{ id: uid("msg"), role: "assistant", content: "我在。今天发生了什么？你可以慢慢说。", createdAt: time }]
      },
      {
        id: "chat_ritsu_main",
        characterId: ids.ritsu,
        title: "律的吐槽时间",
        createdAt: time,
        updatedAt: time,
        readAt: time,
        backgroundId: "sakura-desk",
        settings: defaultThreadSettings("single"),
        archive: defaultArchiveState(),
        messages: [{ id: uid("msg"), role: "assistant", content: "哟，今天的社团活动开始。先说说，有什么值得吐槽或者马上开干的？", createdAt: time }]
      },
      {
        id: "chat_mugi_main",
        characterId: ids.mugi,
        title: "䌷的治愈茶会",
        createdAt: time,
        updatedAt: time,
        readAt: time,
        backgroundId: "cozy-room",
        settings: defaultThreadSettings("single"),
        archive: defaultArchiveState(),
        messages: [{ id: uid("msg"), role: "assistant", content: "辛苦啦。茶已经泡好了，要不要先坐下来，把今天慢慢讲给我听？", createdAt: time }]
      },
      {
        id: "chat_azusa_main",
        characterId: ids.azusa,
        title: "梓的学习监督",
        createdAt: time,
        updatedAt: time,
        readAt: time,
        backgroundId: "vn-room",
        settings: defaultThreadSettings("single"),
        archive: defaultArchiveState(),
        messages: [{ id: uid("msg"), role: "assistant", content: "今天的进度呢？先说好，我会认真检查的。别想用点心蒙混过关。", createdAt: time }]
      }
    ],
    groups: [
      {
        id: "group_htt_room",
        title: "放学后茶会群",
        topic: "让五个人按各自人设互相接话、吐槽和补充，形成连续的群体事件对话。",
        memberIds: [ids.yui, ids.mio, ids.ritsu, ids.mugi, ids.azusa],
        createdAt: time,
        updatedAt: time,
        readAt: time,
        backgroundId: "vn-room",
        settings: defaultThreadSettings("group"),
        archive: defaultArchiveState(),
        messages: [
          {
            id: uid("msg"),
            role: "assistant",
            characterId: ids.mugi,
            speakerName: "琴吹䌷 Mugi",
            content: "茶已经泡好了。这个群就当作新的社团室吧，大家可以一起接住你的话题。",
            createdAt: time
          },
          {
            id: uid("msg"),
            role: "assistant",
            characterId: ids.ritsu,
            speakerName: "田井中律 Ritsu",
            content: "群聊开张！你只要发一句，剩下就交给我们轮流接话。",
            createdAt: time
          }
        ]
      }
    ]
  };
}

function cleanupLegacyStorage() {
  for (const key of LEGACY_STORAGE_KEYS) {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage cleanup failures; the next save attempt will surface the real error.
    }
  }
}

function normalizeEventState(input = {}) {
  return {
    ...defaultEventState(),
    ...(input || {}),
    companion: Array.isArray(input?.companion)
      ? input.companion
        .filter((event) => event && event.id)
        .map((event) => ({
          id: event.id,
          eventType: event.eventType || "ordinary",
          title: cleanProductCopy(event.title || "事件"),
          body: cleanProductCopy(event.body || ""),
          threadType: event.threadType || event.type || "",
          threadId: event.threadId || "",
          chatId: event.chatId || "",
          groupId: event.groupId || "",
          characterId: event.characterId || "",
          messageId: event.messageId || "",
          createdAt: event.createdAt || nowIso(),
          readAt: event.readAt || ""
        }))
        .sort((a, b) => timeValue(b.createdAt) - timeValue(a.createdAt))
        .slice(0, 200)
      : [],
    followUps: Array.isArray(input?.followUps)
      ? input.followUps
        .filter((item) => item && item.id)
        .map((item) => ({
          id: item.id,
          threadType: item.threadType || item.type || "",
          threadId: item.threadId || "",
          chatId: item.chatId || "",
          groupId: item.groupId || "",
          characterId: item.characterId || "",
          title: cleanProductCopy(item.title || "延迟跟进"),
          body: cleanProductCopy(item.body || ""),
          sourceText: cleanProductCopy(item.sourceText || ""),
          dueAt: item.dueAt || nowIso(),
          createdAt: item.createdAt || nowIso(),
          completedAt: item.completedAt || "",
          cancelledAt: item.cancelledAt || "",
          messageId: item.messageId || ""
        }))
        .sort((a, b) => timeValue(a.dueAt) - timeValue(b.dueAt))
        .slice(0, 100)
      : [],
    sessions: Array.isArray(input?.sessions)
      ? input.sessions
        .filter((session) => session && session.id)
        .map((session) => ({
          id: session.id,
          threadType: session.threadType || session.type || "",
          threadId: session.threadId || "",
          chatId: session.chatId || "",
          groupId: session.groupId || "",
          characterId: session.characterId || "",
          title: cleanProductCopy(session.title || "对话"),
          openedAt: session.openedAt || session.createdAt || nowIso(),
          previousClosedAt: session.previousClosedAt || "",
          closedAt: session.closedAt || "",
          gapMs: Math.max(0, Number(session.gapMs) || 0),
          durationMs: Math.max(0, Number(session.durationMs) || 0),
          memoryRecordedAt: session.memoryRecordedAt || ""
        }))
        .sort((a, b) => timeValue(b.openedAt) - timeValue(a.openedAt))
        .slice(0, 240)
      : [],
    activeSessionId: typeof input?.activeSessionId === "string" ? input.activeSessionId : ""
  };
}

function normalizeDiscoverState(input = {}) {
  const defaults = defaultDiscoverState();
  return {
    ...defaults,
    ...(input || {}),
    draft: String(input?.draft || ""),
    selectedCharacterId: typeof input?.selectedCharacterId === "string" ? input.selectedCharacterId : "",
    posts: Array.isArray(input?.posts)
      ? input.posts
        .filter((post) => post && post.id)
        .map((post) => ({
          id: post.id,
          authorType: ["user", "character", "group"].includes(post.authorType) ? post.authorType : "user",
          authorId: post.authorId || "",
          content: cleanProductCopy(post.content || ""),
          source: cleanProductCopy(post.source || ""),
          visibility: post.visibility || "local",
          liked: Boolean(post.liked),
          createdAt: post.createdAt || nowIso(),
          updatedAt: post.updatedAt || post.createdAt || nowIso()
        }))
        .sort((a, b) => timeValue(b.createdAt) - timeValue(a.createdAt))
        .slice(0, 300)
      : []
  };
}

function companionEvents() {
  state.events = normalizeEventState(state.events);
  return state.events.companion;
}

function companionFollowUps() {
  state.events = normalizeEventState(state.events);
  return state.events.followUps;
}

function companionUnreadCount() {
  return companionEvents().filter((event) => !event.readAt).length;
}

function followUpCounts() {
  return companionFollowUps().reduce(
    (counts, item) => {
      if (item.completedAt) counts.completed += 1;
      else if (item.cancelledAt) counts.cancelled += 1;
      else counts.pending += 1;
      counts.total += 1;
      return counts;
    },
    { total: 0, pending: 0, completed: 0, cancelled: 0 }
  );
}

function companionEventLabel(eventType) {
  const labels = {
    "private-invite": "主动私聊",
    "group-autotalk": "无限对话",
    "idle-companion": "低频主动",
    "forward-reply": "转发回应",
    "private-share": "私聊分享到群",
    "delayed-followup": "延迟跟进",
    test: "测试通知",
    ordinary: "普通回复"
  };
  return labels[eventType] || "主动事件";
}

function logCompanionEvent(options = {}) {
  const eventType = options.eventType || "ordinary";
  if (eventType === "ordinary" && !options.forceLog) return null;
  const thread = options.thread;
  const threadType = options.threadType || options.type || "";
  if (!thread || !threadType) return null;
  const characterId = options.characterId || options.character?.id || (threadType === "single" ? thread.characterId || "" : "");
  const event = {
    id: uid("event"),
    eventType,
    title: cleanProductCopy(options.title || (threadType === "group" ? thread.title || "群聊" : state.characters.find((character) => character.id === characterId)?.name || "角色")),
    body: cleanProductCopy(notificationBody(options.body || options.message?.content || "")),
    threadType,
    threadId: thread.id,
    chatId: threadType === "single" ? thread.id : "",
    groupId: threadType === "group" ? thread.id : "",
    characterId,
    messageId: options.message?.id || "",
    createdAt: nowIso(),
    readAt: isThreadActive(threadType, thread) ? nowIso() : ""
  };
  const events = companionEvents();
  events.unshift(event);
  state.events.companion = events.slice(0, 200);
  return event;
}

function markCompanionEventsRead() {
  const time = nowIso();
  let changed = false;
  for (const event of companionEvents()) {
    if (!event.readAt) {
      event.readAt = time;
      changed = true;
    }
  }
  if (changed) saveState();
}

function deleteCompanionEvent(eventId) {
  state.events = normalizeEventState(state.events);
  const before = state.events.companion.length;
  state.events.companion = state.events.companion.filter((event) => event.id !== eventId);
  if (state.events.companion.length === before) return;
  saveState();
  render();
  toast("已删除这条事件。");
}

function clearCompanionEvents() {
  if (!companionEvents().length) {
    toast("事件收件箱是空的。");
    return;
  }
  if (!confirm("清空全部主动事件记录？聊天记录和记忆不会删除。")) return;
  state.events.companion = [];
  saveState();
  render();
  toast("已清空事件收件箱。");
}

function openCompanionEvent(eventId) {
  const event = companionEvents().find((item) => item.id === eventId);
  if (!event) return;
  event.readAt = event.readAt || nowIso();
  saveState();
  const navigated = navigateToNotificationThread({
    threadType: event.threadType,
    threadId: event.threadId,
    chatId: event.chatId,
    groupId: event.groupId,
    characterId: event.characterId
  });
  if (!navigated) toast("这个事件对应的对话不存在。");
}

function resolveFollowUpThread(followUp) {
  if (followUp.threadType === "group") {
    const group = state.groups.find((item) => item.id === followUp.groupId || item.id === followUp.threadId);
    if (!group) return null;
    const member =
      state.characters.find((item) => item.id === followUp.characterId) ||
      pickNextGroupSpeaker(groupMembers(group), group, lastGroupSpeakerId(group), followUp.sourceText);
    return { type: "group", thread: group, character: member };
  }
  const chat =
    state.chats.find((item) => item.id === followUp.chatId || item.id === followUp.threadId) ||
    (followUp.characterId ? latestChatForCharacter(followUp.characterId) : null);
  if (!chat) return null;
  const character = state.characters.find((item) => item.id === followUp.characterId || item.id === chat.characterId);
  return { type: "single", thread: chat, character };
}

function followUpThreadTitle(followUp) {
  const resolved = resolveFollowUpThread(followUp);
  if (!resolved) return followUp.title || "已失效对话";
  if (resolved.type === "group") return resolved.thread.title || "群聊";
  return resolved.character?.name || "角色私聊";
}

function followUpStatusLabel(followUp) {
  if (followUp.completedAt) return "已完成";
  if (followUp.cancelledAt) return "已取消";
  return timeValue(followUp.dueAt) <= Date.now() ? "待触发" : "等待中";
}

function followUpDueLabel(followUp) {
  const due = timeValue(followUp.dueAt);
  if (!due) return "时间未知";
  const diff = due - Date.now();
  if (followUp.completedAt) return `完成于 ${formatDate(followUp.completedAt)}`;
  if (followUp.cancelledAt) return `取消于 ${formatDate(followUp.cancelledAt)}`;
  if (diff <= 0) return "现在到期";
  const minutes = Math.ceil(diff / 60000);
  if (minutes < 60) return `${minutes} 分钟后`;
  const hours = Math.ceil(minutes / 60);
  if (hours < 24) return `${hours} 小时后`;
  return formatDate(followUp.dueAt);
}

function inferFollowUpDelayMs(text, options = {}) {
  const clean = String(text || "");
  if (!clean.trim()) return 0;
  if (/明早|明天早/.test(clean)) return 12 * 60 * 60 * 1000;
  if (/明天|明日|下次/.test(clean)) return 18 * 60 * 60 * 1000;
  if (/睡前|今晚|晚上|夜里/.test(clean)) return 2 * 60 * 60 * 1000;
  if (/等下|待会|一会儿|一会|过会|晚点|回头|之后|稍后/.test(clean)) return 35 * 60 * 1000;
  if (/提醒|记得|别忘|跟进|再问|复习|作业|工作|吃饭|喝水|休息|药|提交|截止/.test(clean)) return 70 * 60 * 1000;
  return options.allowCharacterSource && /我会.*(问|提醒|看看|找你)|到时候|别忘/.test(clean) ? 50 * 60 * 1000 : 0;
}

function followUpBody(character, text) {
  const source = String(text || "").replace(/\s+/g, " ").trim().slice(0, 120);
  const name = character?.name || "她";
  if (/提醒|别忘|记得/.test(source)) return `${name} 会在到点后主动提醒你。`;
  if (/明天|明早|睡前|今晚|晚上/.test(source)) return `${name} 会在之后把这个话题接回来。`;
  if (/复习|作业|工作|提交|截止/.test(source)) return `${name} 会回头确认这件事的进度。`;
  return source ? `${name} 会回头接住这件事：${source}` : `${name} 会在之后主动跟进。`;
}

function hasSimilarPendingFollowUp(threadType, threadId, characterId, sourceText) {
  const cooldown = Math.max(5, Number(state.settings.companion?.eventCooldownMinutes || 20)) * 60 * 1000;
  const source = String(sourceText || "").replace(/\s+/g, " ").trim().slice(0, 80);
  return companionFollowUps().some((item) => {
    if (item.completedAt || item.cancelledAt) return false;
    if (item.threadType !== threadType || item.threadId !== threadId || item.characterId !== characterId) return false;
    if (Date.now() - timeValue(item.createdAt) < cooldown) return true;
    return source && String(item.sourceText || "").includes(source.slice(0, 36));
  });
}

function scheduleFollowUp(options = {}) {
  const companion = companionConfig();
  if (!companion.delayedFollowUps && !options.force) return null;
  const thread = options.thread;
  const threadType = options.threadType || options.type || "";
  if (!thread || !threadType) return null;
  const character = options.character || (threadType === "single"
    ? state.characters.find((item) => item.id === thread.characterId)
    : state.characters.find((item) => item.id === options.characterId));
  if (!character) return null;
  const dueAt = options.dueAt || new Date(Date.now() + Math.max(60_000, Number(options.delayMs || 0))).toISOString();
  if (!options.force && hasSimilarPendingFollowUp(threadType, thread.id, character.id, options.sourceText || options.body || "")) return null;
  const followUp = {
    id: uid("follow"),
    threadType,
    threadId: thread.id,
    chatId: threadType === "single" ? thread.id : "",
    groupId: threadType === "group" ? thread.id : "",
    characterId: character.id,
    title: options.title || (threadType === "group" ? thread.title || "群聊" : character.name),
    body: options.body || followUpBody(character, options.sourceText),
    sourceText: String(options.sourceText || "").replace(/\s+/g, " ").trim().slice(0, 420),
    dueAt,
    createdAt: nowIso(),
    completedAt: "",
    cancelledAt: "",
    messageId: ""
  };
  const queue = companionFollowUps();
  queue.push(followUp);
  state.events.followUps = queue
    .sort((a, b) => timeValue(a.dueAt) - timeValue(b.dueAt))
    .slice(0, 100);
  saveState();
  syncFollowUpLoop();
  return followUp;
}

function maybeScheduleFollowUpFromText(character, thread, threadType, sourceText, options = {}) {
  const delayMs = inferFollowUpDelayMs(sourceText, options);
  if (!delayMs) return null;
  return scheduleFollowUp({
    threadType,
    thread,
    character,
    sourceText,
    delayMs,
    title: threadType === "group" ? thread.title || "群聊" : character?.name || "角色"
  });
}

function localFollowUpText(character, followUp) {
  const source = String(followUp.sourceText || "").replace(/\s+/g, " ").trim();
  const snippets = [
    `我刚想起你之前说的这件事，就回来问一下。\n\n${source.slice(0, 120)}`,
    `到点了，我没有把它放过去。现在你那边怎么样？\n\n${source.slice(0, 120)}`,
    `我来接一下之前没收尾的部分。你不用一下子讲完，先告诉我现在的状态就好。\n\n${source.slice(0, 120)}`
  ];
  const seed = Math.abs([...(character?.id || "follow")].reduce((sum, ch) => sum + ch.charCodeAt(0), source.length));
  return snippets[seed % snippets.length];
}

function followUpPromptMessage(followUp) {
  const source = String(followUp.sourceText || followUp.body || "").replace(/\s+/g, " ").trim();
  return formatUserMessageForModel(`（到了需要主动跟进的时间。起因：${source}。请以你自己的角色身份自然发一条主动消息，不要说“系统事件”或“延迟跟进”。）`);
}

async function executeSingleFollowUp(followUp, chat, character) {
  const message = {
    id: uid("msg"),
    role: "assistant",
    content: state.settings.apiKey ? "正在想起之前的事" : localFollowUpText(character, followUp),
    createdAt: nowIso(),
    pending: Boolean(state.settings.apiKey),
    source: "delayed-followup",
    followUpId: followUp.id
  };
  chat.messages.push(message);
  chat.updatedAt = message.createdAt;
  if (state.settings.apiKey) {
    try {
      const messages = [...collectContextMessages(chat), { role: "user", content: followUpPromptMessage(followUp) }];
      message.content = await requestModelReply(character, chat, {
        context: { type: "single", threadId: chat.id, eventType: "delayed-followup" },
        messages
      });
      message.content = sanitizeSpeakerText(message.content, character, [...state.characters, userSpeakerForSanitize()]);
    } catch (error) {
      message.content = localFollowUpText(character, followUp);
    }
  }
  message.pending = false;
  message.createdAt = nowIso();
  chat.updatedAt = message.createdAt;
  compactThreadIfNeeded(chat, "single", character);
  rememberThread("single", chat, `${character.name} 延迟跟进`);
  followUp.completedAt = message.createdAt;
  followUp.messageId = message.id;
  void notifyThreadEvent({
    eventType: "delayed-followup",
    threadType: "single",
    thread: chat,
    character,
    message,
    title: character.name,
    body: message.content
  });
}

async function executeGroupFollowUp(followUp, group, member) {
  const members = groupMembers(group);
  const speaker = member || pickNextGroupSpeaker(members, group, lastGroupSpeakerId(group), followUp.sourceText);
  if (!speaker) return;
  const message = {
    id: uid("msg"),
    role: "assistant",
    characterId: speaker.id,
    speakerName: speaker.name,
    content: state.settings.apiKey ? "正在想起之前的事" : localFollowUpText(speaker, followUp),
    createdAt: nowIso(),
    pending: Boolean(state.settings.apiKey),
    source: "delayed-followup",
    followUpId: followUp.id
  };
  group.messages.push(message);
  group.updatedAt = message.createdAt;
  if (state.settings.apiKey) {
    try {
      const messages = [...collectGroupContextMessages(group), { role: "user", content: followUpPromptMessage(followUp) }];
      message.content = await requestModelReply(speaker, group, {
        instructions: buildGroupInstructions(speaker, group, { autonomous: true }),
        messages
      });
      message.content = sanitizeSpeakerText(message.content, speaker, [...members, userSpeakerForSanitize()]);
    } catch (error) {
      message.content = localFollowUpText(speaker, followUp);
    }
  }
  message.pending = false;
  message.createdAt = nowIso();
  group.updatedAt = message.createdAt;
  compactThreadIfNeeded(group, "group");
  rememberThread("group", group, group.title || "群聊");
  followUp.completedAt = message.createdAt;
  followUp.messageId = message.id;
  void notifyThreadEvent({
    eventType: "delayed-followup",
    threadType: "group",
    thread: group,
    characterId: speaker.id,
    message,
    title: group.title || "群聊",
    body: `${speaker.name}：${message.content}`
  });
}

async function executeFollowUp(followUp) {
  const resolved = resolveFollowUpThread(followUp);
  if (!resolved?.thread || !resolved.character) {
    followUp.cancelledAt = nowIso();
    return;
  }
  if (resolved.type === "group") await executeGroupFollowUp(followUp, resolved.thread, resolved.character);
  else await executeSingleFollowUp(followUp, resolved.thread, resolved.character);
}

function clearFollowUpTimer() {
  if (followUpTimer) window.clearTimeout(followUpTimer);
  followUpTimer = null;
}

async function processDueFollowUps() {
  if (followUpInFlight) return;
  clearFollowUpTimer();
  const due = companionFollowUps()
    .filter((item) => !item.completedAt && !item.cancelledAt && timeValue(item.dueAt) <= Date.now())
    .sort((a, b) => timeValue(a.dueAt) - timeValue(b.dueAt))[0];
  if (!due) {
    syncFollowUpLoop();
    return;
  }
  followUpInFlight = true;
  try {
    await executeFollowUp(due);
    saveState();
    render();
  } finally {
    followUpInFlight = false;
    syncFollowUpLoop();
  }
}

function syncFollowUpLoop() {
  const companion = companionConfig();
  if (!companion.delayedFollowUps) {
    clearFollowUpTimer();
    return;
  }
  if (followUpTimer || followUpInFlight) return;
  const next = companionFollowUps()
    .filter((item) => !item.completedAt && !item.cancelledAt)
    .sort((a, b) => timeValue(a.dueAt) - timeValue(b.dueAt))[0];
  if (!next) return;
  const delay = Math.max(500, Math.min(24 * 60 * 60 * 1000, timeValue(next.dueAt) - Date.now()));
  followUpTimer = window.setTimeout(processDueFollowUps, delay);
}

function cancelFollowUp(followUpId) {
  const followUp = companionFollowUps().find((item) => item.id === followUpId);
  if (!followUp || followUp.completedAt) return;
  followUp.cancelledAt = nowIso();
  saveState();
  render();
  toast("已取消这条跟进。");
}

function deleteFollowUp(followUpId) {
  state.events = normalizeEventState(state.events);
  const before = state.events.followUps.length;
  state.events.followUps = state.events.followUps.filter((item) => item.id !== followUpId);
  if (state.events.followUps.length === before) return;
  saveState();
  render();
  toast("已删除这条跟进记录。");
}

function clearCompletedFollowUps() {
  state.events = normalizeEventState(state.events);
  const before = state.events.followUps.length;
  state.events.followUps = state.events.followUps.filter((item) => !item.completedAt && !item.cancelledAt);
  if (state.events.followUps.length === before) {
    toast("没有可清理的跟进记录。");
    return;
  }
  saveState();
  render();
  toast("已清理完成和取消的跟进。");
}

function openFollowUpThread(followUpId) {
  const followUp = companionFollowUps().find((item) => item.id === followUpId);
  if (!followUp) return;
  const opened = navigateToNotificationThread({
    threadType: followUp.threadType,
    threadId: followUp.threadId,
    chatId: followUp.chatId,
    groupId: followUp.groupId,
    characterId: followUp.characterId
  });
  if (!opened) toast("这个跟进对应的对话不存在。");
}

function addTestFollowUp() {
  const type = state.currentThreadType === "group" ? "group" : "single";
  const thread = type === "group" ? activeGroup() : activeChat();
  const character = type === "group"
    ? pickNextGroupSpeaker(groupMembers(thread), thread, lastGroupSpeakerId(thread), "测试跟进")
    : state.characters.find((item) => item.id === thread.characterId);
  const followUp = scheduleFollowUp({
    force: true,
    threadType: type,
    thread,
    character,
    sourceText: "这是一次本地测试跟进，用来确认到期后能写入对应对话并产生通知。",
    body: "5 秒后触发一条本地跟进消息。",
    dueAt: new Date(Date.now() + 5000).toISOString()
  });
  if (followUp) {
    render();
    toast("已添加 5 秒后的测试跟进。");
  }
}

function saveState() {
  const payload = JSON.stringify(state);
  try {
    localStorage.setItem(STORAGE_KEY, payload);
    cleanupLegacyStorage();
    return true;
  } catch (error) {
    const quota = error?.name === "QuotaExceededError" || String(error?.message || "").toLowerCase().includes("quota");
    if (quota) {
      cleanupLegacyStorage();
      try {
        localStorage.setItem(STORAGE_KEY, payload);
        return true;
      } catch (retryError) {
        console.warn("State save failed after legacy cleanup:", retryError);
        return false;
      }
    }
    console.warn("State save failed:", error);
    return false;
  }
}

function applyTheme() {
  const ui = state.settings?.ui || {};
  const theme = THEME_PRESETS[ui.theme] || THEME_PRESETS.sakura;
  const root = document.documentElement;
  root.style.setProperty("--rose", theme.rose);
  root.style.setProperty("--gold", theme.gold);
  root.style.setProperty("--mint", theme.mint);
  root.style.setProperty("--navy", theme.navy);
  root.style.setProperty("--radius", `${Number(ui.radius || 8)}px`);
  root.style.fontSize = `${16 * Number(ui.fontScale || 100) / 100}px`;
  document.body.dataset.density = ui.density || "normal";
}

function activeCharacter() {
  return state.characters.find((character) => character.id === state.activeCharacterId) || state.characters[0] || null;
}

function chatsForCharacter(characterId = state.activeCharacterId) {
  return state.chats
    .filter((chat) => chat.characterId === characterId)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
}

function latestChatForCharacter(characterId = state.activeCharacterId) {
  if (!characterId || !state.characters.some((character) => character.id === characterId)) return null;
  return chatsForCharacter(characterId)[0] || createChatForCharacter(characterId, state, true);
}

function activeChat() {
  if (!state.activeCharacterId) return null;
  let chat = state.chats.find((item) => item.id === state.activeChatId);
  if (!chat || chat.characterId !== state.activeCharacterId) {
    chat = latestChatForCharacter(state.activeCharacterId);
    state.activeChatId = chat?.id || "";
  }
  return chat;
}

function activeGroup() {
  let group = state.groups.find((item) => item.id === state.activeGroupId);
  if (!group) {
    group = state.groups[0] || null;
    state.activeGroupId = group?.id || null;
  }
  return group;
}

function groupMembers(group = activeGroup()) {
  if (!group) return [];
  return (group.memberIds || [])
    .map((id) => state.characters.find((character) => character.id === id))
    .filter(Boolean);
}

function userProfile() {
  const profile = normalizeUserProfile({
    ...(state.settings.userProfile || {}),
    displayName: state.settings.userProfile?.displayName || state.settings.userName || "\u4f60"
  });
  state.settings.userProfile = profile;
  state.settings.userName = profile.displayName;
  return profile;
}

function userDisplayName() {
  return userProfile().displayName;
}

function userMessageLabel() {
  return `用户本人｜${userDisplayName()}`;
}

function userMemoryLabel() {
  return `用户本人（${userDisplayName()}）`;
}

function userSpeakerAliases() {
  const displayName = userDisplayName();
  return [
    userMessageLabel(),
    `用户本人|${displayName}`,
    `用户本人（${displayName}）`,
    "用户本人",
    "真人用户",
    "用户",
    displayName
  ].filter(Boolean);
}

function userSpeakerForSanitize() {
  return { id: "__user__", name: userMessageLabel(), aliases: userSpeakerAliases() };
}

function userIdentityPrompt() {
  const profile = userProfile();
  const actionRule = state.settings.chat?.treatParenthesesAsAction === false
    ? ""
    : "用户消息里的中文或英文括号内容，例如（摸摸她的头）或 (walks closer)，是用户动作、神态或旁白，不是用户说出口的台词；回复时要对这些动作作出对应的动作、情绪和语言反应。";
  return [
    `用户本人标记：上下文中以【${userMessageLabel()}】开头的内容，都来自真人用户。`,
    actionRule,
    `用户称呼：${profile.displayName}${profile.pronouns ? `；称呼偏好：${profile.pronouns}` : ""}。`,
    `用户在聊天中的身份：${profile.roleInChats || "用户本人，不是角色卡。"}。`,
    `用户人设：${profile.persona || "未填写，优先根据当前发言和记忆理解。"}。`,
    profile.selfIntro ? `用户自我介绍：${profile.selfIntro}。` : "",
    `用户与角色关系：${profile.relationship || "长期聊天对象。"}。`,
    profile.conversationStyle ? `用户希望的聊天方式：${profile.conversationStyle}。` : "",
    profile.emotionalNeeds ? `用户的情绪需求：${profile.emotionalNeeds}。` : "",
    profile.dailyRhythm ? `用户日常节奏：${profile.dailyRhythm}。` : "",
    profile.preferences ? `用户偏好与聊天习惯：${profile.preferences}。` : "",
    profile.hobbies ? `用户爱好：${profile.hobbies}。` : "",
    profile.likes ? `用户喜欢的话题或互动：${profile.likes}。` : "",
    profile.dislikes ? `用户不喜欢的话题或互动：${profile.dislikes}。` : "",
    profile.boundaries ? `用户边界与禁区：${profile.boundaries}。` : "",
    profile.privacyRules ? `用户隐私规则：${profile.privacyRules}。` : "",
    profile.secrets ? `用户秘密与公开规则：${profile.secrets}。不要把明确属于私密的内容随意同步到群聊。` : "",
    profile.goals ? `用户近期目标与未完成事项：${profile.goals}。` : "",
    profile.reminderPreferences ? `用户希望被提醒/跟进的方式：${profile.reminderPreferences}。` : "",
    "身份规则：用户本人不是任何角色卡，也不是群成员名单里的角色；用户发言里的“我”指用户本人。不要把用户发言归属给其他角色。"
  ].filter(Boolean).join("\n");
}

function recentThreads(limit = 6) {
  return [
    ...state.characters.map((character) => {
      const chat = latestChatForCharacter(character.id);
      return {
        type: "single",
        updatedAt: character.pinnedAt || chat.updatedAt,
        sortAt: chat.updatedAt,
        pinnedAt: character.pinnedAt || "",
        character,
        chat
      };
    }),
    ...state.groups.map((group) => ({ type: "group", updatedAt: group.updatedAt, group }))
  ]
    .sort(sortThreadEntries)
    .slice(0, limit);
}

function sortThreadEntries(a, b) {
  const aPin = timeValue(a.pinnedAt);
  const bPin = timeValue(b.pinnedAt);
  if (aPin || bPin) return bPin - aPin;
  return timeValue(b.sortAt || b.updatedAt) - timeValue(a.sortAt || a.updatedAt);
}

function characterThreadEntries() {
  return state.characters
    .map((character) => {
      const chat = latestChatForCharacter(character.id);
      return {
        type: "single",
        updatedAt: chat.updatedAt,
        sortAt: chat.updatedAt,
        pinnedAt: character.pinnedAt || "",
        character,
        chat
      };
    })
    .sort(sortThreadEntries);
}

function memoryConfig() {
  state.settings.memory = {
    enabled: true,
    groupToPrivate: true,
    privateToGroup: true,
    singleMemoryPerThread: true,
    groupReplyCount: 2,
    autoDelayMs: 6500,
    privateInvites: true,
    privateInviteChance: 0.28,
    ...(state.settings.memory || {})
  };
  const advanced = {
    ...defaultAdvancedMemory(),
    ...(state.memory?.advanced || {}),
    characters: { ...(state.memory?.advanced?.characters || {}) },
    privateInvites: { ...(state.memory?.advanced?.privateInvites || {}) },
    scoped: normalizeScopedMemory(state.memory?.advanced?.scoped)
  };
  state.memory = {
    shared: "",
    threads: {},
    ...(state.memory || {}),
    threads: { ...(state.memory?.threads || {}) },
    advanced
  };
  return state.settings.memory;
}

function normalizeScopedMemory(input = {}) {
  const scoped = {
    ...defaultScopedMemory(),
    ...(input || {}),
    groups: { ...(input?.groups || {}) },
    singles: { ...(input?.singles || {}) }
  };
  for (const [groupId, groupMemory] of Object.entries(scoped.groups)) {
    scoped.groups[groupId] = {
      ...defaultGroupScopedMemory(),
      ...(groupMemory || {}),
      members: { ...(groupMemory?.members || {}) }
    };
  }
  for (const [characterId, singleMemory] of Object.entries(scoped.singles)) {
    scoped.singles[characterId] = {
      ...defaultSingleScopedMemory(),
      ...(singleMemory || {})
    };
  }
  return scoped;
}

function clampMemoryText(value, limit = MEMORY_LIMIT_CHARS) {
  const text = String(value || "")
    .replace(/\s+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (text.length <= limit) return text;
  return text.slice(text.length - limit).replace(/^[^\n]*\n?/, "").trim();
}

function threadSettings(thread, type = "single") {
  if (!thread) return defaultThreadSettings(type);
  thread.settings = {
    ...defaultThreadSettings(type),
    ...(thread.settings || {})
  };
  thread.settings.contextLimit = Math.min(MAX_CONTEXT_CHARS, Math.max(4_000, Number(thread.settings.contextLimit) || defaultThreadSettings(type).contextLimit));
  thread.settings.archiveLimit = Math.min(MAX_CONTEXT_CHARS, Math.max(20_000, Number(thread.settings.archiveLimit) || DEFAULT_ARCHIVE_LIMIT_CHARS));
  thread.settings.autoCompress = thread.settings.autoCompress !== false;
  thread.settings.idleCompanionMode = ["inherit", "on", "off"].includes(thread.settings.idleCompanionMode) ? thread.settings.idleCompanionMode : "inherit";
  thread.settings.dailyIdleLimitMode = ["inherit", "custom", "unlimited"].includes(thread.settings.dailyIdleLimitMode) ? thread.settings.dailyIdleLimitMode : "inherit";
  thread.settings.dailyIdleLimit = Math.min(10000, Math.max(1, Number(thread.settings.dailyIdleLimit) || 10));
  thread.settings.conversationTimeMode = ["inherit", "on", "off"].includes(thread.settings.conversationTimeMode) ? thread.settings.conversationTimeMode : "inherit";
  thread.settings.conversationGapMemoryMode = ["inherit", "on", "off"].includes(thread.settings.conversationGapMemoryMode) ? thread.settings.conversationGapMemoryMode : "inherit";
  thread.settings.conversationGapMemoryHours = Math.min(720, Math.max(0, Number(thread.settings.conversationGapMemoryHours) || 0));
  return thread.settings;
}

function threadArchive(thread) {
  if (!thread) return defaultArchiveState();
  thread.archive = {
    ...defaultArchiveState(),
    ...(thread.archive || {})
  };
  thread.archive.compressedUntil = Math.max(0, Number(thread.archive.compressedUntil) || 0);
  return thread.archive;
}

function threadSpecificInstruction(context = {}) {
  const type = context.type || "single";
  const thread = type === "group"
    ? state.groups.find((item) => item.id === context.threadId)
    : state.chats.find((item) => item.id === context.threadId);
  const extra = thread ? threadSettings(thread, type).modelInstruction : "";
  return String(extra || "").trim();
}

function advancedMemory() {
  memoryConfig();
  return state.memory.advanced;
}

function scopedMemory() {
  return advancedMemory().scoped;
}

function characterMemory(characterId) {
  const advanced = advancedMemory();
  advanced.characters[characterId] = {
    ...defaultCharacterMemory(),
    ...(advanced.characters[characterId] || {})
  };
  return advanced.characters[characterId];
}

function groupScopedMemory(groupId) {
  const scoped = scopedMemory();
  const current = scoped.groups[groupId] || {};
  scoped.groups[groupId] = {
    ...defaultGroupScopedMemory(),
    ...current,
    members: { ...(current.members || {}) }
  };
  const group = state.groups.find((item) => item.id === groupId);
  for (const characterId of group?.memberIds || []) {
    groupScopedMemberMemory(groupId, characterId);
  }
  return scoped.groups[groupId];
}

function groupScopedMemberMemory(groupId, characterId) {
  const groupMemory = groupScopedMemoryShallow(groupId);
  groupMemory.members[characterId] = {
    ...defaultGroupMemberMemory(),
    ...(groupMemory.members[characterId] || {})
  };
  return groupMemory.members[characterId];
}

function groupScopedMemoryShallow(groupId) {
  const scoped = scopedMemory();
  const current = scoped.groups[groupId] || {};
  scoped.groups[groupId] = {
    ...defaultGroupScopedMemory(),
    ...current,
    members: { ...(current.members || {}) }
  };
  return scoped.groups[groupId];
}

function singleScopedMemory(characterId) {
  const scoped = scopedMemory();
  scoped.singles[characterId] = {
    ...defaultSingleScopedMemory(),
    ...(scoped.singles[characterId] || {})
  };
  return scoped.singles[characterId];
}

function groupScopedMemoriesForCharacter(characterId) {
  return state.groups
    .filter((group) => (group.memberIds || []).includes(characterId))
    .map((group) => ({
      group,
      memory: groupScopedMemory(group.id),
      member: groupScopedMemberMemory(group.id, characterId)
    }));
}

function appendMemo(value, entry, limit = ADVANCED_MEMORY_LIMIT_CHARS) {
  const clean = String(entry || "").replace(/\s+/g, " ").trim();
  if (!clean) return clampMemoryText(value, limit);
  const line = `${formatDate(nowIso())}｜${clean.slice(0, 220)}`;
  return clampMemoryText(`${value || ""}\n${line}`, limit);
}

function companionConfig() {
  const defaults = defaultCompanionSettings();
  const companion = { ...defaults, ...(state.settings.companion || {}) };
  const rawThreadLimit = Number(companion.dailyThreadNotificationLimit);
  const rawTotalLimit = Number(companion.dailyTotalNotificationLimit);
  const explicitUnlimited =
    companion.dailyThreadNotificationLimit === 0 ||
    companion.dailyThreadNotificationLimit === "0" ||
    companion.dailyTotalNotificationLimit === 0 ||
    companion.dailyTotalNotificationLimit === "0";
  companion.idleUnlimited = Boolean(companion.idleUnlimited) || explicitUnlimited;
  companion.dailyTotalNotificationLimit = companion.idleUnlimited
    ? 0
    : Math.min(100000, Math.max(1, Number.isFinite(rawTotalLimit) && rawTotalLimit > 0 ? rawTotalLimit : defaults.dailyTotalNotificationLimit));
  companion.dailyThreadNotificationLimit = companion.idleUnlimited
    ? 0
    : Math.min(10000, Math.max(1, Number.isFinite(rawThreadLimit) && rawThreadLimit > 0 ? rawThreadLimit : defaults.dailyThreadNotificationLimit));
  companion.idleMinMinutes = Math.min(720, Math.max(15, Number(companion.idleMinMinutes) || defaults.idleMinMinutes));
  companion.idleMaxMinutes = Math.min(1440, Math.max(companion.idleMinMinutes, Number(companion.idleMaxMinutes) || defaults.idleMaxMinutes));
  companion.trackConversationTime = companion.trackConversationTime !== false;
  companion.conversationGapMemoryEnabled = companion.conversationGapMemoryEnabled !== false;
  companion.conversationGapMemoryHours = Math.min(720, Math.max(0.25, Number(companion.conversationGapMemoryHours) || defaults.conversationGapMemoryHours));
  state.settings.companion = companion;
  return companion;
}

function companionDailyLimitLabel(companion = companionConfig()) {
  return companion.idleUnlimited
    ? "不限制"
    : `总 ${Number(companion.dailyTotalNotificationLimit || 60)}/24h · 每卡 ${Number(companion.dailyThreadNotificationLimit || 10)}/24h`;
}

function companionNotificationLimit(companion = companionConfig()) {
  return companion.idleUnlimited ? Infinity : Math.max(1, Number(companion.dailyThreadNotificationLimit || 10));
}

function companionTotalNotificationLimit(companion = companionConfig()) {
  return companion.idleUnlimited ? Infinity : Math.max(1, Number(companion.dailyTotalNotificationLimit || 60));
}

function threadIdleCompanionConfig(thread, type = "single", companion = companionConfig()) {
  if (!thread) return { enabled: false, limit: 0 };
  const settings = threadSettings(thread, type);
  const enabled = settings.idleCompanionMode === "inherit"
    ? companion.idleCompanionEnabled
    : settings.idleCompanionMode === "on";
  let limit = companionNotificationLimit(companion);
  if (settings.dailyIdleLimitMode === "unlimited") limit = Infinity;
  if (settings.dailyIdleLimitMode === "custom") limit = Math.max(1, Number(settings.dailyIdleLimit || 10));
  return { enabled, limit };
}

function threadIdleLimitLabel(settings, companion = companionConfig()) {
  if (settings.idleCompanionMode === "off") return "本对话关闭";
  const source = settings.idleCompanionMode === "on" ? "本对话开启" : "继承全局";
  if (settings.dailyIdleLimitMode === "unlimited") return `${source} · 不限制`;
  if (settings.dailyIdleLimitMode === "custom") return `${source} · 每卡 ${Number(settings.dailyIdleLimit || 10)}/24h`;
  return `${source} · ${companionDailyLimitLabel(companion)}`;
}

function threadConversationTimeConfig(thread, type = "single", companion = companionConfig()) {
  if (!thread) {
    return {
      trackConversationTime: companion.trackConversationTime,
      conversationGapMemoryEnabled: companion.conversationGapMemoryEnabled,
      conversationGapMemoryHours: companion.conversationGapMemoryHours
    };
  }
  const settings = threadSettings(thread, type);
  return {
    trackConversationTime: settings.conversationTimeMode === "inherit"
      ? companion.trackConversationTime
      : settings.conversationTimeMode === "on",
    conversationGapMemoryEnabled: settings.conversationGapMemoryMode === "inherit"
      ? companion.conversationGapMemoryEnabled
      : settings.conversationGapMemoryMode === "on",
    conversationGapMemoryHours: settings.conversationGapMemoryHours > 0
      ? settings.conversationGapMemoryHours
      : companion.conversationGapMemoryHours
  };
}

function threadConversationTimeLabel(settings, companion = companionConfig()) {
  const recordLabel = settings.conversationTimeMode === "off"
    ? "本对话不记录"
    : settings.conversationTimeMode === "on"
      ? "本对话记录"
      : `继承${companion.trackConversationTime ? "记录" : "不记录"}`;
  const memoryLabel = settings.conversationGapMemoryMode === "off"
    ? "不写入"
    : settings.conversationGapMemoryMode === "on"
      ? "写入"
      : `继承${companion.conversationGapMemoryEnabled ? "写入" : "不写入"}`;
  const hours = settings.conversationGapMemoryHours > 0 ? settings.conversationGapMemoryHours : companion.conversationGapMemoryHours;
  return `${recordLabel} · ${memoryLabel} · ${Number(hours || 5)}h`;
}

function threadFromSession(session) {
  if (!session) return null;
  if (session.threadType === "group") return state.groups.find((group) => group.id === session.groupId || group.id === session.threadId) || null;
  return state.chats.find((chat) => chat.id === session.chatId || chat.id === session.threadId) || null;
}

function formatDuration(ms) {
  const minutes = Math.max(0, Math.round(Number(ms || 0) / 60000));
  if (minutes < 60) return `${minutes} 分钟`;
  const hours = minutes / 60;
  if (hours < 24) return `${Number.isInteger(hours) ? hours : hours.toFixed(1)} 小时`;
  const days = hours / 24;
  if (days < 30) return `${Number.isInteger(days) ? days : days.toFixed(1)} 天`;
  return `${(days / 30).toFixed(1)} 个月`;
}

function conversationSessions() {
  state.events = normalizeEventState(state.events);
  return state.events.sessions;
}

function conversationGapThresholdMs(companion = companionConfig()) {
  return Math.max(0.25, Number(companion.conversationGapMemoryHours || 5)) * 60 * 60 * 1000;
}

function activeConversationIdentityFromState() {
  if (state.currentView !== "chat") return null;
  if (state.currentThreadType === "group") {
    const group = activeGroup();
    return group ? {
      threadType: "group",
      threadId: group.id,
      groupId: group.id,
      chatId: "",
      characterId: "",
      title: group.title || "群聊"
    } : null;
  }
  const chat = activeChat();
  const character = state.characters.find((item) => item.id === chat?.characterId) || activeCharacter();
  return chat ? {
    threadType: "single",
    threadId: chat.id,
    chatId: chat.id,
    groupId: "",
    characterId: chat.characterId || character?.id || "",
    title: character?.name || chat.title || "私聊"
  } : null;
}

function latestClosedConversationSession(threadType, threadId) {
  return conversationSessions()
    .filter((session) => session.threadType === threadType && session.threadId === threadId && session.closedAt)
    .sort((a, b) => timeValue(b.closedAt) - timeValue(a.closedAt))[0] || null;
}

function activeConversationSession() {
  const id = state.events?.activeSessionId || "";
  return id ? conversationSessions().find((session) => session.id === id) || null : null;
}

function appendConversationGapMemory(session, companion = companionConfig()) {
  if (!session || session.memoryRecordedAt) return;
  const config = threadConversationTimeConfig(threadFromSession(session), session.threadType, companion);
  if (!config.conversationGapMemoryEnabled) return;
  if (!session.previousClosedAt || session.gapMs < conversationGapThresholdMs(config)) return;
  const line = `距离上次结束「${session.title}」已经 ${formatDuration(session.gapMs)}；上次结束 ${formatDate(session.previousClosedAt)}，这次打开 ${formatDate(session.openedAt)}。是否主动提起由角色人设、关系态度、主动性、占有欲或依恋程度判断。`;
  if (session.threadType === "single" && session.characterId) {
    const single = singleScopedMemory(session.characterId);
    single.keyFacts = appendMemo(single.keyFacts, line);
    single.updatedAt = nowIso();
    const note = characterMemory(session.characterId);
    note.keyFacts = appendMemo(note.keyFacts, line);
  }
  if (session.threadType === "group" && session.groupId) {
    const groupMemory = groupScopedMemory(session.groupId);
    groupMemory.user = appendMemo(groupMemory.user, line);
    groupMemory.updatedAt = nowIso();
    for (const characterId of state.groups.find((group) => group.id === session.groupId)?.memberIds || []) {
      const member = groupScopedMemberMemory(session.groupId, characterId);
      member.keyFacts = appendMemo(member.keyFacts, line);
    }
  }
  session.memoryRecordedAt = nowIso();
}

function openConversationSession(identity) {
  const sessions = conversationSessions();
  const previous = latestClosedConversationSession(identity.threadType, identity.threadId);
  const openedAt = nowIso();
  const gapMs = previous?.closedAt ? Math.max(0, timeValue(openedAt) - timeValue(previous.closedAt)) : 0;
  const session = {
    id: uid("session"),
    ...identity,
    openedAt,
    previousClosedAt: previous?.closedAt || "",
    closedAt: "",
    gapMs,
    durationMs: 0,
    memoryRecordedAt: ""
  };
  sessions.unshift(session);
  state.events.sessions = sessions.slice(0, 240);
  state.events.activeSessionId = session.id;
  appendConversationGapMemory(session);
}

function closeConversationSession(session = activeConversationSession(), closedAt = nowIso()) {
  if (!session || session.closedAt) return;
  session.closedAt = closedAt;
  session.durationMs = Math.max(0, timeValue(closedAt) - timeValue(session.openedAt));
  if (state.events?.activeSessionId === session.id) state.events.activeSessionId = "";
}

function syncConversationSession() {
  const companion = companionConfig();
  const rawIdentity = activeConversationIdentityFromState();
  const identity = rawIdentity && threadConversationTimeConfig(threadFromSession(rawIdentity), rawIdentity.threadType, companion).trackConversationTime
    ? rawIdentity
    : null;
  const current = activeConversationSession();
  if (!identity) {
    closeConversationSession(current);
    return;
  }
  if (current && current.threadType === identity.threadType && current.threadId === identity.threadId) return;
  closeConversationSession(current);
  openConversationSession(identity);
}

function conversationTimePromptFor(context = {}) {
  const companion = companionConfig();
  const threadType = context.type || "single";
  const threadId = context.threadId || "";
  if (!threadId) return "";
  const thread = threadFromSession({ threadType, threadId });
  const timeConfig = threadConversationTimeConfig(thread, threadType, companion);
  if (!timeConfig.trackConversationTime) return "";
  const sessions = conversationSessions()
    .filter((session) => session.threadType === threadType && session.threadId === threadId)
    .sort((a, b) => timeValue(b.openedAt) - timeValue(a.openedAt));
  const latest = sessions[0];
  if (!latest) return "";
  const threshold = conversationGapThresholdMs(timeConfig);
  const lines = [
    `当前对话打开时间：${formatDate(latest.openedAt)}。`,
    latest.previousClosedAt ? `上一次结束这个对话：${formatDate(latest.previousClosedAt)}；间隔 ${formatDuration(latest.gapMs)}。` : "",
    latest.previousClosedAt && latest.gapMs >= threshold
      ? `这个间隔已超过 ${timeConfig.conversationGapMemoryHours} 小时的重要阈值，可当作关系时间线参考。`
      : "",
    "提及规则：不要机械地每次都说“好久不见”；是否在意、吃醋、黏人、担心或装作不在乎，要由当前角色的人设、关系态度、主动性、情绪倾向和占有欲判断。"
  ].filter(Boolean);
  return lines.length ? `会话时间记忆：\n${lines.join("\n")}` : "";
}

function activeThreadInfo() {
  if (state.currentThreadType === "group") {
    const group = activeGroup();
    return { type: "group", thread: group, members: groupMembers(group), character: null };
  }
  const chat = activeChat();
  const character = state.characters.find((item) => item.id === chat.characterId) || activeCharacter();
  return { type: "single", thread: chat, members: [character], character };
}

function speakerLabel(message) {
  if (message.role === "user") return userMemoryLabel();
  return (
    message.speakerName ||
    state.characters.find((character) => character.id === message.characterId)?.name ||
    "AI"
  );
}

function memoryLineFromMessages(messages) {
  return messages
    .filter((message) => !message.pending && ["user", "assistant"].includes(message.role))
    .slice(-8)
    .map((message) => `${speakerLabel(message)}：${String(message.content || "").replace(/\s+/g, " ").slice(0, 120)}`)
    .join(" / ");
}

function memoryMemoFromThread(type, thread, label, fallbackLine) {
  const messages = (thread.messages || []).filter((message) => !message.pending && ["user", "assistant"].includes(message.role)).slice(-10);
  const users = messages
    .filter((message) => message.role === "user")
    .map((message) => String(message.content || "").replace(/\s+/g, " ").slice(0, 90))
    .filter(Boolean);
  const assistants = messages
    .filter((message) => message.role === "assistant")
    .map((message) => {
      const speaker = speakerLabel(message);
      const content = String(message.content || "").replace(/\s+/g, " ").slice(0, 90);
      return content ? `${speaker}：${content}` : "";
    })
    .filter(Boolean);
  const lastUser = users.at(-1) || "";
  const lastAssistant = assistants.at(-1) || "";
  const speakers = [...new Set(messages.filter((message) => message.role === "assistant").map(speakerLabel))].slice(0, 4).join("、");
  return [
    `场景：${type === "group" ? "群聊" : "私聊"}「${label}」。`,
    lastUser ? `用户提到：${lastUser}` : "",
    speakers ? `参与角色：${speakers}` : "",
    lastAssistant ? `角色回应重点：${lastAssistant}` : "",
    `形成的回忆：这件事以后可作为关系、偏好、正在发生的故事线来参考。`,
    !lastUser && !lastAssistant ? fallbackLine : ""
  ].filter(Boolean).join(" ");
}

function rememberThread(type, thread, label) {
  const config = memoryConfig();
  if (!config.enabled || !thread?.id) return;
  const line = memoryLineFromMessages(thread.messages || []);
  if (!line) return;
  const stamp = formatDate(nowIso());
  const entry = `${stamp}｜${label}｜${line}`;
  if (config.singleMemoryPerThread) {
    state.memory.threads[thread.id] = clampMemoryText(entry);
  }
  rememberAdvanced(type, thread, label, line);
}

function rememberAdvanced(type, thread, label, line) {
  const advanced = advancedMemory();
  const memo = memoryMemoFromThread(type, thread, label, line);
  const compact = `${label}｜${memo}`;
  if (line.includes("用户本人")) {
    advanced.user = appendMemo(advanced.user, compact);
  }
  if (type === "single" && thread.characterId) {
    const note = characterMemory(thread.characterId);
    note.userStory = appendMemo(note.userStory, compact);
    note.keyFacts = appendMemo(note.keyFacts, line);
    const singleMemory = singleScopedMemory(thread.characterId);
    singleMemory.userStory = appendMemo(singleMemory.userStory, compact);
    singleMemory.keyFacts = appendMemo(singleMemory.keyFacts, line);
    singleMemory.updatedAt = nowIso();
    if (memoryConfig().privateToGroup) {
      for (const { group, member } of groupScopedMemoriesForCharacter(thread.characterId)) {
        member.relationship = appendMemo(member.relationship, `${label} 私聊影响到「${group.title || "群聊"}」：${line}`);
        member.keyFacts = appendMemo(member.keyFacts, line);
        groupScopedMemory(group.id).updatedAt = nowIso();
      }
    }
    return;
  }
  if (type === "group") {
    const groupMemory = groupScopedMemory(thread.id);
    groupMemory.shared = appendMemo(groupMemory.shared, compact, ADVANCED_MEMORY_LIMIT_CHARS * 2);
    if (line.includes("用户本人")) {
      groupMemory.user = appendMemo(groupMemory.user, compact);
    }
    groupMemory.updatedAt = nowIso();
    for (const characterId of thread.memberIds || []) {
      const note = characterMemory(characterId);
      note.groupStory = appendMemo(note.groupStory, compact);
      const member = groupScopedMemberMemory(thread.id, characterId);
      member.story = appendMemo(member.story, compact);
      member.keyFacts = appendMemo(member.keyFacts, line);
    }
  }
}

function memoryPromptFor(type, threadId, characterId = "") {
  const config = memoryConfig();
  if (!config.enabled) return "";
  const parts = [];
  const own = config.singleMemoryPerThread ? state.memory.threads?.[threadId] : "";
  if (own) parts.push(`当前对话记忆：\n${own}`);
  const thread = type === "group"
    ? state.groups.find((item) => item.id === threadId)
    : state.chats.find((item) => item.id === threadId);
  const archive = thread ? threadArchive(thread).summary : "";
  if (archive) parts.push(`当前对话压缩记录：\n${archive}`);
  const advanced = advancedMemory();
  if (advanced.user) parts.push(`关于用户本人的关键记录：\n${advanced.user}`);
  if (type === "group" && threadId) {
    const groupMemory = groupScopedMemory(threadId);
    const groupParts = [
      groupMemory.shared ? `这个群的共同回忆：\n${groupMemory.shared}` : "",
      groupMemory.user ? `这个群里关于用户的记录：\n${groupMemory.user}` : ""
    ];
    if (characterId) {
      const member = groupScopedMemberMemory(threadId, characterId);
      groupParts.push(
        member.relationship ? `我在这个群里和用户/成员的关系变化：\n${member.relationship}` : "",
        member.story ? `我在这个群里的经历备忘：\n${member.story}` : "",
        member.keyFacts ? `我在这个群需要记住的事实：\n${member.keyFacts}` : ""
      );
    }
    const scopedGroup = groupParts.filter(Boolean).join("\n\n");
    if (scopedGroup) parts.push(`当前群聊专属回忆库：\n${scopedGroup}`);
    if (characterId && config.privateToGroup) {
      const singleMemory = singleScopedMemory(characterId);
      const privateCarry = [
        singleMemory.userStory ? `我和用户的私聊故事：\n${singleMemory.userStory}` : "",
        singleMemory.keyFacts ? `私聊关键备忘：\n${singleMemory.keyFacts}` : ""
      ].filter(Boolean).join("\n\n");
      if (privateCarry) parts.push(`当前发言角色可带入群聊的私聊记忆：\n${privateCarry}`);
    }
  }
  if (type === "single" && characterId) {
    const singleMemory = singleScopedMemory(characterId);
    const singleParts = [
      singleMemory.userStory ? `我和用户的私聊故事：\n${singleMemory.userStory}` : "",
      singleMemory.keyFacts ? `私聊关键备忘：\n${singleMemory.keyFacts}` : ""
    ];
    if (config.groupToPrivate) {
      for (const { group, memory, member } of groupScopedMemoriesForCharacter(characterId)) {
        const scopedParts = [
          memory.shared ? `共同回忆：${memory.shared}` : "",
          memory.user ? `关于用户：${memory.user}` : "",
          member.story ? `我在群里的经历：${member.story}` : "",
          member.relationship ? `关系变化：${member.relationship}` : "",
          member.keyFacts ? `关键事实：${member.keyFacts}` : ""
        ].filter(Boolean).join("\n");
        if (scopedParts) singleParts.push(`来自「${group.title || "群聊"}」的相关回忆：\n${scopedParts}`);
      }
    }
    const scopedSingle = singleParts.filter(Boolean).join("\n\n");
    if (scopedSingle) parts.push(`当前角色相关回忆库：\n${scopedSingle}`);
  }
  if (type === "single" && characterId) {
    const note = characterMemory(characterId);
    const characterParts = [
      note.userStory ? `我和用户的故事：\n${note.userStory}` : "",
      note.keyFacts ? `我的关键备忘：\n${note.keyFacts}` : ""
    ].filter(Boolean).join("\n\n");
    if (characterParts) parts.push(`旧版角色专属备忘：\n${characterParts}`);
  }
  return parts.join("\n\n");
}

function clearAutoTalkTimer() {
  if (autoTalkTimer) window.clearTimeout(autoTalkTimer);
  autoTalkTimer = null;
  autoTalkTimerGroupId = null;
}

function syncAutoTalkLoop() {
  const group = state.groups.find((item) => item.autoTalk);
  if (!group) {
    clearAutoTalkTimer();
    return;
  }
  if (autoTalkTimer || sending || autoTalkInFlight) return;
  const delay = Math.max(2500, Number(memoryConfig().autoDelayMs || 6500));
  autoTalkTimerGroupId = group.id;
  autoTalkTimer = window.setTimeout(() => continueGroupAutotalk(group.id), delay);
}

function clearCompanionPulseTimer() {
  if (companionPulseTimer) window.clearTimeout(companionPulseTimer);
  companionPulseTimer = null;
}

function companionThreadEventCount(threadType, thread, eventType = "idle-companion") {
  const since = Date.now() - 24 * 60 * 60 * 1000;
  return companionEvents().filter((event) => event.eventType === eventType && event.threadType === threadType && event.threadId === thread.id && timeValue(event.createdAt) >= since).length;
}

function companionTotalEventCount(eventType = "idle-companion") {
  const since = Date.now() - 24 * 60 * 60 * 1000;
  return companionEvents().filter((event) => event.eventType === eventType && timeValue(event.createdAt) >= since).length;
}

function nextCompanionPulseDelay(companion) {
  const min = Math.max(15, Number(companion.idleMinMinutes || 90));
  const max = Math.max(min, Number(companion.idleMaxMinutes || 240));
  return (min + Math.random() * (max - min)) * 60 * 1000;
}

function eligibleCompanionPulseThreads() {
  const companion = companionConfig();
  if (companionTotalEventCount() >= companionTotalNotificationLimit(companion)) return [];
  const singles = state.characters.map((character) => ({ type: "single", thread: latestChatForCharacter(character.id), character }));
  const groups = state.groups.map((group) => ({ type: "group", thread: group }));
  return [...singles, ...groups].filter((entry) => {
    if (!entry.thread) return false;
    const config = threadIdleCompanionConfig(entry.thread, entry.type, companion);
    return config.enabled && companionThreadEventCount(entry.type, entry.thread) < config.limit;
  });
}

function syncCompanionPulseLoop() {
  const companion = companionConfig();
  if (!companion.idleCompanionEnabled) {
    clearCompanionPulseTimer();
    return;
  }
  if (companionPulseTimer || companionPulseInFlight || sending) return;
  companionPulseTimer = window.setTimeout(() => runCompanionPulse(), nextCompanionPulseDelay(companion));
}

async function runCompanionPulse() {
  companionPulseTimer = null;
  const companion = companionConfig();
  if (!companion.idleCompanionEnabled || companionPulseInFlight || sending || isQuietHoursActive()) {
    syncCompanionPulseLoop();
    return;
  }
  const candidates = eligibleCompanionPulseThreads();
  if (!candidates.length) {
    syncCompanionPulseLoop();
    return;
  }
  const entry = candidates[Math.floor(Math.random() * candidates.length)];
  companionPulseInFlight = true;
  try {
    if (entry.type === "group") await postIdleCompanionGroup(entry.thread);
    else await postIdleCompanionSingle(entry.thread, entry.character);
  } finally {
    companionPulseInFlight = false;
    syncCompanionPulseLoop();
  }
}

async function postIdleCompanionSingle(chat, character) {
  if (!chat || !character) return;
  const pending = { id: uid("msg"), role: "assistant", content: "正在想你", createdAt: nowIso(), pending: true, source: "idle-companion" };
  chat.messages.push(pending);
  chat.updatedAt = nowIso();
  if (state.currentView === "chat" && state.currentThreadType === "single" && state.activeChatId === chat.id) render();
  try {
    const messages = [...collectContextMessages(chat), { role: "user", content: formatUserMessageForModel("（你正在低频主动找我聊天。请结合最近记忆自然发一条消息，可以是问候、接上未完成的话题、一个动作或一句心理活动。不要说系统触发。）") }];
    pending.content = state.settings.apiKey
      ? await requestModelReply(character, chat, { context: { type: "single", threadId: chat.id }, messages })
      : await createLocalIdleReply(character, chat);
    applyAssistantMessageParts(chat, pending, sanitizeSpeakerText(pending.content, character, [...state.characters, userSpeakerForSanitize()]));
  } catch (error) {
    pending.content = `主动消息失败：${error.message}`;
  } finally {
    pending.pending = false;
    pending.createdAt = nowIso();
    chat.updatedAt = nowIso();
    rememberThread("single", chat, `${character.name} 低频主动`);
    void notifyThreadEvent({ eventType: "idle-companion", threadType: "single", thread: chat, character, message: pending, title: character.name, body: pending.content });
    saveState();
    render();
  }
}

async function postIdleCompanionGroup(group) {
  const members = groupMembers(group);
  const member = pickNextGroupSpeaker(members, group, lastGroupSpeakerId(group));
  if (!member) return;
  const pending = { id: uid("msg"), role: "assistant", characterId: member.id, speakerName: member.name, content: "正在接话", createdAt: nowIso(), pending: true, source: "idle-companion" };
  group.messages.push(pending);
  group.updatedAt = nowIso();
  if (state.currentView === "chat" && state.currentThreadType === "group" && state.activeGroupId === group.id) render();
  try {
    const messages = [...collectGroupContextMessages(group), { role: "user", content: formatUserMessageForModel("（群聊进入低频主动聊天。请自然接上最近话题或主动开一个轻量话题，只输出当前角色。）") }];
    pending.content = state.settings.apiKey
      ? await requestModelReply(member, group, { instructions: buildGroupInstructions(member, group, { autonomous: true }), messages })
      : await createLocalAutotalkReply(member, group);
    applyAssistantMessageParts(group, pending, sanitizeSpeakerText(pending.content, member, [...members, userSpeakerForSanitize()]));
    maybeCreatePrivateInvite(member, group, pending.content);
  } catch (error) {
    pending.content = `${member.name} 主动接话失败：${error.message}`;
  } finally {
    pending.pending = false;
    pending.createdAt = nowIso();
    group.updatedAt = nowIso();
    rememberThread("group", group, group.title || "群聊");
    void notifyThreadEvent({ eventType: "idle-companion", threadType: "group", thread: group, characterId: member.id, message: pending, title: group.title || "群聊", body: `${member.name}：${pending.content}` });
    saveState();
    render();
  }
}

function defaultAvatarBackgrounds() {
  return AVATAR_LIBRARY.map((avatar) => ({
    id: `library-${avatar.id}`,
    name: avatar.name,
    kind: "image",
    src: avatar.src,
    builtin: true,
    mediaType: "avatar"
  }));
}

function defaultPhotoLibrary() {
  return [
    ...BUILTIN_BACKGROUNDS.map((background) => ({
      ...background,
      builtin: true,
      mediaType: "background"
    })),
    ...defaultAvatarBackgrounds()
  ];
}

function allBackgrounds() {
  return [...BUILTIN_BACKGROUNDS, ...defaultAvatarBackgrounds(), ...customPhotoLibrary()];
}

function backgroundById(backgroundId) {
  return allBackgrounds().find((background) => background.id === backgroundId) || null;
}

function customPhotoLibrary() {
  state.customBackgrounds = Array.isArray(state.customBackgrounds) ? state.customBackgrounds : [];
  return state.customBackgrounds;
}

function addPhotoToLibrary(dataUrl, fileName = "图片") {
  if (!dataUrl) return null;
  const photo = {
    id: uid("photo"),
    name: String(fileName || "图片").replace(/\.[^.]+$/, "").slice(0, 24) || "图片",
    kind: "image",
    src: dataUrl,
    custom: true,
    mediaType: "photo",
    createdAt: nowIso()
  };
  customPhotoLibrary().push(photo);
  saveState();
  return photo;
}

function activeBackground(character = activeCharacter()) {
  return backgroundById(character?.backgroundId) || BUILTIN_BACKGROUNDS[0];
}

function appBackground() {
  return backgroundById(state.settings?.ui?.backgroundId) || BUILTIN_BACKGROUNDS[0];
}

function threadBackground(thread, fallbackCharacter = activeCharacter()) {
  return backgroundById(thread?.backgroundId) || activeBackground(fallbackCharacter);
}

function backgroundStyle(background) {
  if (background.kind === "image") return `background-image: url('${background.src}')`;
  return `background-image: ${background.value}`;
}

function renderPhotoLibraryItem(photo, label) {
  const thumb = photo.kind === "image"
    ? `<img src="${escapeHtml(photo.src)}" alt="" />`
    : `<span class="photo-library-css" style="${backgroundStyle(photo)}"></span>`;
  return `<button class="photo-library-item" data-app-background-card="${escapeHtml(photo.id)}" type="button">
    ${thumb}
    <span>${escapeHtml(photo.name)}</span>
    <em>${escapeHtml(label)}</em>
  </button>`;
}

function avatarImg(character) {
  return character.avatar || fallbackAvatar(character);
}

function userAvatarImg(profile = userProfile()) {
  return profile.avatar || fallbackAvatar({ name: profile.displayName || "你", avatarTone: ["#f4c76e", "#ef9aaa"] });
}

function speechSupported() {
  return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

function refreshSpeechVoices() {
  speechVoices = speechSupported() ? window.speechSynthesis.getVoices() || [] : [];
  return speechVoices;
}

function availableSpeechVoices() {
  return speechVoices.length ? speechVoices : refreshSpeechVoices();
}

function speechStatusLabel() {
  if (!speechSupported()) return "不支持";
  const count = availableSpeechVoices().length;
  return count ? `${count} 个声线` : "等待系统声线";
}

function renderSpeechVoiceOptions(selected = mediaSettings().ttsVoiceURI) {
  const voices = availableSpeechVoices();
  const options = [`<option value="" ${selected ? "" : "selected"}>自动选择中文声线</option>`];
  for (const voice of voices) {
    const label = `${voice.name}${voice.lang ? ` · ${voice.lang}` : ""}${voice.localService ? " · 本地" : ""}`;
    options.push(`<option value="${escapeHtml(voice.voiceURI)}" ${selected === voice.voiceURI ? "selected" : ""}>${escapeHtml(label)}</option>`);
  }
  return options.join("");
}

function cleanSpeechText(text) {
  return String(text || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/https?:\/\/\S+/g, "链接")
    .replace(/[【】]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 900);
}

function speechSpeakerForMessage(message, fallbackCharacter = activeCharacter()) {
  if (message?.role === "user") return { id: "__user__", name: userDisplayName(), profile: {} };
  if (message?.characterId) return state.characters.find((character) => character.id === message.characterId) || fallbackCharacter;
  return fallbackCharacter;
}

function voiceNameForCharacter(character) {
  const profile = characterProfile(character);
  return String(profile.voiceName || "").trim();
}

function pickSpeechVoice(character = activeCharacter(), media = mediaSettings()) {
  const voices = availableSpeechVoices();
  if (!voices.length) return null;
  const profileVoice = voiceNameForCharacter(character).toLowerCase();
  const globalVoice = String(media.ttsVoiceURI || media.ttsModel || "").toLowerCase();
  const byUri = voices.find((voice) => media.ttsVoiceURI && voice.voiceURI === media.ttsVoiceURI);
  if (byUri) return byUri;
  const byProfile = profileVoice
    ? voices.find((voice) => `${voice.name} ${voice.voiceURI} ${voice.lang}`.toLowerCase().includes(profileVoice))
    : null;
  if (byProfile) return byProfile;
  const byGlobal = globalVoice
    ? voices.find((voice) => `${voice.name} ${voice.voiceURI} ${voice.lang}`.toLowerCase().includes(globalVoice))
    : null;
  if (byGlobal) return byGlobal;
  return voices.find((voice) => /^zh/i.test(voice.lang || "")) || voices[0];
}

function stopSpeech() {
  if (speechSupported()) window.speechSynthesis.cancel();
  speakingMessageId = "";
  render();
}

function speakText(text, options = {}) {
  const clean = cleanSpeechText(text);
  if (!clean) {
    toast("没有可朗读的文本。");
    return false;
  }
  if (!speechSupported()) {
    toast("当前浏览器不支持本地朗读。");
    return false;
  }
  const media = mediaSettings();
  const character = options.character || activeCharacter();
  const utterance = new SpeechSynthesisUtterance(clean);
  const voice = pickSpeechVoice(character, media);
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang || "zh-CN";
  } else {
    utterance.lang = "zh-CN";
  }
  utterance.rate = media.ttsRate;
  utterance.pitch = media.ttsPitch;
  speakingMessageId = options.messageId || "";
  utterance.onend = () => {
    if (speakingMessageId === options.messageId) {
      speakingMessageId = "";
      render();
    }
  };
  utterance.onerror = () => {
    speakingMessageId = "";
    render();
  };
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
  render();
  return true;
}

function voiceTextFromMessage(message) {
  const forwarded = forwardedMessagePayload(message);
  if (forwarded?.items?.length) {
    return forwarded.items.map((item) => `${item.speaker || "消息"}。${item.content || "图片"}`).join("。");
  }
  return message?.content || "";
}

function speakMessage(messageId) {
  const info = activeThreadInfo();
  const message = info.thread?.messages?.find((item) => item.id === messageId);
  if (!message) return;
  if (speakingMessageId === message.id) {
    stopSpeech();
    return;
  }
  const character = speechSpeakerForMessage(message, info.character || info.members?.[0] || activeCharacter());
  speakText(voiceTextFromMessage(message), { character, messageId: message.id });
}

function maybeAutoSpeakThreadEvent(options = {}) {
  const media = mediaSettings();
  if (!media.voiceReplyEnabled || !media.autoPlayVoice) return;
  const message = options.message;
  if (!message || message.role !== "assistant" || message.pending) return;
  const thread = options.thread;
  const type = options.threadType || options.type;
  if (!isThreadActive(type, thread)) return;
  if (document.visibilityState === "hidden") return;
  const character = options.character || state.characters.find((item) => item.id === options.characterId || item.id === message.characterId) || activeCharacter();
  window.setTimeout(() => speakText(voiceTextFromMessage(message), { character, messageId: message.id }), 180);
}

function formatTime(value) {
  return new Intl.DateTimeFormat("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(value));
}

function formatDate(value) {
  return new Intl.DateTimeFormat("zh-CN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(value));
}

function formatHistoryDate(value) {
  return new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", weekday: "short" }).format(new Date(value));
}

function timeValue(value) {
  const time = Date.parse(value || "");
  return Number.isFinite(time) ? time : 0;
}

function unreadCount(thread) {
  const readTime = timeValue(thread.readAt || thread.lastReadAt || thread.updatedAt || thread.createdAt);
  return (thread.messages || []).filter((message) => (
    message.role === "assistant" &&
    !message.pending &&
    timeValue(message.createdAt) > readTime
  )).length;
}

function unreadBadge(thread) {
  const count = unreadCount(thread);
  return count ? `<span class="badge">${Math.min(count, 99)}</span>` : "";
}

function totalUnreadCount() {
  const singleUnread = state.chats.reduce((sum, chat) => {
    const character = state.characters.find((item) => item.id === chat.characterId);
    return sum + (character?.muted ? 0 : unreadCount(chat));
  }, 0);
  const groupUnread = state.groups.reduce((sum, group) => sum + (group.muted ? 0 : unreadCount(group)), 0);
  return singleUnread + groupUnread;
}

function mutedBadge(isMuted) {
  return isMuted ? `<span class="quiet-badge" aria-label="免打扰">静</span>` : "";
}

function notificationSettings() {
  state.settings.notifications = {
    ...defaultNotificationSettings(),
    ...(state.settings.notifications || {})
  };
  return state.settings.notifications;
}

function mediaSettings() {
  const defaults = defaultMediaSettings();
  const media = {
    ...defaults,
    ...(state.settings.media || {})
  };
  media.ttsProvider = String(media.ttsProvider || defaults.ttsProvider);
  media.ttsModel = String(media.ttsModel || "");
  media.ttsVoiceURI = String(media.ttsVoiceURI || "");
  media.ttsRate = Math.min(1.6, Math.max(0.6, Number(media.ttsRate) || defaults.ttsRate));
  media.ttsPitch = Math.min(1.6, Math.max(0.5, Number(media.ttsPitch) || defaults.ttsPitch));
  media.voiceReplyEnabled = Boolean(media.voiceReplyEnabled);
  media.autoPlayVoice = Boolean(media.autoPlayVoice);
  state.settings.media = media;
  return media;
}

function notificationPermissionLabel(status = notificationPermissionStatus) {
  if (status === "granted") return "已允许";
  if (status === "denied") return "已拒绝";
  if (status === "unsupported") return "不支持";
  return "未询问";
}

function notificationRuntimeLabel() {
  if (window.Capacitor?.Plugins?.LocalNotifications) return "Android 本地通知";
  if ("serviceWorker" in navigator && "Notification" in window) return "PWA 通知";
  if ("Notification" in window) return "浏览器通知";
  return "仅站内提示";
}

function isQuietHoursActive() {
  const companion = companionConfig();
  if (!companion.quietHoursEnabled) return false;
  const now = new Date();
  const toMinutes = (value, fallback) => {
    const [hour, minute] = String(value || fallback).split(":").map(Number);
    return Math.min(1439, Math.max(0, (Number.isFinite(hour) ? hour : 0) * 60 + (Number.isFinite(minute) ? minute : 0)));
  };
  const current = now.getHours() * 60 + now.getMinutes();
  const start = toMinutes(companion.quietStart, "23:30");
  const end = toMinutes(companion.quietEnd, "08:00");
  if (start === end) return true;
  return start < end ? current >= start && current < end : current >= start || current < end;
}

function isThreadActive(type, thread) {
  if (state.currentView !== "chat") return false;
  if (type === "group") return state.currentThreadType === "group" && state.activeGroupId === thread?.id;
  return state.currentThreadType === "single" && state.activeChatId === thread?.id;
}

function threadNotificationRoute(type, thread) {
  const params = new URLSearchParams({ view: "chat", threadType: type });
  if (type === "group") params.set("groupId", thread.id);
  else {
    params.set("chatId", thread.id);
    if (thread.characterId) params.set("characterId", thread.characterId);
  }
  return `${location.origin}/?${params.toString()}`;
}

function navigateToNotificationThread(data = {}) {
  const type = data.threadType || data.type;
  if (type === "group") {
    const group = state.groups.find((item) => item.id === data.groupId || item.id === data.threadId);
    if (!group) return false;
    setChatReturnViewFromCurrent();
    state.activeGroupId = group.id;
    state.currentThreadType = "group";
    state.chatMode = "group";
    state.currentView = "chat";
    render();
    return true;
  }
  const chat = state.chats.find((item) => item.id === data.chatId || item.id === data.threadId);
  if (!chat) return false;
  setChatReturnViewFromCurrent();
  state.activeCharacterId = chat.characterId;
  state.activeChatId = chat.id;
  state.currentThreadType = "single";
  state.chatMode = "single";
  state.currentView = "chat";
  render();
  return true;
}

async function requestNotificationPermission() {
  if (!("Notification" in window)) {
    notificationPermissionStatus = "unsupported";
    toast("当前浏览器不支持系统通知。");
    render();
    return notificationPermissionStatus;
  }
  try {
    notificationPermissionStatus = await Notification.requestPermission();
    if (notificationPermissionStatus === "granted") toast("系统通知已开启。");
    if (notificationPermissionStatus === "denied") toast("系统通知被浏览器拒绝，可在浏览器权限里重新打开。");
    if (notificationPermissionStatus === "default") toast("还没有授予系统通知权限。");
  } catch {
    notificationPermissionStatus = readNotificationPermission();
    toast("通知权限请求失败。");
  }
  saveState();
  render();
  return notificationPermissionStatus;
}

function notificationBody(text) {
  return String(text || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
}

async function showCapacitorNotification(payload) {
  const localNotifications = window.Capacitor?.Plugins?.LocalNotifications;
  if (!localNotifications || !notificationSettings().androidBridge) return false;
  try {
    if (localNotifications.requestPermissions) {
      const result = await localNotifications.requestPermissions();
      if (result?.display && result.display !== "granted") return false;
    }
    await localNotifications.schedule({
      notifications: [{
        id: Math.floor(Date.now() % 2147483647),
        title: payload.title,
        body: payload.body,
        channelId: "liora-companion",
        extra: payload.data
      }]
    });
    return true;
  } catch {
    return false;
  }
}

async function showBrowserNotification(payload) {
  if (!("Notification" in window)) return false;
  notificationPermissionStatus = readNotificationPermission();
  if (notificationPermissionStatus !== "granted") return false;
  try {
    const registration = "serviceWorker" in navigator ? await navigator.serviceWorker.ready.catch(() => null) : null;
    if (registration?.showNotification) {
      await registration.showNotification(payload.title, {
        body: payload.body,
        tag: payload.tag,
        data: payload.data,
        icon: "icon.svg",
        badge: "icon.svg",
        vibrate: notificationSettings().vibrate ? [80, 30, 80] : undefined
      });
      return true;
    }
    const notification = new Notification(payload.title, {
      body: payload.body,
      tag: payload.tag,
      data: payload.data,
      icon: "icon.svg"
    });
    notification.onclick = () => {
      window.focus();
      navigateToNotificationThread(payload.data);
      notification.close();
    };
    return true;
  } catch {
    return false;
  }
}

async function notifyThreadEvent(options = {}) {
  const settings = notificationSettings();
  const thread = options.thread;
  const type = options.threadType || options.type;
  const eventType = options.eventType || "ordinary";
  if (thread && type && options.logEvent !== false) {
    const logged = logCompanionEvent({ ...options, thread, threadType: type, eventType });
    if (logged) saveState();
  }
  maybeAutoSpeakThreadEvent({ ...options, thread, threadType: type, eventType });
  if (!settings.enabled || !thread || !type) return false;
  const muted = type === "group"
    ? Boolean(thread.muted)
    : Boolean(state.characters.find((character) => character.id === thread.characterId)?.muted);
  if (!options.force && settings.respectThreadMute && muted) return false;
  if (!options.force && settings.followQuietHours && isQuietHoursActive()) return false;
  if (!options.force && isThreadActive(type, thread)) return false;
  if (eventType === "private-invite" && !settings.notifyPrivateInvites) return false;
  if (eventType === "group-autotalk" && !settings.notifyGroupAutotalk) return false;
  if (eventType === "idle-companion" && !settings.notifyIdleCompanion) return false;
  if (eventType === "forward-reply" && !settings.notifyForwardReplies) return false;
  if (eventType === "private-share" && !settings.notifyPrivateShares) return false;
  if (eventType === "ordinary" && !settings.notifyOrdinaryReplies) return false;

  const payload = {
    title: options.title || (type === "group" ? thread.title || "群聊" : state.characters.find((character) => character.id === thread.characterId)?.name || "新消息"),
    body: settings.showBodyPreview ? notificationBody(options.body || options.message?.content || "有一条新消息。") : "有一条新消息。",
    tag: `liora-${type}-${thread.id}`,
    data: {
      app: "liora",
      eventType,
      threadType: type,
      threadId: thread.id,
      chatId: type === "single" ? thread.id : "",
      characterId: type === "single" ? thread.characterId || "" : options.characterId || "",
      groupId: type === "group" ? thread.id : "",
      url: threadNotificationRoute(type, thread)
    }
  };
  if (settings.inAppToasts) toast(`${payload.title}：${payload.body}`);
  const nativeShown = await showCapacitorNotification(payload);
  if (nativeShown) return true;
  if (!settings.browserNotifications) return false;
  return showBrowserNotification(payload);
}

async function sendTestNotification() {
  const settings = notificationSettings();
  if (!settings.enabled) {
    toast("通知总开关未开启。");
    return;
  }
  if (readNotificationPermission() !== "granted") {
    await requestNotificationPermission();
  }
  const thread = state.currentThreadType === "group" ? activeGroup() : activeChat();
  await notifyThreadEvent({
    eventType: "test",
    threadType: state.currentThreadType === "group" ? "group" : "single",
    thread,
    title: "Liora 通知测试",
    body: "这是一条本地通知测试。点击后会回到当前对话。",
    force: true
  });
}

function threadSearchTextForCharacter(character) {
  const chats = chatsForCharacter(character.id);
  const latest = chats[0];
  const last = latest?.messages?.[latest.messages.length - 1];
  return [
    character.name,
    character.subtitle,
    character.relationship,
    character.draft,
    latest?.title,
    last?.content,
    ...(character.tags || [])
  ].filter(Boolean).join(" ").toLowerCase();
}

function threadSearchTextForGroup(group) {
  const last = group.messages?.[group.messages.length - 1];
  return [
    group.title,
    group.topic,
    group.draft,
    last?.content,
    ...groupMembers(group).map((member) => member.name)
  ].filter(Boolean).join(" ").toLowerCase();
}

function matchesThreadSearch(text) {
  const query = normalizeHistorySearch(threadSearchQuery);
  if (!query) return true;
  return String(text || "").toLowerCase().includes(query);
}

function draftPreview(value) {
  const draft = String(value || "").trim();
  return draft ? `<span class="draft-mark">草稿</span>${escapeHtml(draft).slice(0, 52)}` : "";
}

function markThreadRead(thread, readAt = nowIso()) {
  if (!thread) return;
  thread.readAt = readAt;
}

function setChatReturnViewFromCurrent() {
  if (["home", "chats", "discover", "cards", "profile"].includes(state.currentView)) {
    state.chatReturnView = state.currentView;
  }
}

function chatReturnTarget() {
  return ["home", "chats", "discover", "cards", "memories", "profile"].includes(state.chatReturnView) ? state.chatReturnView : "chats";
}

function render() {
  applyTheme();
  $(".phone")?.classList.toggle("is-chat", state.currentView === "chat");
  renderNav();
  if (state.currentView === "home") renderHome();
  if (state.currentView === "chats") renderChats();
  if (state.currentView === "chat") renderChat();
  if (state.currentView === "discover") renderDiscover();
  if (state.currentView === "cards") renderCards();
  if (state.currentView === "memories") renderMemories();
  if (state.currentView === "profile") renderMe();
  if (state.currentView === "settings") renderSettings();
  if (state.currentView !== "chat") {
    const view = $(".view", screen);
    if (view) view.setAttribute("style", backgroundStyle(appBackground()));
  }
  syncConversationSession();
  enhanceTextareaExpanders(screen);
  saveState();
  syncAutoTalkLoop();
  syncCompanionPulseLoop();
  syncFollowUpLoop();
}

function renderNav() {
  const nav = $("#appNav");
  const unread = totalUnreadCount();
  const items = [
    ["home", "主页", "home"],
    ["chats", "消息", "messages"],
    ["discover", "发现", "sparkles"],
    ["cards", "角色", "card"],
    ["profile", "我的", "card"]
  ];
  nav.innerHTML = items
    .map(([view, label, iconName]) => {
      const active = view === state.currentView || (state.currentView === "chat" && view === "chats") || (state.currentView === "settings" && view === "profile");
      const badge = view === "chats" && unread ? `<span class="nav-badge">${Math.min(unread, 99)}</span>` : "";
      return `<button class="nav-button ${active ? "is-active" : ""}" data-view="${view}" type="button">${icon(iconName)}<span>${label}</span>${badge}</button>`;
    })
    .join("");
}

function renderTopbar(title, eyebrow, actions = "") {
  return `<header class="topbar">
    <div class="brand"><p>${escapeHtml(eyebrow)}</p><h1>${escapeHtml(title)}</h1></div>
    <div class="top-actions">${actions}</div>
  </header>`;
}

function renderMe() {
  const profile = userProfile();
  const companion = companionConfig();
  const notifications = notificationSettings();
  const totalMessages = [...state.chats, ...state.groups].reduce((sum, thread) => sum + threadMessageCount(thread), 0);
  const customPhotos = customPhotoLibrary().length;
  const defaultPhotos = defaultPhotoLibrary().length;
  screen.innerHTML = `<section class="view me-view">
    <header class="me-simple-title"><h1>我的</h1></header>
    <button class="me-profile-card" data-action="focus-persona-settings" type="button">
      <span class="me-avatar"><img src="${userAvatarImg(profile)}" alt="" /></span>
      <span class="me-profile-copy">
        <strong>${escapeHtml(profile.displayName || "你")}</strong>
        <em>${escapeHtml(profile.selfIntro || profile.persona || "点击修改个人信息")}</em>
      </span>
      ${icon("back")}
    </button>
    <section class="me-stat-strip">
      ${renderMemoryMetric("消息", totalMessages)}
      ${renderMemoryMetric("角色", state.characters.length)}
      ${renderMemoryMetric("群聊", state.groups.length)}
      ${renderMemoryMetric("未读", totalUnreadCount())}
    </section>
    <section class="me-menu-group">
      <button class="me-menu-row" data-view="memories" type="button"><span>回忆库</span>${icon("back")}</button>
      <button class="me-menu-row" data-settings-section="media" data-settings-item="media-library" type="button"><span>照片库</span><em>${defaultPhotos} 默认 · ${customPhotos} 自定义</em>${icon("back")}</button>
      <button class="me-menu-row" data-action="focus-companion-settings" type="button"><span>主动陪伴</span><em>${companion.idleCompanionEnabled ? "开启" : "关闭"}</em>${icon("back")}</button>
    </section>
    <section class="me-menu-group">
      <button class="me-menu-row" data-action="focus-chat-settings" type="button"><span>聊天体验</span><em>${assistantMessageStyleLabel(state.settings.chat?.assistantMessageStyle)}</em>${icon("back")}</button>
      <button class="me-menu-row" data-action="focus-notification-settings" type="button"><span>通知与后台</span><em>${notifications.enabled ? "通知开" : "通知关"}</em>${icon("back")}</button>
      <button class="me-menu-row" data-view="settings" type="button"><span>设置</span>${icon("back")}</button>
      <button class="me-menu-row" data-action="import" type="button"><span>导入存档</span>${icon("back")}</button>
      <button class="me-menu-row" data-action="export" type="button"><span>导出存档</span>${icon("back")}</button>
    </section>
  </section>`;
}

function renderHome() {
  const character = activeCharacter();
  if (!character) {
    screen.innerHTML = `<section class="view home-view empty-app-view">
      ${renderTopbar(
        state.settings.ui.appTitle || "Liora Archive",
        "本地优先 / 示例角色",
        `<button class="icon-button" data-action="import" type="button" aria-label="导入">${icon("upload")}</button>
         <button class="icon-button" data-action="export" type="button" aria-label="导出">${icon("download")}</button>`
      )}
      <section class="empty-start-hero">
        <div>
          <p class="section-label">开始</p>
          <h2>先创建一个角色卡</h2>
          <p>应用会保留几个默认示例角色、群聊和照片素材。你也可以继续添加自己的角色、群聊和图片。</p>
        </div>
        <div class="row-actions">
          <button class="solid-mini" data-action="new-character" type="button">${icon("plus")}创建角色</button>
          <button class="plain-mini" data-action="import" type="button">${icon("upload")}导入存档</button>
        </div>
      </section>
      <section class="settings-item-list">
        <button class="settings-item-row" data-action="focus-persona-settings" type="button"><span class="hub-icon">${icon("card")}</span><span><strong>填写我的资料</strong><em>头像、爱好、边界、长期目标</em></span>${icon("back")}</button>
        <button class="settings-item-row" data-view="discover" type="button"><span class="hub-icon">${icon("sparkles")}</span><span><strong>查看发现</strong><em>动态流会在创建角色后变得完整</em></span>${icon("back")}</button>
        <button class="settings-item-row" data-view="settings" type="button"><span class="hub-icon">${icon("settings")}</span><span><strong>配置模型</strong><em>API Key、模型、通知、数据备份</em></span>${icon("back")}</button>
      </section>
    </section>`;
    return;
  }
  const chats = chatsForCharacter(character.id);
  const recent = recentThreads(6);
  screen.innerHTML = `<section class="view home-view">
    ${renderTopbar(
      state.settings.ui.appTitle || "Liora Archive",
      "本地存档 / 角色卡",
      `<button class="icon-button" data-action="import" type="button" aria-label="导入">${icon("upload")}</button>
       <button class="icon-button" data-action="export" type="button" aria-label="导出">${icon("download")}</button>`
    )}
    <section class="home-hero">
      <div class="hero-copy">
        <div class="hero-meta">
          <span class="chip accent">LOCAL SAVE</span>
          <span class="chip">${escapeHtml(chats.length)} 个会话</span>
        </div>
        <h2>${escapeHtml(character.name)}</h2>
        <p>${escapeHtml(character.subtitle)}</p>
        <div class="row-actions">
          <button class="solid-mini" data-action="open-chat" type="button">${icon("play")}继续</button>
          <button class="plain-mini" data-action="new-chat" type="button">${icon("plus")}新档</button>
        </div>
      </div>
      <div class="hero-portrait"><img src="${avatarImg(character)}" alt="${escapeHtml(character.name)}" /></div>
    </section>

    <div class="section-head">
      <div><p class="section-label">Game Save Slots</p><h2>角色存档槽</h2></div>
      <button class="plain-mini" data-action="new-character" type="button">${icon("plus")}新角色</button>
    </div>
    <div class="save-list">${state.characters.map((item, index) => renderSaveSlot(item, index)).join("")}</div>

    <div class="section-head">
      <div><p class="section-label">Recent Threads</p><h2>最近会话</h2></div>
      <button class="plain-mini" data-view="chats" type="button">全部</button>
    </div>
    <div class="chat-list">${recent.map((thread) => thread.type === "group" ? renderGroupRow(thread.group) : renderCharacterThreadRow(thread.character, true)).join("")}</div>
  </section>`;
}

function renderSaveSlot(character, index) {
  const chats = chatsForCharacter(character.id);
  const latest = chats[0];
  return `<button class="save-slot ${character.id === state.activeCharacterId ? "is-active" : ""}" data-select-character="${character.id}" type="button">
    <div class="slot-cover"><img src="${avatarImg(character)}" alt="" /></div>
    <div class="slot-copy">
      <p class="mini-label">SAVE ${String(index + 1).padStart(2, "0")} · ${escapeHtml(character.relationship || "角色")}</p>
      <h3>${escapeHtml(character.name)}</h3>
      <p>${escapeHtml(latest?.title || "暂无会话")} · ${chats.length} 个对话</p>
    </div>
    <span class="slot-action">${icon(character.id === state.activeCharacterId ? "check" : "play")}</span>
  </button>`;
}

function renderChatRow(chat, includeCharacter = false) {
  const character = state.characters.find((item) => item.id === chat.characterId) || activeCharacter();
  const last = chat.messages[chat.messages.length - 1];
  const unread = unreadBadge(chat);
  return `<button class="chat-row ${chat.id === state.activeChatId ? "is-active" : ""}" data-open-chat="${chat.id}" type="button">
    <div class="chat-avatar"><img src="${avatarImg(character)}" alt="" /></div>
    <div class="chat-copy">
      <h3>${includeCharacter ? `${escapeHtml(character.name)} · ` : ""}${escapeHtml(chat.title || "未命名对话")}</h3>
      <p>${escapeHtml(last?.content || "暂无消息").slice(0, 64)} · ${formatDate(chat.updatedAt)}</p>
    </div>
    ${unread}
  </button>`;
}

function renderCharacterThreadRow(character, includeMode = false) {
  const chats = chatsForCharacter(character.id);
  const chat = chats[0] || createChatForCharacter(character.id, state, false);
  const last = chat.messages[chat.messages.length - 1];
  const unread = chats.reduce((sum, item) => sum + unreadCount(item), 0);
  const active = state.activeCharacterId === character.id && state.currentThreadType === "single";
  const pinned = character.pinnedAt ? `<span class="thread-pin">${icon("bookmark")}</span>` : "";
  const preview = draftPreview(character.draft) || escapeHtml(last?.content || chat.title || "暂无消息").slice(0, 64);
  return `<div class="chat-row-shell" data-thread-card="${character.id}">
    <div class="chat-row character-thread ${active ? "is-active" : ""}">
      <button class="thread-main" data-open-character-thread="${character.id}" type="button">
        <div class="chat-avatar"><img src="${avatarImg(character)}" alt="" /></div>
        <div class="chat-copy">
          <h3>${escapeHtml(character.name)}${includeMode ? ` · ${escapeHtml(character.relationship || "私聊")}` : ""}</h3>
          <p>${preview} · ${chats.length} 个存档 · ${formatDate(chat.updatedAt)}</p>
        </div>
      </button>
      <div class="chat-row-meta">
        ${pinned}
        ${mutedBadge(character.muted)}
        ${unread && !character.muted ? `<span class="badge">${Math.min(unread, 99)}</span>` : ""}
        <button class="icon-button row-more" data-open-character-detail="${character.id}" type="button" aria-label="聊天详情">${icon("more")}</button>
      </div>
    </div>
  </div>`;
}

function renderGroupRow(group) {
  const members = groupMembers(group);
  const last = group.messages[group.messages.length - 1];
  const active = state.activeGroupId === group.id && state.currentThreadType === "group";
  const summary = last
    ? `${speakerLabel(last)}：${last.content}`
    : "暂无群消息";
  const preview = draftPreview(group.draft) || escapeHtml(summary).slice(0, 64);
  return `<div class="chat-row group-row ${active ? "is-active" : ""}">
    <button class="thread-main" data-open-group="${group.id}" type="button">
      ${renderAvatarStack(members)}
      <div class="chat-copy">
        <h3>${escapeHtml(group.title || "未命名群聊")}</h3>
        <p>${preview} · ${members.length} 人 · ${formatDate(group.updatedAt)}</p>
      </div>
    </button>
    <div class="chat-row-meta">
      ${mutedBadge(group.muted)}
      ${unreadCount(group) && !group.muted ? `<span class="badge">${Math.min(unreadCount(group), 99)}</span>` : ""}
      <button class="icon-button row-more" data-open-group-detail="${group.id}" type="button" aria-label="群聊详情">${icon("more")}</button>
    </div>
  </div>`;
}

function renderAvatarStack(members) {
  const shown = members.slice(0, 4);
  return `<div class="avatar-stack" aria-label="${escapeHtml(shown.map((member) => member.name).join("、"))}">
    ${shown.map((member) => `<img src="${avatarImg(member)}" alt="" />`).join("")}
  </div>`;
}

function renderThreadCardActionSheet() {
  if (!threadCardActionCharacterId) return "";
  const character = state.characters.find((item) => item.id === threadCardActionCharacterId);
  if (!character) return "";
  const chats = chatsForCharacter(character.id);
  return `<div class="sheet-backdrop" data-action="close-thread-card-actions">
    <section class="forward-sheet thread-action-sheet" role="dialog" aria-label="${escapeHtml(character.name)}对话操作">
      <header>
        <div>
          <p class="section-label">Thread Actions</p>
          <h3>${escapeHtml(character.name)}</h3>
        </div>
        <button class="icon-button" data-action="close-thread-card-actions" type="button" aria-label="关闭">${icon("close")}</button>
      </header>
      <div class="thread-action-grid">
        <button class="plain-mini" data-open-character-thread="${character.id}" type="button">${icon("messages")}打开对话</button>
        <button class="plain-mini" data-create-archive-for="${character.id}" type="button">${icon("plus")}新聊天存档</button>
        <button class="plain-mini" data-toggle-pin-character="${character.id}" type="button">${icon("bookmark")}${character.pinnedAt ? "取消置顶" : "置顶"}</button>
        <button class="plain-mini" data-toggle-mute-character="${character.id}" type="button">${icon("sparkles")}${character.muted ? "取消免打扰" : "免打扰"}</button>
        <button class="plain-mini" data-toggle-unread-character="${character.id}" type="button">${icon("messages")}${chats.reduce((sum, item) => sum + unreadCount(item), 0) ? "标记已读" : "标记未读"}</button>
        <button class="plain-mini" data-edit-character="${character.id}" type="button">${icon("card")}角色资料</button>
        <button class="plain-mini danger-mini" data-open-delete-archives="${character.id}" type="button">${icon("trash")}删除聊天记录</button>
      </div>
      <p class="sheet-note">当前保留 ${chats.length} 个聊天存档。删除聊天记录不会清除角色记忆。</p>
    </section>
  </div>`;
}

function renderDeleteArchiveSheet() {
  if (!deleteArchiveCharacterId) return "";
  const character = state.characters.find((item) => item.id === deleteArchiveCharacterId);
  if (!character) return "";
  const chats = chatsForCharacter(character.id);
  return `<div class="sheet-backdrop" data-action="close-delete-archives">
    <section class="forward-sheet archive-delete-sheet" role="dialog" aria-label="${escapeHtml(character.name)}删除聊天记录">
      <header>
        <div>
          <p class="section-label">删除存档</p>
          <h3>${escapeHtml(character.name)}</h3>
        </div>
        <button class="icon-button" data-action="close-delete-archives" type="button" aria-label="关闭">${icon("close")}</button>
      </header>
      <button class="plain-mini danger-mini wide-action" data-delete-all-archives="${character.id}" type="button">${icon("trash")}删除全部聊天记录</button>
      <div class="archive-list">
        ${chats.map((chat) => renderArchiveManageRow(chat, character, true)).join("")}
      </div>
      <p class="sheet-note">只删除聊天存档，不删除角色卡、头像、人设和记忆。</p>
    </section>
  </div>`;
}

function renderGroupActionSheet() {
  if (!groupActionId) return "";
  const group = state.groups.find((item) => item.id === groupActionId);
  if (!group) return "";
  return `<div class="sheet-backdrop" data-action="close-group-actions">
    <section class="forward-sheet thread-action-sheet" role="dialog" aria-label="${escapeHtml(group.title || "群聊")}操作">
      <header>
        <div>
          <p class="section-label">Group Actions</p>
          <h3>${escapeHtml(group.title || "群聊")}</h3>
        </div>
        <button class="icon-button" data-action="close-group-actions" type="button" aria-label="关闭">${icon("close")}</button>
      </header>
      <div class="thread-action-grid">
        <button class="plain-mini" data-open-group="${group.id}" type="button">${icon("messages")}打开群聊</button>
        <button class="plain-mini" data-toggle-mute-group="${group.id}" type="button">${icon("sparkles")}${group.muted ? "取消免打扰" : "免打扰"}</button>
        <button class="plain-mini" data-toggle-unread-group="${group.id}" type="button">${icon("messages")}${unreadCount(group) ? "标记已读" : "标记未读"}</button>
        <button class="plain-mini" data-edit-group="${group.id}" type="button">${icon("edit")}群聊设置</button>
      </div>
    </section>
  </div>`;
}

function renderChats() {
  const mode = state.chatMode || "recent";
  const recent = recentThreads(50).filter((thread) => thread.type === "group"
    ? matchesThreadSearch(threadSearchTextForGroup(thread.group))
    : matchesThreadSearch(threadSearchTextForCharacter(thread.character)));
  const groups = state.groups.filter((group) => matchesThreadSearch(threadSearchTextForGroup(group)));
  const characters = characterThreadEntries().filter((entry) => matchesThreadSearch(threadSearchTextForCharacter(entry.character)));
  screen.innerHTML = `<section class="view">
    ${renderTopbar(
      "消息",
      mode === "group" ? "群聊存档" : mode === "single" ? "角色对话" : "最近对话",
      mode === "group"
        ? `<button class="icon-button" data-action="new-group" type="button" aria-label="新建群聊">${icon("plus")}</button>`
        : ""
    )}
    <div class="chip-row">
      <button class="tab-pill ${mode === "recent" ? "chip accent" : ""}" data-chat-mode="recent" type="button">最近</button>
      <button class="tab-pill ${mode === "single" ? "chip accent" : ""}" data-chat-mode="single" type="button">单聊</button>
      <button class="tab-pill ${mode === "group" ? "chip accent" : ""}" data-chat-mode="group" type="button">群聊</button>
    </div>
    <label class="thread-search">
      <span>搜索会话</span>
      <input id="threadSearch" value="${escapeHtml(threadSearchQuery)}" placeholder="搜角色、群、聊天内容或草稿" />
    </label>
    ${
      mode === "recent"
        ? `<div class="section-head">
            <div><p class="section-label">Recent Threads</p><h2>最近对话</h2></div>
          </div>
          <div class="chat-list">${recent.length ? recent.map((thread) => thread.type === "group" ? renderGroupRow(thread.group) : renderCharacterThreadRow(thread.character, true)).join("") : `<p class="empty-history">没有匹配的会话。</p>`}</div>`
        : mode === "group"
        ? `<div class="section-head">
            <div><p class="section-label">Group Saves</p><h2>群聊存档</h2></div>
            <button class="plain-mini" data-action="new-group" type="button">${icon("plus")}新群聊</button>
          </div>
          <div class="chat-list">${groups.length ? groups.map((group) => renderGroupRow(group)).join("") : `<p class="empty-history">没有匹配的群聊。</p>`}</div>`
        : `<div class="section-head">
            <div><p class="section-label">Character Threads</p><h2>角色对话卡</h2></div>
          </div>
          <div class="chat-list">${characters.length ? characters.map((entry) => renderCharacterThreadRow(entry.character, false)).join("") : `<p class="empty-history">没有匹配的角色对话。</p>`}</div>`
    }
    ${renderThreadCardActionSheet()}
    ${renderDeleteArchiveSheet()}
    ${renderGroupActionSheet()}
  </section>`;
}

function threadMessageCount(thread) {
  return (thread?.messages || []).filter((message) => !message.pending && ["user", "assistant"].includes(message.role)).length;
}

function threadFavoriteCount(thread) {
  return (thread?.messages || []).filter((message) => message.starred).length;
}

function threadPinnedCount(thread) {
  return (thread?.messages || []).filter((message) => message.pinned).length;
}

function threadMediaCount(thread) {
  return (thread?.messages || []).filter((message) => /\bhttps?:\/\/\S+\.(png|jpe?g|webp|gif)\b/i.test(message.content || "")).length;
}

function memoryHasText(value) {
  return String(value || "").trim().length > 0;
}

function compactMemoryPreview(value, empty = "还没有写入记录。") {
  const text = String(value || "").trim();
  return text ? escapeHtml(text.slice(-160)) : `<span class="muted-text">${empty}</span>`;
}

function normalizeMemorySearch(value) {
  return String(value || "").trim().toLowerCase();
}

function memoryMatchesQuery(parts, query = memorySearchQuery) {
  const normalized = normalizeMemorySearch(query);
  if (!normalized) return true;
  return parts.filter(Boolean).join("\n").toLowerCase().includes(normalized);
}

function renderMemoryMetric(label, value) {
  return `<span class="memory-metric"><strong>${escapeHtml(value)}</strong>${escapeHtml(label)}</span>`;
}

function discoverState() {
  state.discover = normalizeDiscoverState(state.discover);
  if (state.discover.selectedCharacterId && !state.characters.some((character) => character.id === state.discover.selectedCharacterId)) {
    state.discover.selectedCharacterId = "";
  }
  if (!state.discover.selectedCharacterId && state.characters[0]) state.discover.selectedCharacterId = state.characters[0].id;
  return state.discover;
}

function discoverAuthor(post) {
  if (post.authorType === "character") {
    const character = state.characters.find((item) => item.id === post.authorId);
    return {
      name: character?.name || "已删除角色",
      avatar: avatarImg(character),
      meta: "角色动态",
      character
    };
  }
  if (post.authorType === "group") {
    const group = state.groups.find((item) => item.id === post.authorId);
    return {
      name: group?.title || "已删除群聊",
      avatar: "",
      meta: "群聊动态",
      group
    };
  }
  const profile = userProfile();
  return {
    name: profile.displayName || "你",
    avatar: userAvatarImg(profile),
    meta: "我的动态",
    profile
  };
}

function renderDiscoverPost(post) {
  const author = discoverAuthor(post);
  const avatar = post.authorType === "group"
    ? renderAvatarStack(groupMembers(author.group || { memberIds: [] }))
    : `<span class="chat-avatar"><img src="${escapeHtml(author.avatar)}" alt="" /></span>`;
  return `<article class="discover-post">
    <div class="discover-post-head">
      ${avatar}
      <div>
        <strong>${escapeHtml(author.name)}</strong>
        <span>${escapeHtml(author.meta)} · ${formatDate(post.createdAt)}</span>
      </div>
    </div>
    <p>${escapeHtml(post.content || "")}</p>
    ${post.source ? `<small>${escapeHtml(post.source)}</small>` : ""}
    <div class="discover-actions">
      <button class="plain-mini" data-toggle-discover-like="${escapeHtml(post.id)}" type="button">${icon("bookmark")}${post.liked ? "已收藏" : "收藏"}</button>
      ${post.authorType === "character" && author.character ? `<button class="plain-mini" data-open-character-thread="${escapeHtml(author.character.id)}" type="button">${icon("messages")}私聊</button>` : ""}
      ${post.authorType === "group" && author.group ? `<button class="plain-mini" data-open-group="${escapeHtml(author.group.id)}" type="button">${icon("messages")}进群</button>` : ""}
      <button class="plain-mini danger-mini" data-delete-discover-post="${escapeHtml(post.id)}" type="button">${icon("trash")}删除</button>
    </div>
  </article>`;
}

function renderDiscover() {
  const discover = discoverState();
  const selected = state.characters.find((character) => character.id === discover.selectedCharacterId);
  screen.innerHTML = `<section class="view discover-view">
    ${renderTopbar("发现", "动态 / 角色日常", `<button class="icon-button" data-action="new-character" type="button" aria-label="新建角色">${icon("plus")}</button>`)}
    <section class="discover-composer settings-panel">
      <div class="panel-head">
        <div><p class="section-label">发动态</p><h3>我的动态</h3></div>
        <span class="mini-label">${discover.posts.length} 条</span>
      </div>
      <textarea id="discoverDraftInput" rows="3" placeholder="写一条本地动态。以后角色可以看到这些公开日常。">${escapeHtml(discover.draft || "")}</textarea>
      <div class="row-actions">
        <button class="solid-mini" data-action="publish-user-post" type="button" ${discover.draft.trim() ? "" : "disabled"}>${icon("send")}发布</button>
        <button class="plain-mini" data-action="clear-discover-draft" type="button">${icon("close")}清空</button>
      </div>
    </section>
    <section class="discover-composer settings-panel">
      <div class="panel-head">
        <div><p class="section-label">角色动态</p><h3>让角色发一条</h3></div>
        <button class="plain-mini" data-action="generate-character-post" type="button" ${selected ? "" : "disabled"}>${icon("sparkles")}生成</button>
      </div>
      <label><span>选择角色</span><select id="discoverCharacterSelect" ${state.characters.length ? "" : "disabled"}>
        ${state.characters.length ? state.characters.map((character) => `<option value="${escapeHtml(character.id)}" ${character.id === discover.selectedCharacterId ? "selected" : ""}>${escapeHtml(character.name)}</option>`).join("") : `<option value="">还没有角色</option>`}
      </select></label>
      <p>${selected ? `会结合「${escapeHtml(selected.name)}」的人设、最近聊天和记忆生成动态。` : "创建角色后，这里可以让角色按人设发动态。"}</p>
    </section>
    <section class="discover-feed">
      ${discover.posts.length ? discover.posts.map(renderDiscoverPost).join("") : `<section class="empty-start-hero">
        <div>
          <p class="section-label">动态流</p>
          <h2>还没有动态</h2>
          <p>你可以先发一条日常。创建角色后，她们也可以在这里留下自己的动态。</p>
        </div>
        <div class="row-actions">
          <button class="solid-mini" data-action="new-character" type="button">${icon("plus")}创建角色</button>
        </div>
      </section>`}
    </section>
  </section>`;
}

function addDiscoverPost(post) {
  const discover = discoverState();
  const now = nowIso();
  discover.posts.unshift({
    id: uid("post"),
    authorType: post.authorType || "user",
    authorId: post.authorId || "",
    content: cleanProductCopy(post.content || "").trim(),
    source: cleanProductCopy(post.source || ""),
    visibility: post.visibility || "local",
    liked: false,
    createdAt: now,
    updatedAt: now
  });
  discover.posts = discover.posts.slice(0, 300);
  saveState();
}

function publishUserPost() {
  const discover = discoverState();
  const content = String(discover.draft || "").trim();
  if (!content) return;
  addDiscoverPost({ authorType: "user", content, source: "手动发布" });
  discover.draft = "";
  render();
  toast("动态已发布。");
}

async function createLocalCharacterPost(character) {
  await new Promise((resolve) => setTimeout(resolve, 260));
  const chat = latestChatForCharacter(character.id);
  const last = chat?.messages?.filter((message) => !message.pending).slice(-1)[0];
  const topic = last?.content ? `刚才还在想你说的「${String(last.content).replace(/\s+/g, " ").slice(0, 56)}」` : "今天也想留一点日常记录";
  return `${topic}。\n\n${character.profile?.speechStyle || character.subtitle || "这条是按角色卡生成的本地动态。"}`
    .replace(/\s+\n/g, "\n")
    .slice(0, 260);
}

async function generateCharacterPost() {
  const discover = discoverState();
  const character = state.characters.find((item) => item.id === discover.selectedCharacterId) || state.characters[0];
  if (!character) {
    toast("先创建一个角色。");
    openCharacterDialog();
    return;
  }
  let content = "";
  try {
    const chat = latestChatForCharacter(character.id);
    const messages = [
      ...collectContextMessages(chat || { messages: [] }).slice(-10),
      {
        role: "user",
        content: formatUserMessageForModel("（请以你的角色身份发一条动态，不是聊天回复。像日常动态一样自然，可以是一句话、动作、心情、近况或对我的轻微惦记。不要说系统触发，不要提到提示词。）")
      }
    ];
    content = state.settings.apiKey
      ? await requestModelReply(character, chat || { messages: [], settings: defaultThreadSettings("single"), archive: defaultArchiveState() }, {
          context: { type: "single", threadId: chat?.id || "" },
          messages
        })
      : await createLocalCharacterPost(character);
  } catch (error) {
    content = `动态生成失败：${error.message}`;
  }
  addDiscoverPost({
    authorType: "character",
    authorId: character.id,
    content: sanitizeSpeakerText(content, character, [...state.characters, userSpeakerForSanitize()]),
    source: "角色动态"
  });
  render();
  toast(`${character.name} 发布了一条动态。`);
}

function deleteDiscoverPost(postId) {
  const discover = discoverState();
  discover.posts = discover.posts.filter((post) => post.id !== postId);
  saveState();
  render();
}

function toggleDiscoverLike(postId) {
  const post = discoverState().posts.find((item) => item.id === postId);
  if (!post) return;
  post.liked = !post.liked;
  post.updatedAt = nowIso();
  saveState();
  render();
}

function renderMemories() {
  memoryConfig();
  const advanced = advancedMemory();
  const privateCards = state.characters.map((character) => {
    const chat = latestChatForCharacter(character.id);
    const single = singleScopedMemory(character.id);
    const relatedGroups = groupScopedMemoriesForCharacter(character.id)
      .map(({ group, memory, member }) => ({
        group,
        text: [memory.shared, memory.user, member.relationship, member.story, member.keyFacts].filter(Boolean).join("\n")
      }))
      .filter((item) => memoryHasText(item.text));
    const archiveCount = chatsForCharacter(character.id).filter((item) => memoryHasText(threadArchive(item).summary)).length;
    const hasPrivateMemory = memoryHasText(single.userStory) || memoryHasText(single.keyFacts);
    if (!memoryMatchesQuery([
      character.name,
      character.subtitle,
      character.relationship,
      single.userStory,
      single.keyFacts,
      relatedGroups.map((item) => `${item.group.title}\n${item.text}`).join("\n"),
      threadArchive(chat).summary
    ])) return "";
    return `<article class="memory-card">
      <button class="memory-main" data-open-character-thread="${character.id}" type="button">
        <div class="chat-avatar"><img src="${avatarImg(character)}" alt="" /></div>
        <div>
          <p class="section-label">角色记忆</p>
          <h3>${escapeHtml(character.name)}</h3>
          <p>${compactMemoryPreview(single.userStory || single.keyFacts, "私聊还没有沉淀成专属回忆。")}</p>
        </div>
      </button>
      <div class="memory-stats">
        ${renderMemoryMetric("消息", threadMessageCount(chat))}
        ${renderMemoryMetric("收藏", threadFavoriteCount(chat))}
        ${renderMemoryMetric("压缩", archiveCount)}
        ${renderMemoryMetric("群影响", relatedGroups.length)}
      </div>
      <div class="memory-card-actions">
        <button class="plain-mini" data-open-character-detail="${character.id}" type="button">${icon("settings")}详情</button>
        <button class="plain-mini" data-edit-character="${character.id}" type="button">${icon("edit")}角色卡</button>
      </div>
      ${hasPrivateMemory ? "" : `<p class="memory-hint">以后私聊和相关群聊的关键故事会沉淀在这里。</p>`}
    </article>`;
  }).join("");

  const groupCards = state.groups.map((group) => {
    const memory = groupScopedMemory(group.id);
    const members = groupMembers(group);
    const memberMemoryCount = members.filter((member) => {
      const note = groupScopedMemberMemory(group.id, member.id);
      return memoryHasText(note.relationship) || memoryHasText(note.story) || memoryHasText(note.keyFacts);
    }).length;
    const memberMemoryText = members.map((member) => {
      const note = groupScopedMemberMemory(group.id, member.id);
      return `${member.name}\n${note.relationship || ""}\n${note.story || ""}\n${note.keyFacts || ""}`;
    }).join("\n");
    if (!memoryMatchesQuery([group.title, group.topic, memory.shared, memory.user, memberMemoryText, threadArchive(group).summary])) return "";
    return `<article class="memory-card group-memory-card">
      <button class="memory-main" data-open-group="${group.id}" type="button">
        ${renderAvatarStack(members)}
        <div>
          <p class="section-label">群聊记忆</p>
          <h3>${escapeHtml(group.title || "群聊")}</h3>
          <p>${compactMemoryPreview(memory.shared || memory.user, "这个群还没有形成共同回忆。")}</p>
        </div>
      </button>
      <div class="memory-stats">
        ${renderMemoryMetric("成员", members.length)}
        ${renderMemoryMetric("消息", threadMessageCount(group))}
        ${renderMemoryMetric("成员记忆", memberMemoryCount)}
        ${renderMemoryMetric("收藏", threadFavoriteCount(group))}
      </div>
      <div class="memory-card-actions">
        <button class="plain-mini" data-open-group-detail="${group.id}" type="button">${icon("settings")}群详情</button>
        <button class="plain-mini" data-edit-group="${group.id}" type="button">${icon("edit")}成员</button>
      </div>
    </article>`;
  }).join("");

  const compressedThreads = [
    ...state.chats.map((chat) => ({ type: "single", thread: chat, label: state.characters.find((item) => item.id === chat.characterId)?.name || "角色" })),
    ...state.groups.map((group) => ({ type: "group", thread: group, label: group.title || "群聊" }))
  ].filter((entry) => memoryHasText(threadArchive(entry.thread).summary));
  const starredTotal = [...state.chats, ...state.groups].reduce((sum, thread) => sum + threadFavoriteCount(thread), 0);
  const pinnedTotal = [...state.chats, ...state.groups].reduce((sum, thread) => sum + threadPinnedCount(thread), 0);
  const mediaTotal = [...state.chats, ...state.groups].reduce((sum, thread) => sum + threadMediaCount(thread), 0);

  screen.innerHTML = `<section class="view memories-view">
    ${renderTopbar("回忆", "Memory Center / Shared Stories", `<button class="icon-button" data-view="settings" type="button" aria-label="记忆设置">${icon("settings")}</button>`)}
    <section class="memory-hero">
      <div>
        <p class="section-label">User Core</p>
        <h2>共同故事不是聊天流水账</h2>
        <p>${compactMemoryPreview(advanced.user || state.memory.shared, "关于你的关键记录会在这里作为长期人格上下文。")}</p>
      </div>
      <div class="memory-hero-stats">
        ${renderMemoryMetric("角色", state.characters.length)}
        ${renderMemoryMetric("群聊", state.groups.length)}
        ${renderMemoryMetric("压缩记录", compressedThreads.length)}
        ${renderMemoryMetric("收藏", starredTotal)}
      </div>
    </section>

    <section class="settings-panel memory-control-panel">
      <label class="sheet-search memory-search-line">
        ${icon("search")}
        <input id="memorySearchInput" value="${escapeHtml(memorySearchQuery)}" placeholder="搜索角色、群聊、故事、承诺、关键词" autocomplete="off" />
      </label>
      <label>
        <span>我的核心备忘</span>
        <textarea id="memoryCenterUserNote" rows="4" placeholder="写下她们都应该长期记住的事。比如你的偏好、边界、正在发生的故事、重要承诺。">${escapeHtml(advanced.user || "")}</textarea>
      </label>
      <p>这里写入的是全局长期记忆。单个角色和单个群聊的回忆仍然在各自对话详情里分开管理。</p>
    </section>

    <div class="memory-hub-grid">
      <article class="settings-panel memory-index-card">
        <p class="section-label">Pinned</p>
        <h3>置顶与收藏</h3>
        <p>${pinnedTotal} 条置顶，${starredTotal} 条收藏。v37 会拆成独立收藏中心和转发详情。</p>
      </article>
      <article class="settings-panel memory-index-card">
        <p class="section-label">Media</p>
        <h3>媒体库</h3>
        <p>当前识别到 ${mediaTotal} 条图片链接。后续会加入本地图片、头像、背景和附件库。</p>
      </article>
      <article class="settings-panel memory-index-card">
        <p class="section-label">存档</p>
        <h3>压缩记录</h3>
        <p>${compressedThreads.length ? compressedThreads.map((entry) => escapeHtml(entry.label)).slice(0, 3).join("、") : "还没有对话被压缩成记录。"}</p>
      </article>
    </div>

    <div class="section-head">
      <div><p class="section-label">Private Stories</p><h2>我和每个角色</h2></div>
    </div>
    <div class="memory-list">${privateCards || `<p class="empty-history">没有匹配的角色回忆。</p>`}</div>

    <div class="section-head">
      <div><p class="section-label">Group Stories</p><h2>群聊共同回忆</h2></div>
      <button class="plain-mini" data-action="new-group" type="button">${icon("plus")}新群聊</button>
    </div>
    <div class="memory-list">${groupCards || `<p class="empty-history">还没有群聊。</p>`}</div>
  </section>`;
}

function renderChat() {
  if (!state.characters.length) {
    screen.innerHTML = `<section class="view empty-app-view">
      ${renderTopbar("聊天", "还没有角色", `<button class="icon-button" data-view="home" type="button" aria-label="返回">${icon("back")}</button>`)}
      <section class="empty-start-hero">
        <div>
          <p class="section-label">需要角色卡</p>
          <h2>创建角色后才能开始聊天</h2>
          <p>每个角色会拥有一个对话卡，多个聊天存档会收在对应对话详情里。</p>
        </div>
        <div class="row-actions">
          <button class="solid-mini" data-action="new-character" type="button">${icon("plus")}创建角色</button>
          <button class="plain-mini" data-view="home" type="button">${icon("back")}返回主页</button>
        </div>
      </section>
    </section>`;
    return;
  }
  if (state.currentThreadType === "group") {
    renderGroupChat();
    return;
  }
  const character = activeCharacter();
  const chat = activeChat();
  if (!character || !chat) {
    state.currentView = "home";
    renderHome();
    return;
  }
  markThreadRead(chat);
  const background = threadBackground(chat, character);
  const backView = chatReturnTarget();
  const selectedCount = selectedMessages().length;
  screen.innerHTML = `<section class="view chat-view ${selectionMode ? "selecting" : ""}" style="${backgroundStyle(background)}">
    <header class="chat-header">
      ${selectionMode
        ? `<button class="plain-mini" data-action="cancel-selection" type="button">取消</button>`
        : `<button class="icon-button" data-view="${backView}" type="button" aria-label="返回">${icon("back")}</button>`}
      <div class="chat-title ${selectionMode ? "" : "chat-peer-title"}">
        ${selectionMode
          ? `<div><strong>已选择 ${selectedCount} 条消息</strong><span>点选消息可增减选择</span></div>`
          : `<button class="chat-title-avatar" data-profile-character="${character.id}" type="button" aria-label="查看${escapeHtml(character.name)}资料"><img src="${avatarImg(character)}" alt="" /></button>
            <div><strong>${escapeHtml(character.name)} · ${escapeHtml(chat.title)}</strong><span>${escapeHtml(character.relationship || "角色")} · ${formatDate(chat.updatedAt)}</span></div>`}
      </div>
      <div class="chat-actions ${selectionMode ? "is-hidden" : ""}">
        <button class="icon-button" data-action="open-chat-search" type="button" aria-label="搜索聊天">${icon("search")}</button>
        <button class="icon-button" data-action="thread-settings" type="button" aria-label="对话设置">${icon("settings")}</button>
        <button class="icon-button" data-action="edit-active-character" type="button" aria-label="编辑角色">${icon("card")}</button>
      </div>
    </header>
    ${renderPinnedStrip()}
    <section id="messages" class="messages" aria-live="polite">${renderMessageTimeline(chat.messages, character)}</section>
    ${selectionMode ? "" : renderQuotePreview()}
    ${selectionMode ? renderSelectionToolbar() : `<form id="composer" class="composer" autocomplete="off">
      <button class="icon-button" data-action="toggle-chat-tools" type="button" aria-label="聊天工具">${icon("tools")}</button>
      <textarea id="messageInput" rows="1" placeholder="发一条消息..." aria-label="聊天输入">${escapeHtml(character.draft || "")}</textarea>
      <button id="sendButton" class="send-button" type="submit" aria-label="发送" ${sending ? "disabled" : ""}>${icon("send")}</button>
    </form>`}
    ${selectionMode ? "" : renderChatToolDrawer("single")}
    ${renderMessageActionMenu()}
    ${renderForwardSheet()}
    ${renderForwardedDetailSheet()}
    ${renderProfileSheet()}
    ${renderFavoritesSheet()}
    ${renderChatSearchSheet()}
    ${renderMemorySheet()}
    ${renderActionPanel()}
  </section>`;
  scrollMessagesAfterRender();
  const input = $("#messageInput");
  if (input) {
    autosizeTextarea(input);
    input.addEventListener("input", () => {
      character.draft = input.value;
      autosizeTextarea(input);
      saveState();
    });
  }
}

function renderGroupChat() {
  const group = activeGroup();
  if (!group) {
    screen.innerHTML = `<section class="view empty-app-view">
      ${renderTopbar("群聊", "还没有群聊", `<button class="icon-button" data-view="chats" type="button" aria-label="返回">${icon("back")}</button>`)}
      <section class="empty-start-hero">
        <div>
          <p class="section-label">群聊联动</p>
          <h2>至少两个角色才能创建群聊</h2>
          <p>群聊的共同回忆会按群单独保存，不会变成固定测试角色的回忆库。</p>
        </div>
        <div class="row-actions">
          <button class="solid-mini" data-action="new-character" type="button">${icon("plus")}创建角色</button>
          <button class="plain-mini" data-action="new-group" type="button">${icon("messages")}创建群聊</button>
        </div>
      </section>
    </section>`;
    return;
  }
  const members = groupMembers(group);
  markThreadRead(group);
  const background = threadBackground(group, members[0] || activeCharacter());
  const backView = chatReturnTarget();
  const selectedCount = selectedMessages().length;
  screen.innerHTML = `<section class="view chat-view group-chat-view ${selectionMode ? "selecting" : ""}" style="${backgroundStyle(background)}">
    <header class="chat-header group-header">
      ${selectionMode
        ? `<button class="plain-mini" data-action="cancel-selection" type="button">取消</button>`
        : `<button class="icon-button" data-view="${backView}" type="button" aria-label="返回">${icon("back")}</button>`}
      <div class="chat-title">
        <strong>${selectionMode ? `已选择 ${selectedCount} 条消息` : escapeHtml(group.title || "群聊")}</strong>
        <span>${selectionMode ? "点选消息可增减选择" : `${members.length} 人 · ${formatDate(group.updatedAt)}`}</span>
        ${selectionMode ? "" : `<div class="group-member-strip">${members.slice(0, 5).map((member) => `<button data-profile-character="${member.id}" type="button" aria-label="查看${escapeHtml(member.name)}资料"><img src="${avatarImg(member)}" alt="" /></button>`).join("")}</div>`}
      </div>
      <div class="chat-actions ${selectionMode ? "is-hidden" : ""}">
        <button class="icon-button" data-action="open-chat-search" type="button" aria-label="搜索群聊">${icon("search")}</button>
        <button class="tiny-toggle ${group.autoTalk ? "is-active" : ""}" data-action="toggle-autotalk" type="button">∞ ${group.autoTalk ? "开" : "关"}</button>
        <button class="icon-button" data-action="thread-settings" type="button" aria-label="对话设置">${icon("settings")}</button>
        <button class="icon-button" data-action="edit-active-group" type="button" aria-label="编辑群聊">${icon("edit")}</button>
      </div>
    </header>
    ${renderPinnedStrip()}
    <section id="messages" class="messages" aria-live="polite">${renderMessageTimeline(group.messages, members[0] || activeCharacter(), { showSpeaker: true })}</section>
    ${selectionMode ? "" : renderQuotePreview()}
    ${selectionMode ? renderSelectionToolbar() : `<form id="composer" class="composer" autocomplete="off">
      <button class="icon-button" data-action="toggle-chat-tools" type="button" aria-label="聊天工具">${icon("tools")}</button>
      <textarea id="messageInput" rows="1" placeholder="向群里发一条消息..." aria-label="群聊输入">${escapeHtml(group.draft || "")}</textarea>
      <button id="sendButton" class="send-button" type="submit" aria-label="发送" ${sending ? "disabled" : ""}>${icon("send")}</button>
    </form>`}
    ${selectionMode ? "" : renderChatToolDrawer("group")}
    ${renderMessageActionMenu()}
    ${renderForwardSheet()}
    ${renderForwardedDetailSheet()}
    ${renderProfileSheet()}
    ${renderFavoritesSheet()}
    ${renderChatSearchSheet()}
    ${renderMemorySheet()}
    ${renderActionPanel()}
  </section>`;
  scrollMessagesAfterRender();
  const input = $("#messageInput");
  if (input) {
    autosizeTextarea(input);
    input.addEventListener("input", () => {
      group.draft = input.value;
      autosizeTextarea(input);
      saveState();
    });
  }
}

function renderMessageTimeline(messages, character, options = {}) {
  let lastDate = "";
  return (messages || []).map((message) => {
    const date = formatHistoryDate(message.createdAt);
    const divider = date !== lastDate ? `<div class="date-divider"><span>${escapeHtml(date)}</span></div>` : "";
    lastDate = date;
    return `${divider}${renderMessage(message, character, options)}`;
  }).join("");
}

function cleanOneLine(value, limit = 120) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, limit);
}

function currentThreadTitle(info = activeThreadInfo()) {
  if (info.type === "group") return info.thread?.title || "群聊";
  return `${info.character?.name || "角色"} · ${info.thread?.title || "私聊"}`;
}

function searchableMessages() {
  const info = activeThreadInfo();
  const query = chatSearchQuery.trim().toLowerCase();
  return (info.thread?.messages || [])
    .filter((message) => !message.pending && ["user", "assistant"].includes(message.role))
    .filter((message) => {
      if (!query) return true;
      const speaker = messageHistorySpeaker(message, info);
      const haystack = [
        message.content,
        speaker,
        formatHistoryDate(message.createdAt),
        formatTime(message.createdAt)
      ].join(" ").toLowerCase();
      return haystack.includes(query);
    })
    .sort((a, b) => timeValue(b.createdAt) - timeValue(a.createdAt));
}

function renderChatSearchSheet() {
  if (!chatSearchOpen) return "";
  const info = activeThreadInfo();
  const results = searchableMessages();
  return `<div class="sheet-backdrop search-backdrop" data-action="close-chat-search">
    <section class="forward-sheet search-sheet" role="dialog" aria-label="搜索聊天记录">
      <header>
        <div><p class="section-label">Search</p><h3>搜索当前对话</h3></div>
        <button class="icon-button" data-action="close-chat-search" type="button" aria-label="关闭">${icon("close")}</button>
      </header>
      <label class="sheet-search">
        ${icon("search")}
        <input id="chatSearchInput" value="${escapeHtml(chatSearchQuery)}" placeholder="输入关键词、日期或名字" autocomplete="off" />
      </label>
      <div class="search-meta">
        <span>${escapeHtml(currentThreadTitle(info))}</span>
        <strong>${results.length} 条</strong>
      </div>
      <div class="search-results">
        ${results.length ? results.map((message) => `<button class="search-result" data-jump-message="${message.id}" type="button">
          <span><strong>${escapeHtml(messageHistorySpeaker(message, info))}</strong><time>${formatDate(message.createdAt)}</time></span>
          <p>${escapeHtml(cleanOneLine(message.content, 140))}</p>
        </button>`).join("") : `<p class="empty-history">没有找到匹配的聊天记录。</p>`}
      </div>
    </section>
  </div>`;
}

function memoryPreviewText(value, empty = "暂时还没有记录。") {
  const text = String(value || "").trim();
  return text ? escapeHtml(text.slice(-700)) : `<span class="muted-text">${empty}</span>`;
}

function renderMemorySheet() {
  if (!memoryPanelOpen) return "";
  const info = activeThreadInfo();
  const archive = threadArchive(info.thread);
  const ownMemory = state.memory?.threads?.[info.thread?.id] || "";
  const blocks = [
    { title: "当前对话摘要", body: archive.summary, empty: "还没有压缩摘要。到达上限或手动压缩后会写在这里。" },
    { title: "当前对话记忆", body: ownMemory, empty: "还没有形成当前对话记忆。" }
  ];
  if (info.type === "single" && info.character) {
    const single = singleScopedMemory(info.character.id);
    blocks.push({ title: `我和 ${info.character.name}`, body: single.userStory, empty: "还没有私聊故事记录。" });
    blocks.push({ title: `${info.character.name} 的关键备忘`, body: single.keyFacts, empty: "还没有关键备忘。" });
    const related = groupScopedMemoriesForCharacter(info.character.id)
      .map(({ group, memory, member }) => {
        const text = [memory.shared, memory.user, member.relationship, member.story, member.keyFacts].filter(Boolean).join("\n");
        return { group, text };
      })
      .filter((item) => item.text);
    if (related.length) {
      blocks.push({ title: "来自群聊的影响", body: related.map((item) => `【${item.group.title || "群聊"}】\n${item.text}`).join("\n\n") });
    }
  }
  if (info.type === "group") {
    const groupMemory = groupScopedMemory(info.thread.id);
    blocks.push({ title: "这个群的共同回忆", body: groupMemory.shared, empty: "这个群还没有形成共同回忆。" });
    blocks.push({ title: "这个群里关于我的记录", body: groupMemory.user, empty: "群里还没有单独记录你的相关信息。" });
    for (const member of info.members || []) {
      const note = groupScopedMemberMemory(info.thread.id, member.id);
      blocks.push({
        title: `${member.name} 在这个群`,
        body: [note.relationship, note.story, note.keyFacts].filter(Boolean).join("\n"),
        empty: "还没有她在这个群里的专属记录。"
      });
    }
  }
  return `<div class="sheet-backdrop memory-backdrop" data-action="close-memory-panel">
    <section class="forward-sheet memory-sheet" role="dialog" aria-label="记忆与摘要">
      <header>
        <div><p class="section-label">Memory</p><h3>记忆与摘要</h3></div>
        <button class="icon-button" data-action="close-memory-panel" type="button" aria-label="关闭">${icon("close")}</button>
      </header>
      <div class="memory-quick-actions">
        <button class="plain-mini" data-action="thread-settings" type="button">${icon("settings")}编辑记忆</button>
        <button class="plain-mini" data-action="compact-thread-now" type="button">${icon("sparkles")}压缩当前</button>
      </div>
      <div class="memory-blocks">
        ${blocks.map((block) => `<article class="memory-block">
          <strong>${escapeHtml(block.title)}</strong>
          <p>${memoryPreviewText(block.body, block.empty)}</p>
        </article>`).join("")}
      </div>
    </section>
  </div>`;
}

function actionPresetGroups() {
  return [
    {
      title: "动作",
      items: [
        "（靠近她一点，放低声音）",
        "（轻轻摸摸她的头）",
        "（把刚才的话认真记下来）",
        "（停顿一下，看着她的眼睛）"
      ]
    },
    {
      title: "聊天",
      items: [
        "今天想听你多说一点。",
        "刚才那件事，你真实的想法是什么？",
        "我们换个舒服一点的话题吧。",
        "你可以主动问我一个问题。"
      ]
    },
    {
      title: "群聊",
      items: [
        "大家轮流说说刚才这件事。",
        "谁最想接这句话就先出来。",
        "我想听被提到的人先回应。",
        "这件事可以记进我们的共同回忆里。"
      ]
    }
  ];
}

function renderActionPanel() {
  if (!actionPanelOpen) return "";
  return `<div class="sheet-backdrop action-backdrop" data-action="close-action-panel">
    <section class="forward-sheet action-sheet" role="dialog" aria-label="快捷动作">
      <header>
        <div><p class="section-label">Actions</p><h3>快捷动作</h3></div>
        <button class="icon-button" data-action="close-action-panel" type="button" aria-label="关闭">${icon("close")}</button>
      </header>
      <div class="action-groups">
        ${actionPresetGroups().map((group) => `<section class="action-group">
          <strong>${escapeHtml(group.title)}</strong>
          <div>${group.items.map((item) => `<button data-insert-preset="${escapeHtml(item)}" type="button">${escapeHtml(item)}</button>`).join("")}</div>
        </section>`).join("")}
      </div>
    </section>
  </div>`;
}

function pinnedMessages() {
  return currentThreadMessages()
    .filter((message) => message.pinned && !message.pending && ["user", "assistant"].includes(message.role))
    .sort((a, b) => timeValue(b.pinnedAt || b.createdAt) - timeValue(a.pinnedAt || a.createdAt));
}

function renderPinnedStrip() {
  const pinned = pinnedMessages()[0];
  if (!pinned) return "";
  return `<button class="pinned-strip" data-jump-message="${pinned.id}" type="button">
    ${icon("pin")}
    <span><strong>置顶</strong>${escapeHtml(forwardedSpeaker(pinned))}：${escapeHtml(cleanOneLine(pinned.content, 96))}</span>
  </button>`;
}

function togglePinMessage(messageId = actionMenuMessageId) {
  const message = messageById(messageId);
  if (!message) return;
  message.pinned = !message.pinned;
  message.pinnedAt = message.pinned ? nowIso() : "";
  actionMenuMessageId = "";
  saveState();
  render();
  toast(message.pinned ? "已置顶这条消息。" : "已取消置顶。");
}

function setCurrentDraft(value) {
  if (state.currentThreadType === "group") activeGroup().draft = value;
  else activeCharacter().draft = value;
  saveState();
}

function insertPresetText(text) {
  const input = $("#messageInput");
  const current = input ? input.value : (state.currentThreadType === "group" ? activeGroup().draft : activeCharacter().draft) || "";
  const next = current.trim() ? `${current.trimEnd()}\n${text}` : text;
  setCurrentDraft(next);
  actionPanelOpen = false;
  chatToolsOpen = false;
  render();
  const nextInput = $("#messageInput");
  if (nextInput) {
    nextInput.focus();
    nextInput.selectionStart = nextInput.selectionEnd = nextInput.value.length;
    autosizeTextarea(nextInput);
  }
}

function closeAllChatSheets() {
  favoritesOpen = false;
  chatSearchOpen = false;
  memoryPanelOpen = false;
  actionPanelOpen = false;
  forwardedPreviewMessageId = "";
}

function findRenderedMessageElement(messageId) {
  return $$("[data-message-id]").find((element) => element.dataset.messageId === messageId);
}

function jumpToMessage(messageId) {
  if (!messageById(messageId)) return;
  if ($("#threadDialog")?.open) $("#threadDialog").close();
  if ($("#imagePreviewDialog")?.open) $("#imagePreviewDialog").close();
  forwardedPreviewMessageId = "";
  if (state.currentView !== "chat") {
    setChatReturnViewFromCurrent();
    state.currentView = "chat";
  }
  highlightedMessageId = messageId;
  closeAllChatSheets();
  chatToolsOpen = false;
  render();
}

function scrollMessagesAfterRender() {
  const messages = $("#messages");
  if (!messages) return;
  if (highlightedMessageId) {
    const target = findRenderedMessageElement(highlightedMessageId);
    if (target) {
      target.scrollIntoView({ block: "center" });
      window.setTimeout(() => {
        if (highlightedMessageId === target.dataset.messageId) {
          highlightedMessageId = "";
          target.classList.remove("is-highlighted");
        }
      }, 1800);
      return;
    }
  }
  messages.scrollTop = messages.scrollHeight;
}

function renderChatToolDrawer(type = "single") {
  if (!chatToolsOpen) return "";
  const info = activeThreadInfo();
  const pinnedCount = pinnedMessages().length;
  const archiveCount = info.type === "single" && info.character ? chatsForCharacter(info.character.id).length : 1;
  return `<section class="chat-tool-drawer rich-tool-drawer" aria-label="聊天工具">
    <button data-action="quick-prompt" type="button">${icon("sparkles")}<span>灵感</span></button>
    <button data-action="open-chat-search" type="button">${icon("search")}<span>搜索</span></button>
    <button data-action="open-favorites" type="button">${icon("bookmark")}<span>收藏</span></button>
    <button data-action="open-action-panel" type="button">${icon("smile")}<span>动作</span></button>
    <button data-action="open-memory-panel" type="button">${icon("memory")}<span>记忆</span></button>
    <button data-action="open-recent-threads" type="button">${icon("clock")}<span>最近</span></button>
    <button data-action="upload-background" type="button">${icon("image")}<span>背景</span></button>
    ${type === "single" ? `<button data-action="thread-settings" type="button">${icon("messages")}<span>存档 ${archiveCount}</span></button>` : `<button data-action="toggle-autotalk" type="button">${icon("play")}<span>${activeGroup().autoTalk ? "停聊" : "自聊"}</span></button>`}
    <button data-action="${type === "group" ? "edit-active-group" : "edit-active-character"}" type="button">${icon(type === "group" ? "edit" : "card")}<span>${type === "group" ? "群资料" : "资料"}</span></button>
    <button data-action="thread-settings" type="button">${icon("settings")}<span>设置${pinnedCount ? ` · ${pinnedCount}` : ""}</span></button>
  </section>`;
}

function renderQuotePreview() {
  const message = messageById(quotedMessageId);
  if (!message) {
    quotedMessageId = "";
    return "";
  }
  return `<div class="quote-preview">
    <div><strong>回复 ${escapeHtml(forwardedSpeaker(message))}</strong><span>${escapeHtml(message.content || "").slice(0, 96)}</span></div>
    <button class="icon-button" data-action="clear-quote" type="button" aria-label="取消引用">${icon("close")}</button>
  </div>`;
}

function starredMessages() {
  return currentThreadMessages()
    .filter((message) => message.starred && !message.pending && ["user", "assistant"].includes(message.role))
    .sort((a, b) => timeValue(b.createdAt) - timeValue(a.createdAt));
}

function renderFavoritesSheet() {
  if (!favoritesOpen) return "";
  const messages = starredMessages();
  return `<div class="sheet-backdrop" data-action="close-favorites">
    <section class="forward-sheet favorites-sheet" role="dialog" aria-label="收藏消息">
      <header>
        <div><p class="section-label">Favorites</p><h3>收藏消息</h3></div>
        <button class="icon-button" data-action="close-favorites" type="button" aria-label="关闭">${icon("close")}</button>
      </header>
      <div class="favorite-list">
        ${messages.length ? messages.map((message) => `<article class="favorite-item">
          <div><strong>${escapeHtml(forwardedSpeaker(message))}</strong><time>${formatDate(message.createdAt)}</time></div>
          ${message.replyTo ? `<p class="favorite-quote">回复 ${escapeHtml(message.replyTo.speaker || "引用")}：${escapeHtml(message.replyTo.content || "").slice(0, 70)}</p>` : ""}
          <p>${escapeHtml(message.content || "")}</p>
          <button class="plain-mini" data-toggle-star-message="${message.id}" type="button">${icon("bookmark")}取消收藏</button>
        </article>`).join("") : `<p class="empty-history">当前对话还没有收藏消息。</p>`}
      </div>
    </section>
  </div>`;
}

function renderMessage(message, character, options = {}) {
  if (message.role === "system" && message.privateInviteChatId) {
    const inviteCharacter = state.characters.find((item) => item.id === message.privateInviteCharacterId);
    return `<article class="invite-card" data-open-private-invite="${message.privateInviteChatId}" data-character-id="${message.privateInviteCharacterId}" role="button" tabindex="0">
      <span class="chat-avatar"><img src="${avatarImg(inviteCharacter || character)}" alt="" /></span>
      <div><strong>${escapeHtml(inviteCharacter?.name || "角色")} 想单独聊聊</strong><p>点这里进入私聊</p></div>
      ${icon("messages")}
    </article>`;
  }
  const isUser = message.role === "user";
  const speaker = message.characterId ? state.characters.find((item) => item.id === message.characterId) || character : character;
  const avatar = isUser ? "" : `<button class="chat-avatar profile-avatar" data-profile-character="${speaker.id}" type="button" aria-label="查看${escapeHtml(speaker.name)}资料"><img src="${avatarImg(speaker)}" alt="" /></button>`;
  const speakerName = options.showSpeaker && !isUser ? `<strong class="speaker-name">${escapeHtml(message.speakerName || speaker.name)}</strong>` : "";
  const selected = selectedMessageIds.includes(message.id);
  const selectable = !message.pending && ["user", "assistant"].includes(message.role);
  const attachment = message.attachment?.type === "image" && message.attachment.dataUrl
    ? `<button class="bubble-attachment-button" data-open-message-image="${message.id}" type="button" aria-label="预览图片"><img class="bubble-attachment" src="${message.attachment.dataUrl}" alt="聊天截图" /></button>`
    : "";
  const forwarded = forwardedMessagePayload(message);
  const forwardedCard = renderForwardedCard(message, forwarded);
  const displayText = forwardedDisplayText(message, forwarded);
  const voiceButton = !isUser && !message.pending && mediaSettings().voiceReplyEnabled && cleanSpeechText(voiceTextFromMessage(message))
    ? `<button class="voice-chip ${speakingMessageId === message.id ? "is-speaking" : ""}" data-speak-message="${message.id}" type="button">${icon("voice")}${speakingMessageId === message.id ? "停止" : "语音"}</button>`
    : "";
  const quote = message.replyTo
    ? `<div class="quote-block"><strong>${escapeHtml(message.replyTo.speaker || "引用")}</strong><span>${escapeHtml(message.replyTo.content || "").slice(0, 120)}</span></div>`
    : "";
  const star = message.starred ? `<span class="message-star">${icon("bookmark")}</span>` : "";
  return `<article class="message-row ${isUser ? "user" : "assistant"} ${message.pending ? "typing" : ""} ${selected ? "is-selected" : ""} ${highlightedMessageId === message.id ? "is-highlighted" : ""}" data-message-id="${message.id}" ${selectable ? `data-selectable-message="${message.id}"` : ""}>
    ${selectionMode && selectable ? `<button class="select-dot ${selected ? "is-selected" : ""}" data-toggle-message="${message.id}" type="button" aria-label="${selected ? "取消选择" : "选择消息"}">${selected ? icon("check") : ""}</button>` : ""}
    ${avatar}
    <div class="message-stack">${speakerName}<div class="bubble" data-message-bubble="${message.id}">${star}${quote}${attachment}${forwardedCard}${displayText ? `<p>${escapeHtml(displayText)}</p>` : ""}<div class="bubble-meta">${voiceButton}<time>${formatTime(message.createdAt)}</time></div></div></div>
  </article>`;
}

function currentThreadMessages() {
  return activeThreadInfo().thread?.messages || [];
}

function selectedMessages() {
  const selected = new Set(selectedMessageIds);
  return currentThreadMessages()
    .filter((message) => selected.has(message.id) && !message.pending && ["user", "assistant"].includes(message.role))
    .sort((a, b) => timeValue(a.createdAt) - timeValue(b.createdAt));
}

function messageById(messageId) {
  return currentThreadMessages().find((message) => message.id === messageId);
}

function enterSelection(messageId = "") {
  selectionMode = true;
  actionMenuMessageId = "";
  if (messageId && !selectedMessageIds.includes(messageId)) selectedMessageIds = [messageId];
  render();
}

function exitSelection() {
  selectionMode = false;
  selectedMessageIds = [];
  actionMenuMessageId = "";
  forwardMode = "";
  capturedShareImage = null;
  forwardedPreviewMessageId = "";
  render();
}

function toggleMessageSelection(messageId) {
  if (!selectionMode) enterSelection(messageId);
  else if (selectedMessageIds.includes(messageId)) selectedMessageIds = selectedMessageIds.filter((id) => id !== messageId);
  else selectedMessageIds = [...selectedMessageIds, messageId];
  if (!selectedMessageIds.length) selectionMode = false;
  render();
}

function openMessageActionMenu(messageId) {
  if (selectionMode) {
    toggleMessageSelection(messageId);
    return;
  }
  actionMenuMessageId = messageId;
  render();
}

function closeMessageActionMenu() {
  actionMenuMessageId = "";
  render();
}

function ensureSelectedForAction() {
  if (!selectedMessageIds.length && actionMenuMessageId) selectedMessageIds = [actionMenuMessageId];
  return selectedMessages();
}

function renderMessageActionMenu() {
  if (!actionMenuMessageId) return "";
  const message = messageById(actionMenuMessageId);
  if (!message) return "";
  const chat = state.settings.chat || defaultChatSettings();
  return `<div class="message-menu-backdrop" data-action="close-message-menu">
    <div class="message-menu" role="menu">
      <button data-action="copy-message" type="button">${icon("bookmark")}复制</button>
      ${chat.quoteReplies ? `<button data-action="quote-message" type="button">${icon("forward")}引用回复</button>` : ""}
      <button data-action="speak-menu-message" type="button">${icon("voice")}${speakingMessageId === message.id ? "停止朗读" : "朗读"}</button>
      <button data-action="toggle-star-message" type="button">${icon("bookmark")}${message.starred ? "取消收藏" : "收藏"}</button>
      <button data-action="toggle-pin-message" type="button">${icon("pin")}${message.pinned ? "取消置顶" : "置顶"}</button>
      ${forwardedMessagePayload(message) ? `<button data-action="open-forwarded-detail" type="button">${icon("forward")}查看转发</button>` : ""}
      ${chat.multiSelect ? `<button data-action="select-from-menu" type="button">${icon("check")}多选</button>` : ""}
      ${chat.captureScreenshots ? `<button data-action="capture-from-menu" type="button">${icon("image")}截图</button>` : ""}
      ${chat.forwardAsCards ? `<button data-action="forward-one-by-one" type="button">${icon("forward")}逐条转发</button>
      <button data-action="forward-merged" type="button">${icon("bookmark")}合并转发</button>` : ""}
      <button data-action="delete-selected-messages" type="button">${icon("trash")}删除</button>
      <button data-action="close-message-menu" type="button">${icon("close")}取消</button>
    </div>
  </div>`;
}

function renderSelectionToolbar() {
  const count = selectedMessages().length;
  return `<div class="selection-toolbar">
    <button data-action="forward-one-by-one" type="button" ${count ? "" : "disabled"}>${icon("forward")}逐条</button>
    <button data-action="forward-merged" type="button" ${count ? "" : "disabled"}>${icon("bookmark")}合并</button>
    <button data-action="star-selected-messages" type="button" ${count ? "" : "disabled"}>${icon("bookmark")}收藏</button>
    <button data-action="capture-selected" type="button" ${count ? "" : "disabled"}>${icon("image")}截图</button>
    <button data-action="delete-selected-messages" type="button" ${count ? "" : "disabled"}>${icon("trash")}删除</button>
    <button data-action="more-selection" type="button">${icon("more")}更多</button>
  </div>`;
}

function renderForwardSheet() {
  if (!forwardMode) return "";
  const targets = forwardTargets();
  const title = forwardMode === "capture" ? "发送截图给" : "转发给";
  return `<div class="sheet-backdrop" data-action="close-forward-sheet">
    <section class="forward-sheet" role="dialog" aria-label="${title}">
      <header>
        <div><p class="section-label">${forwardMode === "merge" ? "Merge Forward" : forwardMode === "capture" ? "Image Forward" : "Forward"}</p><h3>${title}</h3></div>
        <button class="icon-button" data-action="close-forward-sheet" type="button" aria-label="关闭">${icon("close")}</button>
      </header>
      <div class="forward-targets">
        ${targets.map((target) => `<button class="forward-target" data-forward-target="${target.type}:${target.id}" type="button">
          <img src="${target.avatar}" alt="" />
          <span><strong>${escapeHtml(target.title)}</strong><small>${escapeHtml(target.meta)}</small></span>
        </button>`).join("")}
      </div>
    </section>
  </div>`;
}

function renderForwardedDetailSheet() {
  if (!forwardedPreviewMessageId) return "";
  const message = messageById(forwardedPreviewMessageId);
  const payload = forwardedMessagePayload(message);
  if (!message || !payload) return "";
  const image = message.attachment?.type === "image" && message.attachment.dataUrl ? message.attachment.dataUrl : "";
  return `<div class="sheet-backdrop" data-action="close-forwarded-detail">
    <section class="forward-sheet forwarded-detail-sheet" role="dialog" aria-label="转发详情">
      <header>
        <div><p class="section-label">Forward Detail</p><h3>${escapeHtml(payload.type === "capture" ? "聊天截图" : payload.type === "separate" ? "转发消息" : "合并转发")}</h3></div>
        <button class="icon-button" data-action="close-forwarded-detail" type="button" aria-label="关闭">${icon("close")}</button>
      </header>
      <div class="forwarded-detail-meta">
        <span><strong>${payload.count || payload.items.length}</strong>条消息</span>
        <span><strong>${escapeHtml(payload.sourceTitle || "来源对话")}</strong>来源</span>
        <span><strong>${formatDate(payload.createdAt || message.createdAt)}</strong>时间</span>
      </div>
      ${image ? `<button class="forwarded-image-preview" data-open-message-image="${message.id}" type="button"><img src="${image}" alt="" /><span>查看截图</span></button>` : ""}
      <div class="forwarded-detail-list">
        ${payload.items.map((item, index) => `<article class="forwarded-detail-item">
          <div><strong>${escapeHtml(item.speaker || `消息 ${index + 1}`)}</strong><time>${item.createdAt ? formatDate(item.createdAt) : ""}</time></div>
          ${item.attachment?.type === "image" && item.attachment.dataUrl ? `<img src="${item.attachment.dataUrl}" alt="" />` : ""}
          <p>${escapeHtml(item.content || "[图片/截图]")}</p>
        </article>`).join("")}
      </div>
      <div class="row-actions">
        <button class="plain-mini" data-action="copy-forwarded-detail" type="button">${icon("bookmark")}复制全部</button>
        <button class="plain-mini" data-jump-message="${message.id}" type="button">${icon("search")}定位本条</button>
      </div>
    </section>
  </div>`;
}

function renderProfileSheet() {
  if (!profileCharacterId) return "";
  const character = state.characters.find((item) => item.id === profileCharacterId);
  if (!character) return "";
  const chats = chatsForCharacter(character.id);
  const groups = state.groups.filter((group) => (group.memberIds || []).includes(character.id));
  return `<div class="sheet-backdrop profile-backdrop" data-action="close-profile-sheet">
    <section class="profile-sheet" role="dialog" aria-label="${escapeHtml(character.name)}资料">
      <div class="profile-hero" style="${backgroundStyle(activeBackground(character))}">
        <button class="icon-button" data-action="close-profile-sheet" type="button" aria-label="关闭">${icon("close")}</button>
        <img src="${avatarImg(character)}" alt="" />
      </div>
      <div class="profile-body">
        <p class="section-label">${escapeHtml(character.relationship || "角色")}</p>
        <h3>${escapeHtml(character.name)}</h3>
        <p>${escapeHtml(character.subtitle || "暂无短描述。")}</p>
        <div class="profile-tags">${(character.tags || []).slice(0, 6).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
        <div class="profile-stats">
          <span>${chats.length} 个私聊</span>
          <span>${groups.length} 个群聊</span>
        </div>
        <div class="profile-actions">
          <button class="solid-mini" data-profile-chat="${character.id}" type="button">${icon("messages")}与她私聊</button>
          <button class="plain-mini" data-edit-character="${character.id}" type="button">${icon("edit")}角色卡</button>
        </div>
      </div>
    </section>
  </div>`;
}

function openProfileSheet(characterId) {
  if (!state.characters.some((character) => character.id === characterId)) return;
  profileCharacterId = characterId;
  actionMenuMessageId = "";
  render();
}

function closeProfileSheet() {
  profileCharacterId = "";
  render();
}

function openPrivateChatForProfile(characterId) {
  profileCharacterId = "";
  setChatReturnViewFromCurrent();
  state.activeCharacterId = characterId;
  state.activeChatId = chatsForCharacter(characterId)[0]?.id || createChatForCharacter(characterId, state, true).id;
  state.currentThreadType = "single";
  state.chatMode = "single";
  state.currentView = "chat";
  render();
}

function forwardTargets() {
  const info = activeThreadInfo();
  const singleTargets = state.chats
    .filter((chat) => info.type !== "single" || chat.id !== info.thread.id)
    .map((chat) => {
      const character = state.characters.find((item) => item.id === chat.characterId);
      return {
        type: "single",
        id: chat.id,
        title: `${character?.name || "角色"} · ${chat.title || "私聊"}`,
        meta: "角色私聊",
        avatar: avatarImg(character || activeCharacter())
      };
    });
  const groupTargets = state.groups
    .filter((group) => info.type !== "group" || group.id !== info.thread.id)
    .map((group) => {
      const first = groupMembers(group)[0] || activeCharacter();
      return {
        type: "group",
        id: group.id,
        title: group.title || "群聊",
        meta: `${(group.memberIds || []).length} 人群聊`,
        avatar: avatarImg(first)
      };
    });
  return [...singleTargets, ...groupTargets];
}

function forwardedSpeaker(message) {
  return message.role === "user" ? userDisplayName() : speakerLabel(message);
}

function formatForwardLine(message) {
  return `${forwardedSpeaker(message)} ${formatDate(message.createdAt)}\n${message.content || ""}`;
}

function forwardItemFromMessage(message) {
  return {
    id: message.id,
    role: message.role,
    speaker: forwardedSpeaker(message),
    content: String(message.content || ""),
    createdAt: message.createdAt || nowIso(),
    characterId: message.characterId || "",
    speakerName: message.speakerName || "",
    attachment: message.attachment?.type === "image" && message.attachment.dataUrl
      ? { type: "image", dataUrl: message.attachment.dataUrl }
      : null
  };
}

function forwardPayloadFromMessages(messages, mode, sourceInfo = activeThreadInfo()) {
  const items = messages.map(forwardItemFromMessage);
  return {
    type: mode,
    sourceThreadId: sourceInfo.thread?.id || "",
    sourceTitle: currentThreadTitle(sourceInfo),
    createdAt: nowIso(),
    count: items.length,
    items
  };
}

function parseForwardBlock(block) {
  const raw = String(block || "");
  const lines = String(block || "").trim().split(/\n/);
  const header = lines.shift() || "转发消息";
  return {
    id: `legacy_${Math.abs([...raw].reduce((sum, ch) => ((sum * 31) + ch.charCodeAt(0)) | 0, 0))}`,
    role: "user",
    speaker: header.replace(/\s+\d{4}[-/年].*$/, "").trim() || header.trim(),
    content: lines.join("\n").trim() || header.trim(),
    createdAt: "",
    characterId: "",
    speakerName: "",
    attachment: null
  };
}

function forwardedMessagePayload(message) {
  if (!message) return null;
  if (message.forwarded?.items?.length) {
    return {
      type: message.forwarded.type || "merge",
      sourceThreadId: message.forwarded.sourceThreadId || message.forwardedFrom || "",
      sourceTitle: message.forwarded.sourceTitle || "来源对话",
      createdAt: message.forwarded.createdAt || message.createdAt || "",
      count: Number(message.forwarded.count || message.forwarded.items.length),
      items: message.forwarded.items.map((item) => ({
        id: item.id || uid("fwd"),
        role: item.role || "user",
        speaker: item.speaker || item.speakerName || "消息",
        content: String(item.content || ""),
        createdAt: item.createdAt || "",
        characterId: item.characterId || "",
        speakerName: item.speakerName || "",
        attachment: item.attachment || null
      }))
    };
  }
  const content = String(message.content || "");
  if (content.startsWith("合并转发 ")) {
    const body = content.replace(/^合并转发\s+\d+\s+条消息\s*/u, "").trim();
    const items = body.split(/\n\s*---\s*\n/u).map(parseForwardBlock).filter((item) => item.content);
    if (items.length) return { type: "merge", sourceThreadId: message.forwardedFrom || "", sourceTitle: "历史转发", createdAt: message.createdAt || "", count: items.length, items };
  }
  if (content.startsWith("转发消息｜")) {
    const item = parseForwardBlock(content.replace("转发消息｜", ""));
    return { type: "separate", sourceThreadId: message.forwardedFrom || "", sourceTitle: "历史转发", createdAt: message.createdAt || "", count: 1, items: [item] };
  }
  if (content.startsWith("聊天截图 ")) {
    return {
      type: "capture",
      sourceThreadId: message.forwardedFrom || "",
      sourceTitle: "截图转发",
      createdAt: message.createdAt || "",
      count: Number((content.match(/聊天截图\s+(\d+)/u) || [])[1] || 1),
      items: [{
        id: message.id,
        role: "user",
        speaker: userDisplayName(),
        content,
        createdAt: message.createdAt || "",
        characterId: "",
        speakerName: "",
        attachment: message.attachment || null
      }]
    };
  }
  return null;
}

function forwardedModelText(message) {
  const payload = forwardedMessagePayload(message);
  if (!payload) return "";
  return [
    `转发详情：${payload.sourceTitle || "来源对话"}，共 ${payload.count || payload.items.length} 条`,
    ...payload.items.map((item, index) => `${index + 1}. ${item.speaker}${item.createdAt ? ` ${formatDate(item.createdAt)}` : ""}\n${item.content || "[图片/截图]"}`)
  ].join("\n");
}

function forwardedDisplayText(message, payload) {
  const content = String(message.content || "").trim();
  if (!payload) return content;
  if (message.forwarded) return "";
  if (/^(合并转发|转发消息｜|聊天截图)/u.test(content)) return "";
  return content;
}

function renderForwardedCard(message, payload = forwardedMessagePayload(message)) {
  if (!payload) return "";
  const snippets = payload.items.slice(0, 3).map((item) => cleanOneLine(item.content || item.attachment?.type || "图片", 54));
  const title = payload.type === "capture" ? "聊天截图" : payload.type === "separate" ? "转发消息" : "合并转发";
  return `<button class="forwarded-card" data-open-forwarded-detail="${message.id}" type="button">
    <span class="forwarded-card-icon">${icon(payload.type === "capture" ? "image" : "forward")}</span>
    <span class="forwarded-card-main">
      <strong>${escapeHtml(title)} · ${payload.count || payload.items.length} 条</strong>
      <em>${escapeHtml(payload.sourceTitle || "来源对话")}</em>
      ${snippets.length ? `<small>${snippets.map(escapeHtml).join(" / ")}</small>` : ""}
    </span>
  </button>`;
}

function selectedMessagesOrMenu() {
  const messages = ensureSelectedForAction();
  return messages.length ? messages : [];
}

function quoteSnapshot(message) {
  if (!message) return null;
  return {
    id: message.id,
    speaker: forwardedSpeaker(message),
    content: String(message.content || "").slice(0, 280),
    createdAt: message.createdAt
  };
}

function activeQuoteSnapshot() {
  return quoteSnapshot(messageById(quotedMessageId));
}

function quoteMessage(messageId = actionMenuMessageId) {
  const message = messageById(messageId);
  if (!message) return;
  quotedMessageId = message.id;
  actionMenuMessageId = "";
  chatToolsOpen = false;
  render();
  $("#messageInput")?.focus();
}

function toggleStarMessage(messageId = actionMenuMessageId) {
  const message = messageById(messageId);
  if (!message) return;
  message.starred = !message.starred;
  actionMenuMessageId = "";
  saveState();
  render();
  toast(message.starred ? "已收藏这条消息。" : "已取消收藏。");
}

function starSelectedMessages() {
  const messages = selectedMessagesOrMenu();
  if (!messages.length) return;
  for (const message of messages) message.starred = true;
  saveState();
  exitSelection();
  toast(`已收藏 ${messages.length} 条消息。`);
}

async function copyMessageText(messageId = actionMenuMessageId) {
  const message = messageById(messageId);
  if (!message) return;
  const text = `${forwardedSpeaker(message)} ${formatDate(message.createdAt)}\n${message.content || ""}`;
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(text);
    toast("已复制消息文本。");
  } catch {
    toast("复制失败，浏览器没有开放剪贴板权限。");
  }
  actionMenuMessageId = "";
  render();
}

function openForwardSheet(mode) {
  const messages = selectedMessagesOrMenu();
  if (!messages.length) {
    toast("先选择要转发的消息。");
    return;
  }
  forwardMode = mode;
  actionMenuMessageId = "";
  if (mode === "capture") {
    createCaptureImage(messages).then((image) => {
      capturedShareImage = image;
      render();
    });
  } else {
    render();
  }
}

function closeForwardSheet() {
  forwardMode = "";
  capturedShareImage = null;
  render();
}

function openForwardedDetail(messageId) {
  if (!forwardedMessagePayload(messageById(messageId))) return;
  forwardedPreviewMessageId = messageId;
  actionMenuMessageId = "";
  render();
}

function closeForwardedDetail() {
  forwardedPreviewMessageId = "";
  render();
}

async function copyForwardedDetail(messageId = forwardedPreviewMessageId) {
  const payload = forwardedMessagePayload(messageById(messageId));
  if (!payload) return;
  const text = [
    `${payload.type === "capture" ? "聊天截图" : payload.type === "separate" ? "转发消息" : "合并转发"} · ${payload.count || payload.items.length} 条`,
    `来源：${payload.sourceTitle || "来源对话"}`,
    "",
    ...payload.items.map((item, index) => `${index + 1}. ${item.speaker}${item.createdAt ? ` ${formatDate(item.createdAt)}` : ""}\n${item.content || "[图片/截图]"}`)
  ].join("\n");
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(text);
    toast("已复制转发详情。");
  } catch {
    toast("复制失败，浏览器没有开放剪贴板权限。");
  }
}

function targetThreadFromKey(key) {
  const [type, id] = String(key || "").split(":");
  if (type === "single") {
    const chat = state.chats.find((item) => item.id === id);
    const character = state.characters.find((item) => item.id === chat?.characterId);
    return chat ? { type, thread: chat, character } : null;
  }
  if (type === "group") {
    const group = state.groups.find((item) => item.id === id);
    return group ? { type, thread: group, character: null } : null;
  }
  return null;
}

async function appendForwardedMessages(targetKey) {
  const target = targetThreadFromKey(targetKey);
  const messages = selectedMessagesOrMenu();
  if (!target || !messages.length) return;
  const time = nowIso();
  const sourceInfo = activeThreadInfo();
  if (forwardMode === "separate") {
    for (const message of messages) {
      const payload = forwardPayloadFromMessages([message], "separate", sourceInfo);
      target.thread.messages.push({
        id: uid("msg"),
        role: "user",
        content: `转发消息 · ${payload.items[0]?.speaker || "消息"}`,
        createdAt: time,
        forwardedFrom: sourceInfo.thread.id,
        forwarded: payload
      });
    }
  } else if (forwardMode === "merge") {
    const payload = forwardPayloadFromMessages(messages, "merge", sourceInfo);
    target.thread.messages.push({
      id: uid("msg"),
      role: "user",
      content: `合并转发 ${messages.length} 条消息`,
      createdAt: time,
      forwardedFrom: sourceInfo.thread.id,
      forwarded: payload
    });
  } else if (forwardMode === "capture") {
    const payload = forwardPayloadFromMessages(messages, "capture", sourceInfo);
    target.thread.messages.push({
      id: uid("msg"),
      role: "user",
      content: `聊天截图 ${messages.length} 条`,
      createdAt: time,
      forwardedFrom: sourceInfo.thread.id,
      forwarded: payload,
      attachment: capturedShareImage ? { type: "image", dataUrl: capturedShareImage } : null
    });
  }
  target.thread.updatedAt = time;
  resetThreadArchiveAfterHistoryDelete(target.thread);
  saveState();
  navigateToForwardTarget(target);
  exitSelection();
  if (state.settings.chat?.forwardedTriggersReply === false) {
    toast("已发送转发。");
  } else {
    toast("已发送，正在等待回应。");
    await triggerForwardReply(target);
  }
  if (state.currentView === "chat") render();
}

function navigateToForwardTarget(target) {
  setChatReturnViewFromCurrent();
  if (target.type === "single") {
    state.activeCharacterId = target.thread.characterId;
    state.activeChatId = target.thread.id;
    state.currentThreadType = "single";
    state.chatMode = "single";
  } else {
    state.activeGroupId = target.thread.id;
    state.currentThreadType = "group";
    state.chatMode = "group";
  }
  state.currentView = "chat";
}

async function triggerForwardReply(target) {
  if (!target?.thread) return;
  if (target.type === "single") {
    await replyToForwardedSingle(target.thread, target.character);
    return;
  }
  await replyToForwardedGroup(target.thread);
}

async function replyToForwardedSingle(chat, character) {
  const targetCharacter = character || state.characters.find((item) => item.id === chat.characterId);
  if (!targetCharacter) return;
  const pending = { id: uid("msg"), role: "assistant", content: "正在看转发内容", createdAt: nowIso(), pending: true };
  chat.messages.push(pending);
  chat.updatedAt = nowIso();
  saveState();
  try {
    pending.content = state.settings.apiKey
      ? await requestModelReply(targetCharacter, chat, {
          context: { type: "single", threadId: chat.id },
          messages: collectContextMessages(chat)
        })
      : await createLocalForwardReply(targetCharacter, chat);
    applyAssistantMessageParts(chat, pending, sanitizeSpeakerText(pending.content, targetCharacter, [...state.characters, userSpeakerForSanitize()]));
  } catch (error) {
    pending.content = `这次回应转发失败：${error.message}`;
  } finally {
    pending.pending = false;
    pending.createdAt = nowIso();
    chat.updatedAt = nowIso();
    compactThreadIfNeeded(chat, "single", targetCharacter);
    rememberThread("single", chat, `${targetCharacter.name} 回应转发`);
    maybeScheduleFollowUpFromText(targetCharacter, chat, "single", `${pending.content}\n${chat.messages.at(-2)?.content || ""}`, { allowCharacterSource: true });
    void notifyThreadEvent({
      eventType: "forward-reply",
      threadType: "single",
      thread: chat,
      character: targetCharacter,
      message: pending,
      title: targetCharacter.name,
      body: pending.content
    });
    saveState();
  }
}

async function replyToForwardedGroup(group) {
  const members = groupMembers(group);
  const member = pickNextGroupSpeaker(members, group, lastGroupSpeakerId(group));
  if (!member) return;
  const pending = {
    id: uid("msg"),
    role: "assistant",
    characterId: member.id,
    speakerName: member.name,
    content: "正在看转发内容",
    createdAt: nowIso(),
    pending: true
  };
  group.messages.push(pending);
  group.updatedAt = nowIso();
  saveState();
  try {
    pending.content = state.settings.apiKey
      ? await requestModelReply(member, group, {
          instructions: buildGroupInstructions(member, group),
          messages: collectGroupContextMessages(group)
        })
      : await createLocalForwardGroupReply(member, group);
    applyAssistantMessageParts(group, pending, sanitizeSpeakerText(pending.content, member, [...members, userSpeakerForSanitize()]));
    maybeCreatePrivateInvite(member, group, pending.content);
  } catch (error) {
    pending.content = `${member.name} 回应转发失败：${error.message}`;
  } finally {
    pending.pending = false;
    pending.createdAt = nowIso();
    group.updatedAt = nowIso();
    compactThreadIfNeeded(group, "group");
    rememberThread("group", group, group.title || "群聊");
    maybeScheduleFollowUpFromText(member, group, "group", pending.content, { allowCharacterSource: true });
    void notifyThreadEvent({
      eventType: "forward-reply",
      threadType: "group",
      thread: group,
      characterId: member.id,
      message: pending,
      title: group.title || "群聊",
      body: `${member.name}：${pending.content}`
    });
    saveState();
  }
}

function deleteSelectedMessages() {
  const messages = selectedMessagesOrMenu();
  if (!messages.length) return;
  if (!confirm(`删除已选择的 ${messages.length} 条消息？`)) return;
  const ids = new Set(messages.map((message) => message.id));
  const info = activeThreadInfo();
  info.thread.messages = (info.thread.messages || []).filter((message) => !ids.has(message.id));
  info.thread.updatedAt = nowIso();
  resetThreadArchiveAfterHistoryDelete(info.thread);
  saveState();
  exitSelection();
  toast("已删除选中的聊天记录。");
}

async function createCaptureImage(messages) {
  const width = 860;
  const padding = 44;
  const lineHeight = 30;
  const blocks = messages.map((message) => {
    const text = `${forwardedSpeaker(message)}  ${formatDate(message.createdAt)}\n${message.content || ""}`;
    const lines = wrapCanvasText(text, 28);
    return { message, lines, height: 52 + lines.length * lineHeight };
  });
  const height = Math.min(2800, padding * 2 + 72 + blocks.reduce((sum, block) => sum + block.height + 18, 0));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#11131d";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#fff7ef";
  ctx.font = "700 34px sans-serif";
  ctx.fillText("聊天截图", padding, padding + 8);
  ctx.font = "400 22px sans-serif";
  ctx.fillStyle = "rgba(255,247,239,.62)";
  ctx.fillText(`${messages.length} 条消息 · ${formatHistoryDate(messages[0]?.createdAt || nowIso())}`, padding, padding + 44);
  let y = padding + 92;
  for (const block of blocks) {
    if (y > height - 40) break;
    ctx.fillStyle = block.message.role === "user" ? "#fff1db" : "#222436";
    roundRect(ctx, padding, y, width - padding * 2, block.height, 14);
    ctx.fill();
    ctx.fillStyle = block.message.role === "user" ? "#271927" : "#fff7ef";
    ctx.font = "600 24px sans-serif";
    ctx.fillText(forwardedSpeaker(block.message), padding + 22, y + 34);
    ctx.font = "400 22px sans-serif";
    ctx.fillStyle = block.message.role === "user" ? "rgba(39,25,39,.86)" : "rgba(255,247,239,.86)";
    let textY = y + 68;
    for (const line of block.lines.slice(1)) {
      ctx.fillText(line, padding + 22, textY);
      textY += lineHeight;
    }
    y += block.height + 18;
  }
  return canvas.toDataURL("image/png");
}

function wrapCanvasText(text, maxChars) {
  const lines = [];
  for (const raw of String(text || "").split("\n")) {
    let line = raw;
    while (line.length > maxChars) {
      lines.push(line.slice(0, maxChars));
      line = line.slice(maxChars);
    }
    lines.push(line);
  }
  return lines;
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function renderCards() {
  screen.innerHTML = `<section class="view">
    ${renderTopbar("角色卡", "Persona / Portrait / Rules", `<button class="icon-button" data-action="new-character" type="button" aria-label="新建角色">${icon("plus")}</button>`)}
    ${state.characters.length ? `<div class="card-list">
      ${state.characters.map((character) => `<article class="card-panel">
        <div class="slot-cover"><img src="${avatarImg(character)}" alt="" /></div>
        <div class="card-copy">
          <div>
            <p class="mini-label">${escapeHtml(character.relationship || "角色")}</p>
            <h3>${escapeHtml(character.name)}</h3>
            <p>${escapeHtml(character.subtitle || "暂无描述")}</p>
          </div>
          <div class="chip-row">${(character.tags || []).slice(0, 3).map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}</div>
          <div class="row-actions">
            <button class="solid-mini" data-select-character="${character.id}" data-view-after="chat" type="button">${icon("play")}聊天</button>
            <button class="plain-mini" data-edit-character="${character.id}" type="button">${icon("edit")}编辑</button>
            <button class="plain-mini" data-delete-character="${character.id}" type="button">${icon("trash")}</button>
          </div>
        </div>
      </article>`).join("")}
    </div>` : `<section class="empty-start-hero">
      <div>
        <p class="section-label">角色卡</p>
        <h2>还没有角色</h2>
        <p>创建角色后，她会出现在消息列表、发现动态、回忆库和群聊成员选择里。</p>
      </div>
      <div class="row-actions">
        <button class="solid-mini" data-action="new-character" type="button">${icon("plus")}创建角色</button>
        <button class="plain-mini" data-action="import" type="button">${icon("upload")}导入存档</button>
      </div>
    </section>`}
  </section>`;
}

function settingsSections(settings, ui, memory) {
  const providerLabel = PROVIDER_PRESETS.find((preset) => preset.model === settings.model && preset.endpoint === settings.endpoint)?.label || settings.model || "未配置";
  const chat = settings.chat || defaultChatSettings();
  const companion = companionConfig();
  const media = mediaSettings();
  const privacy = settings.privacy || defaultPrivacySettings();
  return [
    { id: "api", title: "API 与模型", label: "模型", meta: providerLabel, iconName: "plug" },
    { id: "persona", title: "我的人设", label: "用户", meta: userDisplayName(), iconName: "card" },
    { id: "chat", title: "聊天", label: "消息", meta: `${chat.longPressActions ? "长按菜单" : "基础操作"} · ${chat.treatParenthesesAsAction ? "动作识别" : "纯文本"}`, iconName: "messages" },
    { id: "companion", title: "主动陪伴", label: "事件", meta: `${memory.privateInvites ? "主动私聊开" : "主动私聊关"} · ${companionDailyLimitLabel(companion)} · ${companionUnreadCount()} 未读`, iconName: "sparkles" },
    { id: "memory", title: "记忆联动", label: "记忆", meta: `${memory.groupToPrivate ? "群到私聊开" : "群到私聊关"} · ${memory.privateToGroup ? "私聊到群开" : "私聊到群关"}`, iconName: "memory" },
    { id: "appearance", title: "外观主题", label: "外观", meta: `${THEME_PRESETS[ui.theme]?.label || "主题"} · ${ui.density || "normal"}`, iconName: "image" },
    { id: "media", title: "媒体与语音", label: "媒体", meta: `${media.voiceReplyEnabled ? "语音开" : "语音关"} · ${speechStatusLabel()}`, iconName: "voice" },
    { id: "privacy", title: "本地隐私", label: "隐私", meta: privacy.localOnlyMode ? "本地优先" : "自定义", iconName: "tools" },
    { id: "data", title: "数据备份", label: "备份", meta: `${state.characters.length} 角色 · ${state.groups.length} 群聊`, iconName: "download" },
    { id: "diagnostics", title: "诊断", label: "诊断", meta: state.settings.apiKey ? "可测试连接" : "未填写 API Key", iconName: "settings" }
  ];
}

function renderSettingsHub(settings, ui, memory) {
  const sections = settingsSections(settings, ui, memory);
  const totalMessages = [...state.chats, ...state.groups].reduce((sum, thread) => sum + threadMessageCount(thread), 0);
  return `
    <section class="settings-overview-card">
      <div>
        <p class="section-label">设置中心</p>
        <h2>设置</h2>
        <p>全局设置影响应用本身。聊天背景、聊天记录和存档在对应对话详情里管理。</p>
      </div>
      <div class="settings-overview-metrics">
        ${renderMemoryMetric("消息", totalMessages)}
        ${renderMemoryMetric("角色", state.characters.length)}
        ${renderMemoryMetric("群聊", state.groups.length)}
        ${renderMemoryMetric("模型", settings.model ? "已填" : "未填")}
      </div>
    </section>
    <section class="settings-section-list">
      ${sections.map((item) => `<button class="settings-section-row" data-settings-section="${item.id}" type="button">
        <span class="hub-icon">${icon(item.iconName)}</span>
        <span><strong>${escapeHtml(item.title)}</strong><em>${escapeHtml(item.meta)}</em></span>
        ${icon("back")}
      </button>`).join("")}
    </section>
  `;
}

function onOff(value) {
  return value ? "开" : "关";
}

function renderStatusList(items) {
  return `<div class="settings-status-list">
    ${items.map((item) => `<span><strong>${escapeHtml(item.value)}</strong>${escapeHtml(item.label)}</span>`).join("")}
  </div>`;
}

function renderSettingsItemIndex({ label, title, body }, items) {
  return `<div class="settings-stack">
    <section class="settings-subpage-card">
      <p class="section-label">${escapeHtml(label)}</p>
      <h2>${escapeHtml(title)}</h2>
      <p>${escapeHtml(body)}</p>
    </section>
    <section class="settings-item-list">
      ${items.map((item) => `<button class="settings-item-row" ${item.view ? `data-view="${escapeHtml(item.view)}"` : `data-settings-item="${escapeHtml(item.id)}"`} type="button">
        <span class="hub-icon">${icon(item.iconName)}</span>
        <span><strong>${escapeHtml(item.title)}</strong><em>${escapeHtml(item.meta)}</em></span>
        ${icon("back")}
      </button>`).join("")}
    </section>
  </div>`;
}

function renderApiSettingsPanel(settings) {
  if (!activeSettingsItem) {
    return renderSettingsItemIndex(
      {
        label: "API 与模型",
        title: settings.model || "模型未填写",
        body: "供应商、密钥、生成参数和全局补充提示词分开设置。单个对话的模型补充在对应对话详情里管理。"
      },
      [
        { id: "api-provider", title: "供应商预设", meta: PROVIDER_PRESETS.find((preset) => preset.model === settings.model && preset.endpoint === settings.endpoint)?.label || "自定义", iconName: "plug" },
        { id: "api-credentials", title: "连接信息", meta: `${settings.mode || "chat"} · ${settings.apiKey ? "Key 已填写" : "Key 未填写"}`, iconName: "settings" },
        { id: "api-generation", title: "生成参数", meta: `温度 ${Number(settings.temperature).toFixed(2)} · ${Math.round(Number(settings.contextLimit || 0) / 1000)}k`, iconName: "sparkles" },
        { id: "api-prompt", title: "全局补充提示词", meta: settings.extraInstruction ? `${String(settings.extraInstruction).length} 字` : "未填写", iconName: "edit" }
      ]
    );
  }
  if (activeSettingsItem === "api-provider") {
    return `<div class="settings-stack">
      <section id="apiSettingsPanel" class="settings-panel">
        <div class="panel-head">
          <div><p class="section-label">供应商</p><h3>供应商预设</h3></div>
          <button class="plain-mini" data-action="test-provider" type="button">${icon("plug")}测试</button>
        </div>
        <div class="preset-grid">
          ${PROVIDER_PRESETS.map((preset) => {
            const active = settings.mode === preset.mode && settings.model === preset.model && settings.endpoint === preset.endpoint;
            return `<button class="preset-card ${active ? "is-active" : ""}" data-provider-preset="${preset.id}" type="button">
              <strong>${escapeHtml(preset.label)}</strong>
              <span>${escapeHtml(preset.detail)} · ${escapeHtml(preset.model)}</span>
            </button>`;
          }).join("")}
        </div>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "api-credentials") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">连接信息</p>
        <div class="setting-row">
          <label><span>模式</span><select id="apiMode">
            <option value="chat" ${settings.mode === "chat" ? "selected" : ""}>OpenAI-compatible Chat</option>
            <option value="responses" ${settings.mode === "responses" ? "selected" : ""}>OpenAI Responses</option>
          </select></label>
          <label><span>模型</span><input id="apiModel" value="${escapeHtml(settings.model)}" /></label>
        </div>
        <label><span>Endpoint</span><input id="apiEndpoint" value="${escapeHtml(settings.endpoint)}" /></label>
        <label><span>API Key（只保存在本机浏览器）</span><input id="apiKey" type="password" value="${escapeHtml(settings.apiKey)}" placeholder="sk-..." /></label>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "api-generation") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">生成参数</p>
        <div class="setting-row">
          <label><span>温度 <b id="temperatureValue">${Number(settings.temperature).toFixed(2)}</b></span><input id="temperature" type="range" min="0" max="1.5" step="0.01" value="${settings.temperature}" /></label>
          <label><span>上下文字符上限（最大 1,000,000）</span><input id="contextLimit" type="number" min="4000" max="${MAX_CONTEXT_CHARS}" step="10000" value="${Number(settings.contextLimit || MAX_CONTEXT_CHARS)}" /></label>
        </div>
        <p>这里是全局默认值。每个对话仍可在对话详情里设置自己的上下文和压缩阈值。</p>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "api-prompt") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">全局补充提示词</p>
        <label><span>补充提示词</span><textarea id="extraInstruction" rows="8">${escapeHtml(settings.extraInstruction)}</textarea></label>
        <p>当前为本地直连：浏览器直接请求你填的 Endpoint。若供应商禁止浏览器跨域请求，需要再启用本地代理。</p>
      </section>
    </div>`;
  }
  return `<div class="settings-stack">
    <section id="apiSettingsPanel" class="settings-panel">
      <div class="panel-head">
        <div><p class="section-label">供应商</p><h3>供应商预设</h3></div>
        <button class="plain-mini" data-action="test-provider" type="button">${icon("plug")}测试</button>
      </div>
      <div class="preset-grid">
        ${PROVIDER_PRESETS.map((preset) => {
          const active = settings.mode === preset.mode && settings.model === preset.model && settings.endpoint === preset.endpoint;
          return `<button class="preset-card ${active ? "is-active" : ""}" data-provider-preset="${preset.id}" type="button">
            <strong>${escapeHtml(preset.label)}</strong>
            <span>${escapeHtml(preset.detail)} · ${escapeHtml(preset.model)}</span>
          </button>`;
        }).join("")}
      </div>
      <div class="setting-row">
        <label><span>模式</span><select id="apiMode">
          <option value="chat" ${settings.mode === "chat" ? "selected" : ""}>OpenAI-compatible Chat</option>
          <option value="responses" ${settings.mode === "responses" ? "selected" : ""}>OpenAI Responses</option>
        </select></label>
        <label><span>模型</span><input id="apiModel" value="${escapeHtml(settings.model)}" /></label>
      </div>
      <label><span>Endpoint</span><input id="apiEndpoint" value="${escapeHtml(settings.endpoint)}" /></label>
      <label><span>API Key（只保存在本机浏览器）</span><input id="apiKey" type="password" value="${escapeHtml(settings.apiKey)}" placeholder="sk-..." /></label>
    </section>
    <section class="settings-panel">
      <p class="section-label">生成</p>
      <div class="setting-row">
        <label><span>温度 <b id="temperatureValue">${Number(settings.temperature).toFixed(2)}</b></span><input id="temperature" type="range" min="0" max="1.5" step="0.01" value="${settings.temperature}" /></label>
        <label><span>上下文字符上限（最大 1,000,000）</span><input id="contextLimit" type="number" min="4000" max="${MAX_CONTEXT_CHARS}" step="10000" value="${Number(settings.contextLimit || MAX_CONTEXT_CHARS)}" /></label>
      </div>
      <label><span>全局补充提示词</span><textarea id="extraInstruction" rows="4">${escapeHtml(settings.extraInstruction)}</textarea></label>
      <p>当前为本地直连：浏览器直接请求你填的 Endpoint。若供应商禁止浏览器跨域请求，需要再启用本地代理。</p>
    </section>
  </div>`;
}

function renderPersonaSettingsPanel(profile) {
  if (!activeSettingsItem) {
    return renderSettingsItemIndex(
      {
        label: "我的人设",
        title: profile.displayName || "你",
        body: "这里设置用户本人。角色会把你、角色卡、群成员和旁白动作分开理解。"
      },
      [
        { id: "persona-basic", title: "称呼与身份", meta: profile.pronouns || profile.displayName || "你", iconName: "card" },
        { id: "persona-self", title: "自我介绍", meta: profile.persona ? `${profile.persona.length} 字人设` : "人设未填写", iconName: "edit" },
        { id: "persona-chat-style", title: "聊天风格", meta: profile.conversationStyle ? "已有风格" : "未填写", iconName: "sparkles" },
        { id: "persona-relationship", title: "关系设定", meta: profile.relationship || "长期聊天对象", iconName: "messages" },
        { id: "persona-preferences", title: "偏好与习惯", meta: profile.likes || profile.preferences ? "已有偏好" : "未填写", iconName: "sparkles" },
        { id: "persona-privacy", title: "隐私与边界", meta: profile.boundaries || profile.privacyRules ? "已有规则" : "未填写", iconName: "tools" },
        { id: "persona-goals", title: "目标与跟进", meta: profile.goals || profile.reminderPreferences ? "已有跟进设定" : "未填写", iconName: "clock" },
        { id: "persona-memory", title: "长期记忆入口", meta: "跳转到回忆中心", iconName: "memory" }
      ]
    );
  }
  if (activeSettingsItem === "persona-basic") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">称呼与身份</p>
        <label><span>我的称呼</span><input id="userDisplayName" value="${escapeHtml(profile.displayName)}" maxlength="32" /></label>
        <label><span>称呼偏好</span><input id="userPronouns" value="${escapeHtml(profile.pronouns)}" maxlength="80" placeholder="比如：叫我小张 / 哥 / 老师 / 不要叫昵称" /></label>
        <label><span>我在聊天里的身份</span><textarea id="userRoleInChats" rows="5">${escapeHtml(profile.roleInChats)}</textarea></label>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "persona-self") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">自我介绍</p>
        <label><span>我的身份设定</span><textarea id="userPersona" rows="8">${escapeHtml(profile.persona)}</textarea></label>
        <label><span>自我介绍补充</span><textarea id="userSelfIntro" rows="6">${escapeHtml(profile.selfIntro)}</textarea></label>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "persona-chat-style") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">聊天风格</p>
        <label><span>我希望的聊天方式</span><textarea id="userConversationStyle" rows="6">${escapeHtml(profile.conversationStyle)}</textarea></label>
        <label><span>情绪需求</span><textarea id="userEmotionalNeeds" rows="5">${escapeHtml(profile.emotionalNeeds)}</textarea></label>
        <label><span>日常节奏</span><textarea id="userDailyRhythm" rows="5">${escapeHtml(profile.dailyRhythm)}</textarea></label>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "persona-relationship") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">关系设定</p>
        <label><span>我和她们的关系</span><textarea id="userRelationship" rows="8">${escapeHtml(profile.relationship)}</textarea></label>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "persona-preferences") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">偏好与习惯</p>
        <label><span>总体偏好与聊天习惯</span><textarea id="userPreferences" rows="5">${escapeHtml(profile.preferences)}</textarea></label>
        <label><span>喜欢的话题或互动</span><textarea id="userLikes" rows="5">${escapeHtml(profile.likes)}</textarea></label>
        <label><span>不喜欢的话题或互动</span><textarea id="userDislikes" rows="5">${escapeHtml(profile.dislikes)}</textarea></label>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "persona-privacy") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">隐私与边界</p>
        <label><span>边界与禁区</span><textarea id="userBoundaries" rows="6">${escapeHtml(profile.boundaries)}</textarea></label>
        <label><span>隐私规则</span><textarea id="userPrivacyRules" rows="5">${escapeHtml(profile.privacyRules)}</textarea></label>
        <label><span>秘密与公开规则</span><textarea id="userSecrets" rows="5">${escapeHtml(profile.secrets)}</textarea></label>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "persona-goals") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">目标与跟进</p>
        <label><span>近期目标与未完成事项</span><textarea id="userGoals" rows="6">${escapeHtml(profile.goals)}</textarea></label>
        <label><span>提醒与跟进偏好</span><textarea id="userReminderPreferences" rows="5">${escapeHtml(profile.reminderPreferences)}</textarea></label>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "persona-memory") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">长期记忆</p>
        <p>关于你的长期核心备忘在“回忆”页编辑。角色会在私聊和群聊中区分“你本人”和其他角色。</p>
        <div class="row-actions">
          <button class="solid-mini" data-view="memories" type="button">${icon("memory")}去回忆中心</button>
        </div>
      </section>
    </div>`;
  }
  activeSettingsItem = "";
  return renderPersonaSettingsPanel(profile);
}

function renderChatSettingsPanel(settings) {
  const chat = settings.chat || defaultChatSettings();
  if (activeSettingsItem === "chat-list") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">消息列表</p>
        ${renderStatusList([
          { label: "未读红点", value: onOff(chat.unreadBadges) },
          { label: "草稿", value: onOff(chat.keepDrafts) },
          { label: "头像", value: onOff(chat.showSenderAvatars) }
        ])}
        <div class="toggle-grid">
          <label class="switch-line"><input id="chatUnreadBadges" type="checkbox" ${chat.unreadBadges ? "checked" : ""} /><span>显示未读红点</span></label>
          <label class="switch-line"><input id="chatClearUnreadOnOpen" type="checkbox" ${chat.clearUnreadOnOpen ? "checked" : ""} /><span>进入对话后清红点</span></label>
          <label class="switch-line"><input id="chatKeepDrafts" type="checkbox" ${chat.keepDrafts ? "checked" : ""} /><span>保留输入草稿</span></label>
          <label class="switch-line"><input id="chatShowSenderAvatars" type="checkbox" ${chat.showSenderAvatars ? "checked" : ""} /><span>消息显示头像</span></label>
        </div>
        <label><span>最近对话显示数量</span><input id="chatRecentLimit" type="number" min="10" max="120" step="5" value="${Number(chat.recentLimit || 50)}" /></label>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "chat-input") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">输入与动作</p>
        <div class="toggle-grid">
          <label class="switch-line"><input id="chatTreatParenthesesAsAction" type="checkbox" ${chat.treatParenthesesAsAction ? "checked" : ""} /><span>括号内容作为动作</span></label>
          <label class="switch-line"><input id="chatQuoteReplies" type="checkbox" ${chat.quoteReplies ? "checked" : ""} /><span>允许引用回复</span></label>
          <label class="switch-line"><input id="chatEnterToSend" type="checkbox" ${chat.enterToSend ? "checked" : ""} /><span>回车直接发送</span></label>
          <label class="switch-line"><input id="chatImagePreview" type="checkbox" ${chat.imagePreview ? "checked" : ""} /><span>图片预览</span></label>
        </div>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "chat-output") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">连续消息</p>
        <label><span>AI 消息拆条方式</span><select id="chatAssistantMessageStyle">
          <option value="single" ${chat.assistantMessageStyle === "single" ? "selected" : ""}>关闭拆条，完整一条</option>
          <option value="multi" ${(chat.assistantMessageStyle || "multi") === "multi" ? "selected" : ""}>多段连续，按内容自然拆</option>
          <option value="dialogueAction" ${chat.assistantMessageStyle === "dialogueAction" ? "selected" : ""}>话语、动作、心理拆开</option>
          <option value="actionFirst" ${chat.assistantMessageStyle === "actionFirst" ? "selected" : ""}>动作/心理先行，再说话</option>
        </select></label>
        <label><span>单次最多连续条数</span><input id="chatAssistantMaxSegments" type="number" min="1" max="8" step="1" value="${Number(chat.assistantMaxSegments || 5)}" /></label>
        <p>这个设置影响私聊、群聊、主动消息和本地模拟回复。模型仍会根据上下文决定内容，不强行每次都拆。</p>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "chat-actions") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">长按与转发</p>
        <div class="toggle-grid">
          <label class="switch-line"><input id="chatLongPressActions" type="checkbox" ${chat.longPressActions ? "checked" : ""} /><span>长按打开消息菜单</span></label>
          <label class="switch-line"><input id="chatMultiSelect" type="checkbox" ${chat.multiSelect ? "checked" : ""} /><span>允许多选消息</span></label>
          <label class="switch-line"><input id="chatForwardAsCards" type="checkbox" ${chat.forwardAsCards ? "checked" : ""} /><span>转发显示为卡片</span></label>
          <label class="switch-line"><input id="chatCaptureScreenshots" type="checkbox" ${chat.captureScreenshots ? "checked" : ""} /><span>允许聊天截图</span></label>
          <label class="switch-line"><input id="chatForwardedTriggersReply" type="checkbox" ${chat.forwardedTriggersReply ? "checked" : ""} /><span>转发后自动回应</span></label>
        </div>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "chat-history") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">聊天记录</p>
        <label><span>默认排列</span><select id="chatHistoryDefaultSort">
          <option value="desc" ${chat.historyDefaultSort === "desc" ? "selected" : ""}>新消息在前</option>
          <option value="asc" ${chat.historyDefaultSort === "asc" ? "selected" : ""}>旧消息在前</option>
        </select></label>
        <div class="toggle-grid">
          <label class="switch-line"><input id="chatHistoryGroupByDate" type="checkbox" ${chat.historyGroupByDate ? "checked" : ""} /><span>按日期分组</span></label>
          <label class="switch-line"><input id="chatHistoryConfirmDelete" type="checkbox" ${chat.historyConfirmDelete ? "checked" : ""} /><span>删除记录前确认</span></label>
        </div>
      </section>
    </div>`;
  }
  return `<div class="settings-stack">
    <section class="settings-subpage-card">
      <p class="section-label">聊天设置</p>
      <h2>${chat.longPressActions ? "长按菜单开启" : "基础聊天"}</h2>
      <p>全局聊天规则会影响所有会话。单个角色或群聊的背景、存档、记录和模型上下文在对应对话详情里设置。</p>
    </section>
    <section class="settings-item-list">
      <button class="settings-item-row" data-settings-item="chat-list" type="button">
        <span class="hub-icon">${icon("messages")}</span>
        <span><strong>消息列表</strong><em>${chat.unreadBadges ? "红点开" : "红点关"} · 最近 ${Number(chat.recentLimit || 50)}</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="chat-input" type="button">
        <span class="hub-icon">${icon("edit")}</span>
        <span><strong>输入与动作</strong><em>${chat.treatParenthesesAsAction ? "括号识别动作" : "纯文本"} · ${chat.enterToSend ? "回车发送" : "按钮发送"}</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="chat-actions" type="button">
        <span class="hub-icon">${icon("tools")}</span>
        <span><strong>长按与转发</strong><em>${chat.multiSelect ? "多选开" : "多选关"} · ${chat.forwardedTriggersReply ? "转发回应开" : "只转发"}</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="chat-output" type="button">
        <span class="hub-icon">${icon("sparkles")}</span>
        <span><strong>连续消息</strong><em>${assistantMessageStyleLabel(chat.assistantMessageStyle)} · 最多 ${Number(chat.assistantMaxSegments || 5)} 条</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="chat-history" type="button">
        <span class="hub-icon">${icon("clock")}</span>
        <span><strong>聊天记录</strong><em>${chat.historyGroupByDate ? "按日期" : "列表"} · ${chat.historyDefaultSort === "asc" ? "旧到新" : "新到旧"}</em></span>
        ${icon("back")}
      </button>
    </section>
  </div>`;
}

function renderCompanionSettingsPanel(settings, memory) {
  const companion = companionConfig();
  const notifications = notificationSettings();
  const inboxCount = companionEvents().length;
  const inboxUnread = companionUnreadCount();
  const followUps = followUpCounts();
  const sessionCount = conversationSessions().length;
  if (activeSettingsItem) return renderCompanionSettingsItem(activeSettingsItem, companion, notifications, memory);
  return `<div class="settings-stack">
    <section class="settings-subpage-card">
      <p class="section-label">主动陪伴与通知</p>
      <h2>${notificationPermissionLabel()} · ${notificationRuntimeLabel()}</h2>
      <p>主动消息、群聊联动和系统通知拆开管理。当前是本地 PWA，Android 原生通知会通过后续 Capacitor 壳接入。</p>
    </section>
    <section class="settings-item-list">
      <button class="settings-item-row" data-settings-item="companion-inbox" type="button">
        <span class="hub-icon">${icon("bell")}</span>
        <span><strong>事件收件箱</strong><em>${inboxCount} 条记录 · ${inboxUnread} 未读</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="companion-followups" type="button">
        <span class="hub-icon">${icon("clock")}</span>
        <span><strong>延迟跟进</strong><em>${companion.delayedFollowUps ? "已开启" : "已关闭"} · ${followUps.pending} 个等待</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="companion-events" type="button">
        <span class="hub-icon">${icon("sparkles")}</span>
        <span><strong>主动事件</strong><em>${companion.idleCompanionEnabled ? "低频主动开" : "低频主动关"} · ${companionDailyLimitLabel(companion)}</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="companion-session-time" type="button">
        <span class="hub-icon">${icon("clock")}</span>
        <span><strong>会话时间记忆</strong><em>${companion.trackConversationTime ? "记录开" : "记录关"} · 超过 ${Number(companion.conversationGapMemoryHours || 5)}h 写入 · ${sessionCount} 条</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="companion-group" type="button">
        <span class="hub-icon">${icon("messages")}</span>
        <span><strong>群聊联动</strong><em>${companion.mentionPriority ? "点名优先" : "普通排序"} · 每轮 ${Number(memory.groupReplyCount || 2)} 人</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="notification-permission" type="button">
        <span class="hub-icon">${icon("bell")}</span>
        <span><strong>通知权限</strong><em>${notificationPermissionLabel()} · ${notificationRuntimeLabel()}</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="notification-rules" type="button">
        <span class="hub-icon">${icon("settings")}</span>
        <span><strong>通知规则</strong><em>${notifications.enabled ? "通知开" : "通知关"} · ${notifications.showBodyPreview ? "显示预览" : "隐藏内容"}</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="quiet-hours" type="button">
        <span class="hub-icon">${icon("clock")}</span>
        <span><strong>免打扰时段</strong><em>${companion.quietHoursEnabled ? `${companion.quietStart} - ${companion.quietEnd}` : "未开启"}</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="android-bridge" type="button">
        <span class="hub-icon">${icon("phone")}</span>
        <span><strong>Android 能力</strong><em>${notifications.androidBridge ? "允许原生桥接" : "桥接关闭"} · 当前 ${notificationRuntimeLabel()}</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="notification-test" type="button">
        <span class="hub-icon">${icon("plug")}</span>
        <span><strong>测试通知</strong><em>检查权限、弹窗和点击回到聊天</em></span>
        ${icon("back")}
      </button>
    </section>
  </div>`;
}

function companionEventThreadTitle(event) {
  if (event.threadType === "group") {
    return state.groups.find((group) => group.id === event.groupId || group.id === event.threadId)?.title || "群聊";
  }
  const chat = state.chats.find((item) => item.id === event.chatId || item.id === event.threadId);
  const character = state.characters.find((item) => item.id === event.characterId || item.id === chat?.characterId);
  return character?.name || "角色私聊";
}

function renderCompanionEventItem(event) {
  const character = state.characters.find((item) => item.id === event.characterId);
  const avatar = event.threadType === "group"
    ? renderAvatarStack(groupMembers(state.groups.find((group) => group.id === event.groupId || group.id === event.threadId) || { memberIds: [] }).slice(0, 3))
    : `<span class="chat-avatar"><img src="${avatarImg(character || activeCharacter())}" alt="" /></span>`;
  return `<article class="event-inbox-item ${event.readAt ? "" : "is-unread"}">
    ${avatar}
    <div class="event-inbox-main">
      <div class="event-inbox-head">
        <strong>${escapeHtml(event.title || companionEventThreadTitle(event))}</strong>
        <time>${formatDate(event.createdAt)}</time>
      </div>
      <p><span>${escapeHtml(companionEventLabel(event.eventType))}</span>${escapeHtml(event.body || "有一条主动事件。")}</p>
      <div class="row-actions">
        <button class="plain-mini" data-open-companion-event="${escapeHtml(event.id)}" type="button">${icon("messages")}打开对话</button>
        <button class="plain-mini danger-mini" data-delete-companion-event="${escapeHtml(event.id)}" type="button">${icon("trash")}删除</button>
      </div>
    </div>
  </article>`;
}

function renderCompanionInboxPanel() {
  const events = companionEvents();
  return `<div class="settings-stack">
    <section class="settings-panel">
      <div class="panel-head">
        <div><p class="section-label">事件收件箱</p><h3>主动事件记录</h3></div>
        <button class="plain-mini danger-mini" data-action="clear-companion-events" type="button">${icon("trash")}清空</button>
      </div>
      ${renderStatusList([
        { label: "全部事件", value: String(events.length) },
        { label: "未读事件", value: String(companionUnreadCount()) },
        { label: "保留上限", value: "200" }
      ])}
    </section>
    <section class="event-inbox-list">
      ${events.length ? events.map(renderCompanionEventItem).join("") : `<p class="history-empty-state">还没有主动事件。群聊自聊、私聊邀请、转发回应和私聊分享到群会出现在这里。</p>`}
    </section>
  </div>`;
}

function renderFollowUpItem(followUp) {
  const resolved = resolveFollowUpThread(followUp);
  const avatar = followUp.threadType === "group"
    ? renderAvatarStack(groupMembers(resolved?.thread || { memberIds: [] }).slice(0, 3))
    : `<span class="chat-avatar"><img src="${avatarImg(resolved?.character || activeCharacter())}" alt="" /></span>`;
  const canCancel = !followUp.completedAt && !followUp.cancelledAt;
  return `<article class="followup-item ${canCancel ? "is-pending" : ""}">
    ${avatar}
    <div class="followup-main">
      <div class="followup-head">
        <strong>${escapeHtml(followUpThreadTitle(followUp))}</strong>
        <time>${escapeHtml(followUpDueLabel(followUp))}</time>
      </div>
      <p><span>${escapeHtml(followUpStatusLabel(followUp))}</span>${escapeHtml(followUp.body || "等待到期后主动发起消息。")}</p>
      ${followUp.sourceText ? `<small>${escapeHtml(followUp.sourceText)}</small>` : ""}
      <div class="row-actions">
        <button class="plain-mini" data-open-follow-up="${escapeHtml(followUp.id)}" type="button">${icon("messages")}打开对话</button>
        ${canCancel ? `<button class="plain-mini" data-cancel-follow-up="${escapeHtml(followUp.id)}" type="button">${icon("close")}取消</button>` : ""}
        <button class="plain-mini danger-mini" data-delete-follow-up="${escapeHtml(followUp.id)}" type="button">${icon("trash")}删除</button>
      </div>
    </div>
  </article>`;
}

function renderFollowUpQueuePanel(companion) {
  const queue = companionFollowUps();
  const counts = followUpCounts();
  const ordered = [...queue].sort((a, b) => {
    const statusA = a.completedAt || a.cancelledAt ? 1 : 0;
    const statusB = b.completedAt || b.cancelledAt ? 1 : 0;
    if (statusA !== statusB) return statusA - statusB;
    return timeValue(a.dueAt) - timeValue(b.dueAt);
  });
  return `<div class="settings-stack">
    <section class="settings-panel">
      <div class="panel-head">
        <div><p class="section-label">延迟跟进</p><h3>到期后主动接回未完成的话题</h3></div>
        <button class="plain-mini" data-action="add-test-followup" type="button">${icon("plug")}测试</button>
      </div>
      ${renderStatusList([
        { label: "等待中", value: String(counts.pending) },
        { label: "已完成", value: String(counts.completed) },
        { label: "已取消", value: String(counts.cancelled) }
      ])}
      <div class="toggle-grid">
        <label class="switch-line"><input id="companionDelayedFollowUps" type="checkbox" ${companion.delayedFollowUps ? "checked" : ""} /><span>开启延迟跟进</span></label>
        <label><span>同一对话冷却分钟</span><input id="companionEventCooldownMinutes" type="number" min="5" max="240" step="5" value="${Number(companion.eventCooldownMinutes || 20)}" /></label>
      </div>
      <p>应用打开时会检查到期项目。浏览器/PWA 关闭后的长期后台触发要等 Android 原生壳阶段。</p>
      <div class="row-actions">
        <button class="plain-mini danger-mini" data-action="clear-completed-followups" type="button">${icon("trash")}清理完成项</button>
      </div>
    </section>
    <section class="followup-list">
      ${ordered.length ? ordered.map(renderFollowUpItem).join("") : `<p class="history-empty-state">暂时没有跟进队列。出现明确的提醒、晚点、明天、复习、工作等未完成事项时会自动加入这里。</p>`}
    </section>
  </div>`;
}

function renderConversationSessionItem(session) {
  const isGroup = session.threadType === "group";
  const group = isGroup ? state.groups.find((item) => item.id === session.groupId || item.id === session.threadId) : null;
  const character = !isGroup ? state.characters.find((item) => item.id === session.characterId) : null;
  const avatar = isGroup
    ? renderAvatarStack(groupMembers(group || { memberIds: [] }).slice(0, 3))
    : `<span class="chat-avatar"><img src="${avatarImg(character || activeCharacter())}" alt="" /></span>`;
  const gap = session.previousClosedAt ? formatDuration(session.gapMs) : "首次打开";
  const duration = session.closedAt ? formatDuration(session.durationMs) : "进行中";
  return `<article class="followup-item ${session.closedAt ? "" : "is-pending"}">
    ${avatar}
    <div class="followup-main">
      <div class="followup-head">
        <strong>${escapeHtml(session.title || (isGroup ? "群聊" : "私聊"))}</strong>
        <time>${escapeHtml(formatDate(session.openedAt))}</time>
      </div>
      <p><span>${escapeHtml(duration)}</span>上次间隔：${escapeHtml(gap)}</p>
      ${session.previousClosedAt ? `<small>上次结束：${escapeHtml(formatDate(session.previousClosedAt))}</small>` : ""}
      ${session.memoryRecordedAt ? `<small>已写入记忆：${escapeHtml(formatDate(session.memoryRecordedAt))}</small>` : ""}
    </div>
  </article>`;
}

function renderConversationSessionPanel(companion) {
  const sessions = conversationSessions().slice(0, 40);
  const active = activeConversationSession();
  return `<div class="settings-stack">
    <section class="settings-panel">
      <p class="section-label">会话时间记忆</p>
      ${renderStatusList([
        { label: "记录开关", value: onOff(companion.trackConversationTime) },
        { label: "写入记忆", value: onOff(companion.conversationGapMemoryEnabled) },
        { label: "重要间隔", value: `${Number(companion.conversationGapMemoryHours || 5)} 小时` },
        { label: "当前会话", value: active ? active.title : "无" }
      ])}
      <div class="toggle-grid">
        <label class="switch-line"><input id="companionTrackConversationTime" type="checkbox" ${companion.trackConversationTime ? "checked" : ""} /><span>记录每次打开和结束对话</span></label>
        <label class="switch-line"><input id="companionConversationGapMemoryEnabled" type="checkbox" ${companion.conversationGapMemoryEnabled ? "checked" : ""} /><span>超过阈值后写入对应记忆库</span></label>
      </div>
      <label><span>超过多少小时才写入记忆</span><input id="companionConversationGapMemoryHours" type="number" min="0.25" max="720" step="0.25" value="${Number(companion.conversationGapMemoryHours || 5)}" /></label>
      <p>模型会读取这段时间线，但是否在意、吃醋、黏人、担心或装作没事，会按角色人设和关系设定判断。</p>
    </section>
    <section class="followup-list">
      ${sessions.length ? sessions.map(renderConversationSessionItem).join("") : `<p class="history-empty-state">还没有会话时间记录。打开任意私聊或群聊后，这里会生成日志。</p>`}
    </section>
  </div>`;
}

function renderCompanionSettingsItem(itemId, companion, notifications, memory) {
  if (itemId === "companion-inbox") return renderCompanionInboxPanel();
  if (itemId === "companion-followups") return renderFollowUpQueuePanel(companion);
  if (itemId === "companion-session-time") return renderConversationSessionPanel(companion);
  if (itemId === "companion-events") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">主动事件</p>
        <label class="switch-line"><input id="privateInvites" type="checkbox" ${memory.privateInvites ? "checked" : ""} /><span>群聊出现合适内容后主动私聊</span></label>
        <label><span>触发概率 ${Math.round(Number(memory.privateInviteChance || 0.28) * 100)}%</span><input id="privateInviteChance" type="range" min="0.02" max="0.8" step="0.01" value="${Number(memory.privateInviteChance || 0.28)}" /></label>
      </section>
      <section class="settings-panel">
        <p class="section-label">低频主动消息</p>
        ${renderStatusList([
          { label: "24h 已触发", value: companion.idleUnlimited ? `${companionTotalEventCount()} / 不限制` : `${companionTotalEventCount()} / ${Number(companion.dailyTotalNotificationLimit || 60)}` },
          { label: "每卡默认", value: companion.idleUnlimited ? "不限制" : `${Number(companion.dailyThreadNotificationLimit || 10)} / 24h` },
          { label: "间隔范围", value: `${Number(companion.idleMinMinutes || 90)}-${Number(companion.idleMaxMinutes || 240)} 分钟` }
        ])}
        <div class="toggle-grid">
          <label class="switch-line"><input id="companionIdleCompanionEnabled" type="checkbox" ${companion.idleCompanionEnabled ? "checked" : ""} /><span>应用启动时允许 AI 偶尔主动发消息</span></label>
          <label class="switch-line"><input id="companionAndroidKeepAlive" type="checkbox" ${companion.androidKeepAlive ? "checked" : ""} /><span>Android 后台常驻请求</span></label>
          <label class="switch-line"><input id="companionIdleUnlimited" type="checkbox" ${companion.idleUnlimited ? "checked" : ""} /><span>不限制 24h 主动消息次数</span></label>
        </div>
        <div class="setting-row">
          <label><span>最小间隔分钟</span><input id="companionIdleMinMinutes" type="number" min="15" max="720" step="5" value="${Number(companion.idleMinMinutes || 90)}" /></label>
          <label><span>最大间隔分钟</span><input id="companionIdleMaxMinutes" type="number" min="15" max="1440" step="5" value="${Number(companion.idleMaxMinutes || 240)}" /></label>
          <label><span>全局 24h 总上限</span><input id="companionDailyTotalNotificationLimit" type="number" min="0" max="100000" step="1" value="${companion.idleUnlimited ? 0 : Number(companion.dailyTotalNotificationLimit || 60)}" ${companion.idleUnlimited ? "disabled" : ""} /></label>
          <label><span>每个聊天卡 24h 上限</span><input id="companionDailyThreadNotificationLimit" type="number" min="0" max="10000" step="1" value="${companion.idleUnlimited ? 0 : Number(companion.dailyThreadNotificationLimit || 10)}" ${companion.idleUnlimited ? "disabled" : ""} /></label>
        </div>
        <p>当前限制：${escapeHtml(companionDailyLimitLabel(companion))}。浏览器打开时可低频运行；被系统彻底杀后台后的常驻，需要 Android 原生壳继续接入。</p>
        <div class="row-actions"><button class="plain-mini" data-action="trigger-companion-pulse" type="button">${icon("sparkles")}立即测试一次</button></div>
      </section>
    </div>`;
  }
  if (itemId === "companion-group") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">群聊联动</p>
        <div class="toggle-grid">
          <label class="switch-line"><input id="companionMentionPriority" type="checkbox" ${companion.mentionPriority ? "checked" : ""} /><span>点名角色优先回应</span></label>
          <label class="switch-line"><input id="companionGroupEventSharing" type="checkbox" ${companion.groupEventSharing ? "checked" : ""} /><span>私聊事件可分享到群</span></label>
          <label class="switch-line"><input id="companionPrivateEventSharing" type="checkbox" ${companion.privateEventSharing ? "checked" : ""} /><span>群聊事件可进入私聊</span></label>
        </div>
        <div class="setting-row">
          <label><span>每轮群聊回应人数</span><input id="groupReplyCount" type="number" min="1" max="5" step="1" value="${Number(memory.groupReplyCount || 2)}" /></label>
          <label><span>无限对话间隔 ms</span><input id="autoDelayMs" type="number" min="2500" max="60000" step="500" value="${Number(memory.autoDelayMs || 6500)}" /></label>
        </div>
      </section>
    </div>`;
  }
  if (itemId === "notification-permission") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">通知权限</p>
        ${renderStatusList([
          { label: "系统权限", value: notificationPermissionLabel() },
          { label: "运行环境", value: notificationRuntimeLabel() },
          { label: "通知总开关", value: onOff(notifications.enabled) }
        ])}
        <div class="row-actions">
          <button class="solid-mini" data-action="request-notification-permission" type="button">${icon("bell")}申请权限</button>
          <button class="plain-mini" data-action="test-notification" type="button">${icon("plug")}发送测试</button>
        </div>
      </section>
    </div>`;
  }
  if (itemId === "notification-rules") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">通知规则</p>
        <div class="toggle-grid">
          <label class="switch-line"><input id="notificationEnabled" type="checkbox" ${notifications.enabled ? "checked" : ""} /><span>开启通知总开关</span></label>
          <label class="switch-line"><input id="notificationBrowserNotifications" type="checkbox" ${notifications.browserNotifications ? "checked" : ""} /><span>允许系统通知</span></label>
          <label class="switch-line"><input id="notificationInAppToasts" type="checkbox" ${notifications.inAppToasts ? "checked" : ""} /><span>允许站内提示</span></label>
          <label class="switch-line"><input id="notificationShowBodyPreview" type="checkbox" ${notifications.showBodyPreview ? "checked" : ""} /><span>通知显示内容预览</span></label>
          <label class="switch-line"><input id="notificationRespectThreadMute" type="checkbox" ${notifications.respectThreadMute ? "checked" : ""} /><span>遵守会话免打扰</span></label>
          <label class="switch-line"><input id="notificationVibrate" type="checkbox" ${notifications.vibrate ? "checked" : ""} /><span>允许震动提示</span></label>
        </div>
      </section>
      <section class="settings-panel">
        <p class="section-label">触发来源</p>
        <div class="toggle-grid">
          <label class="switch-line"><input id="notificationNotifyPrivateInvites" type="checkbox" ${notifications.notifyPrivateInvites ? "checked" : ""} /><span>群聊后主动私聊</span></label>
          <label class="switch-line"><input id="notificationNotifyGroupAutotalk" type="checkbox" ${notifications.notifyGroupAutotalk ? "checked" : ""} /><span>无限群聊新消息</span></label>
          <label class="switch-line"><input id="notificationNotifyForwardReplies" type="checkbox" ${notifications.notifyForwardReplies ? "checked" : ""} /><span>转发后的回应</span></label>
          <label class="switch-line"><input id="notificationNotifyPrivateShares" type="checkbox" ${notifications.notifyPrivateShares ? "checked" : ""} /><span>私聊分享到群</span></label>
          <label class="switch-line"><input id="notificationNotifyIdleCompanion" type="checkbox" ${notifications.notifyIdleCompanion ? "checked" : ""} /><span>低频主动消息</span></label>
          <label class="switch-line"><input id="notificationNotifyOrdinaryReplies" type="checkbox" ${notifications.notifyOrdinaryReplies ? "checked" : ""} /><span>普通 API 回复也通知</span></label>
        </div>
      </section>
    </div>`;
  }
  if (itemId === "quiet-hours") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">免打扰时段</p>
        <label class="switch-line"><input id="companionQuietHoursEnabled" type="checkbox" ${companion.quietHoursEnabled ? "checked" : ""} /><span>开启安静时段</span></label>
        <div class="setting-row">
          <label><span>开始时间</span><input id="companionQuietStart" type="time" value="${escapeHtml(companion.quietStart || "23:30")}" /></label>
          <label><span>结束时间</span><input id="companionQuietEnd" type="time" value="${escapeHtml(companion.quietEnd || "08:00")}" /></label>
        </div>
        <div class="toggle-grid">
          <label class="switch-line"><input id="companionProactiveInQuietHours" type="checkbox" ${companion.proactiveInQuietHours ? "checked" : ""} /><span>安静时段仍允许主动事件</span></label>
          <label class="switch-line"><input id="notificationFollowQuietHours" type="checkbox" ${notifications.followQuietHours ? "checked" : ""} /><span>系统通知遵守免打扰</span></label>
        </div>
      </section>
    </div>`;
  }
  if (itemId === "android-bridge") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">Android 能力</p>
        ${renderStatusList([
          { label: "当前运行时", value: notificationRuntimeLabel() },
          { label: "原生桥接", value: onOff(notifications.androidBridge) },
          { label: "后台常驻", value: window.Capacitor ? "由系统限制" : "未接入" }
        ])}
        <label class="switch-line"><input id="notificationAndroidBridge" type="checkbox" ${notifications.androidBridge ? "checked" : ""} /><span>允许接入 Capacitor 本地通知</span></label>
        <p>浏览器/PWA 无法保证应用完全关闭后的长期后台运行。打包 Android 后会使用本地通知通道处理点击跳转和提醒。</p>
      </section>
    </div>`;
  }
  if (itemId === "notification-test") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">测试通知</p>
        ${renderStatusList([
          { label: "系统权限", value: notificationPermissionLabel() },
          { label: "通知方式", value: notificationRuntimeLabel() },
          { label: "免打扰", value: isQuietHoursActive() ? "当前生效" : "未生效" }
        ])}
        <div class="row-actions">
          <button class="solid-mini" data-action="test-notification" type="button">${icon("bell")}发送测试通知</button>
          <button class="plain-mini" data-action="request-notification-permission" type="button">${icon("plug")}重新申请权限</button>
        </div>
      </section>
    </div>`;
  }
  return `<div class="settings-stack"><section class="settings-panel"><p>这个设置项不存在。</p></section></div>`;
}

function renderMemorySettingsPanel(memory) {
  if (activeSettingsItem === "memory-routing") {
    return `<div class="settings-stack">
      <section id="memoryRoutingPanel" class="settings-panel">
        <p class="section-label">记忆联动</p>
        <div class="toggle-grid">
          <label class="switch-line"><input id="memoryEnabled" type="checkbox" ${memory.enabled ? "checked" : ""} /><span>共同回忆</span></label>
          <label class="switch-line"><input id="memoryGroupToPrivate" type="checkbox" ${memory.groupToPrivate ? "checked" : ""} /><span>群聊继承到私聊</span></label>
          <label class="switch-line"><input id="memoryPrivateToGroup" type="checkbox" ${memory.privateToGroup ? "checked" : ""} /><span>私聊继承到群聊</span></label>
          <label class="switch-line"><input id="singleMemoryPerThread" type="checkbox" ${memory.singleMemoryPerThread ? "checked" : ""} /><span>每个对话一条记忆</span></label>
          <label class="switch-line"><input id="privateInvites" type="checkbox" ${memory.privateInvites ? "checked" : ""} /><span>群聊后主动私聊</span></label>
        </div>
        <div class="setting-row">
          <label><span>每轮群聊回应人数</span><input id="groupReplyCount" type="number" min="1" max="5" step="1" value="${Number(memory.groupReplyCount || 2)}" /></label>
          <label><span>无限对话间隔 ms</span><input id="autoDelayMs" type="number" min="2500" max="60000" step="500" value="${Number(memory.autoDelayMs || 6500)}" /></label>
        </div>
        <label><span>主动私聊概率 ${Math.round(Number(memory.privateInviteChance || 0.28) * 100)}%</span><input id="privateInviteChance" type="range" min="0.02" max="0.8" step="0.01" value="${Number(memory.privateInviteChance || 0.28)}" /></label>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "memory-legacy") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">旧版备注</p>
        <label><span>旧版全局回忆备注（不再自动注入新对话）</span><textarea id="sharedMemory" rows="8">${escapeHtml(state.memory.shared || "")}</textarea></label>
        <div class="row-actions">
          <button class="plain-mini" data-action="clear-shared-memory" type="button">${icon("trash")}清空旧版备注</button>
        </div>
      </section>
    </div>`;
  }
  return `<div class="settings-stack">
    <section class="settings-subpage-card">
      <p class="section-label">记忆设置</p>
      <h2>${memory.enabled ? "共同回忆开启" : "共同回忆关闭"}</h2>
      <p>这里只管理全局联动规则。每个角色、每个群聊和每个对话自己的记忆，在对应详情页或回忆中心里管理。</p>
    </section>
    <section class="settings-item-list">
      <button class="settings-item-row" data-settings-item="memory-routing" type="button">
        <span class="hub-icon">${icon("memory")}</span>
        <span><strong>联动规则</strong><em>${memory.groupToPrivate ? "群到私聊开" : "群到私聊关"} · ${memory.privateToGroup ? "私聊到群开" : "私聊到群关"}</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-settings-item="memory-legacy" type="button">
        <span class="hub-icon">${icon("edit")}</span>
        <span><strong>旧版备注</strong><em>${state.memory.shared ? "已有内容" : "空"}</em></span>
        ${icon("back")}
      </button>
      <button class="settings-item-row" data-view="memories" type="button">
        <span class="hub-icon">${icon("sparkles")}</span>
        <span><strong>回忆中心</strong><em>查看角色、群聊和关键记录</em></span>
        ${icon("back")}
      </button>
    </section>
  </div>`;
}

function renderAppearanceSettingsPanel(ui) {
  if (!activeSettingsItem) {
    return renderSettingsItemIndex(
      {
        label: "外观主题",
        title: THEME_PRESETS[ui.theme]?.label || "主题",
        body: "这里设置非聊天页面的外观。单个对话的聊天背景仍在对应对话详情里单独设置。"
      },
      [
        { id: "appearance-background", title: "应用背景", meta: backgroundById(ui.backgroundId)?.name || "默认背景", iconName: "image" },
        { id: "appearance-theme", title: "主题与标题", meta: `${THEME_PRESETS[ui.theme]?.label || "主题"} · ${ui.appTitle || "Liora"}`, iconName: "sparkles" },
        { id: "appearance-layout", title: "字号、圆角、密度", meta: `${Number(ui.fontScale || 100)}% · ${Number(ui.radius || 8)}px · ${ui.density || "normal"}`, iconName: "settings" }
      ]
    );
  }
  if (activeSettingsItem === "appearance-background") {
    return `<div class="settings-stack">
      <section id="appearanceSettingsPanel" class="settings-panel">
        <div class="panel-head">
          <div><p class="section-label">应用背景</p><h3>应用背景</h3></div>
          <button class="plain-mini" data-action="upload-background" type="button">${icon("upload")}上传</button>
        </div>
        <div class="background-grid">
          ${allBackgrounds().map((bg) => `<button class="background-card ${ui.backgroundId === bg.id ? "is-active" : ""}" data-app-background-card="${escapeHtml(bg.id)}" onclick="window.__setAppBackground?.('${escapeHtml(bg.id)}')" type="button">
            <div class="background-preview" style="${backgroundStyle(bg)}"></div>
            <strong>${escapeHtml(bg.name)} ${ui.backgroundId === bg.id ? "✓" : ""}</strong>
          </button>`).join("")}
        </div>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "appearance-theme") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">主题与标题</p>
        <label><span>应用标题</span><input id="appTitle" value="${escapeHtml(ui.appTitle)}" /></label>
        <div class="theme-grid">
          ${Object.entries(THEME_PRESETS).map(([key, theme]) => `<button class="theme-card ${ui.theme === key ? "is-active" : ""}" data-theme-preset="${key}" type="button">
            <span style="background:${theme.rose}"></span><span style="background:${theme.gold}"></span><strong>${escapeHtml(theme.label)}</strong>
          </button>`).join("")}
        </div>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "appearance-layout") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">字号、圆角、密度</p>
        <div class="setting-row">
          <label><span>字体 ${Number(ui.fontScale || 100)}%</span><input id="fontScale" type="range" min="86" max="118" step="1" value="${Number(ui.fontScale || 100)}" /></label>
          <label><span>圆角 ${Number(ui.radius || 8)}px</span><input id="radius" type="range" min="4" max="18" step="1" value="${Number(ui.radius || 8)}" /></label>
        </div>
        <label><span>界面密度</span><select id="density">
          <option value="normal" ${ui.density === "normal" ? "selected" : ""}>正常</option>
          <option value="compact" ${ui.density === "compact" ? "selected" : ""}>紧凑</option>
          <option value="roomy" ${ui.density === "roomy" ? "selected" : ""}>宽松</option>
        </select></label>
      </section>
    </div>`;
  }
  return `<div class="settings-stack">
    <section id="appearanceSettingsPanel" class="settings-panel">
      <div class="panel-head">
        <div><p class="section-label">应用背景</p><h3>应用背景</h3></div>
        <button class="plain-mini" data-action="upload-background" type="button">${icon("upload")}上传</button>
      </div>
      <div class="background-grid">
        ${allBackgrounds().map((bg) => `<button class="background-card ${ui.backgroundId === bg.id ? "is-active" : ""}" data-app-background-card="${escapeHtml(bg.id)}" onclick="window.__setAppBackground?.('${escapeHtml(bg.id)}')" type="button">
          <div class="background-preview" style="${backgroundStyle(bg)}"></div>
          <strong>${escapeHtml(bg.name)} ${ui.backgroundId === bg.id ? "✓" : ""}</strong>
        </button>`).join("")}
      </div>
    </section>
    <section class="settings-panel">
      <p class="section-label">界面</p>
      <label><span>应用标题</span><input id="appTitle" value="${escapeHtml(ui.appTitle)}" /></label>
      <div class="theme-grid">
        ${Object.entries(THEME_PRESETS).map(([key, theme]) => `<button class="theme-card ${ui.theme === key ? "is-active" : ""}" data-theme-preset="${key}" type="button">
          <span style="background:${theme.rose}"></span><span style="background:${theme.gold}"></span><strong>${escapeHtml(theme.label)}</strong>
        </button>`).join("")}
      </div>
      <div class="setting-row">
        <label><span>字体 ${Number(ui.fontScale || 100)}%</span><input id="fontScale" type="range" min="86" max="118" step="1" value="${Number(ui.fontScale || 100)}" /></label>
        <label><span>圆角 ${Number(ui.radius || 8)}px</span><input id="radius" type="range" min="4" max="18" step="1" value="${Number(ui.radius || 8)}" /></label>
      </div>
      <label><span>界面密度</span><select id="density">
        <option value="normal" ${ui.density === "normal" ? "selected" : ""}>正常</option>
        <option value="compact" ${ui.density === "compact" ? "selected" : ""}>紧凑</option>
        <option value="roomy" ${ui.density === "roomy" ? "selected" : ""}>宽松</option>
      </select></label>
    </section>
  </div>`;
}

function renderMediaSettingsPanel(settings) {
  const media = mediaSettings();
  const mediaCount = [...state.chats, ...state.groups].reduce((sum, thread) => sum + (thread.messages || []).filter((message) => message.attachment?.type === "image").length, 0);
  const photos = customPhotoLibrary();
  const defaultPhotos = defaultPhotoLibrary();
  if (!activeSettingsItem) {
    return renderSettingsItemIndex(
      {
        label: "媒体与语音",
        title: media.voiceReplyEnabled ? "语音入口开启" : "媒体管理",
        body: "头像、背景、截图、语音和 Live2D 本地模型按能力拆开。原生语音和模型导入会在 Android 壳阶段继续增强。"
      },
      [
        { id: "media-library", title: "照片库", meta: `${defaultPhotos.length} 默认素材 · ${photos.length} 张自定义`, iconName: "image" },
        { id: "media-images", title: "图片与截图", meta: `${mediaCount} 张聊天图片 · ${media.saveScreenshotsToGallery ? "截图入库" : "仅消息内"}`, iconName: "scissors" },
        { id: "media-voice", title: "语音回复", meta: `${media.voiceReplyEnabled ? "入口开" : "入口关"} · ${speechStatusLabel()}`, iconName: "voice" },
        { id: "media-live2d", title: "Live2D 与本地模型", meta: media.live2dEnabled ? "入口开" : "入口关", iconName: "card" }
      ]
    );
  }
  if (activeSettingsItem === "media-library") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">照片库</p>
        ${renderStatusList([
          { label: "默认素材", value: String(defaultPhotos.length) },
          { label: "自定义", value: String(photos.length) },
          { label: "聊天图片", value: String(mediaCount) }
        ])}
        <div class="row-actions">
          <button class="solid-mini" data-action="upload-photo-library" type="button">${icon("upload")}上传图片</button>
          <button class="plain-mini" data-action="new-character" type="button">${icon("plus")}新角色卡</button>
        </div>
        <p>这里是通用素材库。默认素材会保留，自定义上传会存到本机，可用于聊天背景、应用背景、角色头像，后续接入表情包和消息图片。</p>
      </section>
      <section class="settings-panel">
        <div class="panel-head"><div><p class="section-label">默认素材</p><h3>内置图库</h3></div><span class="mini-label">${defaultPhotos.length}</span></div>
        <div class="photo-library-grid">
          ${defaultPhotos.map((photo) => renderPhotoLibraryItem(photo, photo.mediaType === "background" ? "背景" : "角色图")).join("")}
        </div>
      </section>
      <section class="settings-panel">
        <div class="panel-head"><div><p class="section-label">自定义图片</p><h3>我的图库</h3></div><span class="mini-label">${photos.length}</span></div>
        <div class="photo-library-grid">
          ${photos.length ? photos.map((photo) => renderPhotoLibraryItem(photo, "自定义")).join("") : `<p class="empty-history">还没有上传图片。上传后会出现在背景选择和角色头像库里。</p>`}
        </div>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "media-images") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">图片与截图</p>
        <div class="toggle-grid">
          <label class="switch-line"><input id="mediaSaveScreenshotsToGallery" type="checkbox" ${media.saveScreenshotsToGallery ? "checked" : ""} /><span>截图进入媒体图库</span></label>
          <label class="switch-line"><input id="mediaKeepForwardedImages" type="checkbox" ${media.keepForwardedImages ? "checked" : ""} /><span>保留转发图片</span></label>
          <label class="switch-line"><input id="mediaGalleryAutoCleanup" type="checkbox" ${media.galleryAutoCleanup ? "checked" : ""} /><span>后续允许自动清理</span></label>
        </div>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "media-voice") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <div class="panel-head">
          <div><p class="section-label">语音回复</p><h3>本地朗读</h3></div>
          <button class="plain-mini" data-action="test-voice" type="button">${icon("voice")}试听</button>
        </div>
        ${renderStatusList([
          { label: "运行状态", value: speechStatusLabel() },
          { label: "入口", value: onOff(media.voiceReplyEnabled) },
          { label: "自动播放", value: onOff(media.autoPlayVoice) }
        ])}
        <div class="toggle-grid">
          <label class="switch-line"><input id="mediaVoiceReplyEnabled" type="checkbox" ${media.voiceReplyEnabled ? "checked" : ""} /><span>显示语音回复入口</span></label>
          <label class="switch-line"><input id="mediaAutoPlayVoice" type="checkbox" ${media.autoPlayVoice ? "checked" : ""} /><span>生成后自动播放</span></label>
        </div>
        <div class="setting-row">
          <label><span>TTS 供应商</span><input id="mediaTtsProvider" value="${escapeHtml(media.ttsProvider || "")}" /></label>
          <label><span>TTS 模型</span><input id="mediaTtsModel" value="${escapeHtml(media.ttsModel || "")}" /></label>
        </div>
        <label><span>浏览器声线</span><select id="mediaTtsVoiceURI">${renderSpeechVoiceOptions(media.ttsVoiceURI)}</select></label>
        <div class="setting-row">
          <label><span>语速 ${Number(media.ttsRate).toFixed(2)}</span><input id="mediaTtsRate" type="range" min="0.6" max="1.6" step="0.05" value="${Number(media.ttsRate)}" /></label>
          <label><span>音调 ${Number(media.ttsPitch).toFixed(2)}</span><input id="mediaTtsPitch" type="range" min="0.5" max="1.6" step="0.05" value="${Number(media.ttsPitch)}" /></label>
        </div>
        <label><span>试听文本</span><textarea id="mediaVoiceTestText" rows="6">${escapeHtml(media.voiceTestText || "")}</textarea></label>
        <div class="row-actions">
          <button class="solid-mini" data-action="test-voice" type="button">${icon("play")}播放试听</button>
          <button class="plain-mini" data-action="stop-voice" type="button">${icon("close")}停止朗读</button>
        </div>
        <p>浏览器本地朗读不会上传文本。角色自己的声线名称可以在角色卡的“头像与声音”里填写，匹配不到时使用这里的全局声线。</p>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "media-live2d") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">Live2D 与本地模型</p>
        <label class="switch-line"><input id="mediaLive2dEnabled" type="checkbox" ${media.live2dEnabled ? "checked" : ""} /><span>显示 Live2D 配置入口</span></label>
        <label><span>模型路径或备注</span><input id="mediaLive2dModelPath" value="${escapeHtml(media.live2dModelPath || "")}" /></label>
        <label><span>本地模型说明</span><textarea id="mediaLocalModelNote" rows="8">${escapeHtml(media.localModelNote || "")}</textarea></label>
      </section>
    </div>`;
  }
  return `<div class="settings-stack">
    <section class="settings-panel">
      <p class="section-label">头像与背景库</p>
      ${renderStatusList([
        { label: "默认头像", value: String(AVATAR_LIBRARY.length) },
        { label: "背景", value: String(allBackgrounds().length) },
        { label: "聊天图片", value: String(mediaCount) }
      ])}
      <div class="row-actions">
        <button class="plain-mini" data-action="new-character" type="button">${icon("plus")}新角色卡</button>
        <button class="plain-mini" data-action="upload-background" type="button">${icon("upload")}上传背景</button>
      </div>
    </section>
    <section class="settings-panel">
      <p class="section-label">图片与截图</p>
      <div class="toggle-grid">
        <label class="switch-line"><input id="mediaSaveScreenshotsToGallery" type="checkbox" ${media.saveScreenshotsToGallery ? "checked" : ""} /><span>截图进入媒体图库</span></label>
        <label class="switch-line"><input id="mediaKeepForwardedImages" type="checkbox" ${media.keepForwardedImages ? "checked" : ""} /><span>保留转发图片</span></label>
        <label class="switch-line"><input id="mediaGalleryAutoCleanup" type="checkbox" ${media.galleryAutoCleanup ? "checked" : ""} /><span>后续允许自动清理</span></label>
      </div>
    </section>
    <section class="settings-panel">
      <p class="section-label">语音回复</p>
      <div class="toggle-grid">
        <label class="switch-line"><input id="mediaVoiceReplyEnabled" type="checkbox" ${media.voiceReplyEnabled ? "checked" : ""} /><span>显示语音回复入口</span></label>
        <label class="switch-line"><input id="mediaAutoPlayVoice" type="checkbox" ${media.autoPlayVoice ? "checked" : ""} /><span>生成后自动播放</span></label>
      </div>
      <div class="setting-row">
        <label><span>TTS 供应商</span><input id="mediaTtsProvider" value="${escapeHtml(media.ttsProvider || "")}" /></label>
        <label><span>TTS 模型</span><input id="mediaTtsModel" value="${escapeHtml(media.ttsModel || "")}" /></label>
      </div>
      <label><span>试听文本</span><textarea id="mediaVoiceTestText" rows="3">${escapeHtml(media.voiceTestText || "")}</textarea></label>
    </section>
    <section class="settings-panel">
      <p class="section-label">Live2D 与本地模型</p>
      <label class="switch-line"><input id="mediaLive2dEnabled" type="checkbox" ${media.live2dEnabled ? "checked" : ""} /><span>显示 Live2D 配置入口</span></label>
      <label><span>模型路径或备注</span><input id="mediaLive2dModelPath" value="${escapeHtml(media.live2dModelPath || "")}" /></label>
      <label><span>本地模型说明</span><textarea id="mediaLocalModelNote" rows="4">${escapeHtml(media.localModelNote || "")}</textarea></label>
    </section>
  </div>`;
}

function renderPrivacySettingsPanel(settings) {
  const privacy = settings.privacy || defaultPrivacySettings();
  if (!activeSettingsItem) {
    return renderSettingsItemIndex(
      {
        label: "本地隐私",
        title: privacy.localOnlyMode ? "本地优先" : "自定义隐私",
        body: "隐私设置分成本地存储、权限提示和备份策略。API Key 默认不会放进导出文件。"
      },
      [
        { id: "privacy-local", title: "本地模式", meta: privacy.showLocalStorageNotice ? "显示本地说明" : "隐藏说明", iconName: "phone" },
        { id: "privacy-permissions", title: "权限提示", meta: `通知${notificationPermissionLabel()} · 剪贴板${onOff(privacy.clipboardPermissionHint)}`, iconName: "bell" },
        { id: "privacy-backup", title: "备份策略", meta: privacy.exportIncludesApiKey ? "导出包含 Key" : "导出移除 Key", iconName: "download" }
      ]
    );
  }
  if (activeSettingsItem === "privacy-local") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">本地模式</p>
        <div class="toggle-grid">
          <label class="switch-line"><input id="privacyLocalOnlyMode" type="checkbox" ${privacy.localOnlyMode ? "checked" : ""} /><span>本地优先模式</span></label>
          <label class="switch-line"><input id="privacyShowLocalStorageNotice" type="checkbox" ${privacy.showLocalStorageNotice ? "checked" : ""} /><span>显示本地存储说明</span></label>
        </div>
        <p>当前版本的数据保存在浏览器本地存储。API Key 只保存在本机浏览器，不会主动上传到额外服务器。</p>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "privacy-permissions") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">权限提示</p>
        ${renderStatusList([
          { label: "剪贴板提示", value: onOff(privacy.clipboardPermissionHint) },
          { label: "通知权限", value: notificationPermissionLabel() },
          { label: "麦克风提示", value: onOff(privacy.microphonePermissionHint) }
        ])}
        <div class="toggle-grid">
          <label class="switch-line"><input id="privacyClipboardPermissionHint" type="checkbox" ${privacy.clipboardPermissionHint ? "checked" : ""} /><span>剪贴板使用前提示</span></label>
          <label class="switch-line"><input id="privacyNotificationPermissionHint" type="checkbox" ${privacy.notificationPermissionHint ? "checked" : ""} /><span>后续通知权限提示</span></label>
          <label class="switch-line"><input id="privacyMicrophonePermissionHint" type="checkbox" ${privacy.microphonePermissionHint ? "checked" : ""} /><span>后续麦克风权限提示</span></label>
        </div>
        <div class="row-actions">
          <button class="plain-mini" data-action="request-notification-permission" type="button">${icon("bell")}通知权限</button>
        </div>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "privacy-backup") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">备份策略</p>
        <div class="toggle-grid">
          <label class="switch-line"><input id="privacyRequireConfirmBeforeImport" type="checkbox" ${privacy.requireConfirmBeforeImport ? "checked" : ""} /><span>导入前二次确认</span></label>
          <label class="switch-line"><input id="privacyExportIncludesApiKey" type="checkbox" ${privacy.exportIncludesApiKey ? "checked" : ""} /><span>导出文件包含 API Key</span></label>
          <label class="switch-line"><input id="privacyRequireConfirmBeforeClear" type="checkbox" ${privacy.requireConfirmBeforeClear ? "checked" : ""} /><span>清理前二次确认</span></label>
        </div>
        <div class="row-actions">
          <button class="solid-mini" data-action="export" type="button">${icon("download")}导出存档</button>
          <button class="plain-mini" data-action="import" type="button">${icon("upload")}导入存档</button>
        </div>
      </section>
    </div>`;
  }
  return `<div class="settings-stack">
    <section class="settings-panel">
      <p class="section-label">本地模式</p>
      <div class="toggle-grid">
        <label class="switch-line"><input id="privacyLocalOnlyMode" type="checkbox" ${privacy.localOnlyMode ? "checked" : ""} /><span>本地优先模式</span></label>
        <label class="switch-line"><input id="privacyShowLocalStorageNotice" type="checkbox" ${privacy.showLocalStorageNotice ? "checked" : ""} /><span>显示本地存储说明</span></label>
      </div>
      <p>当前版本的数据保存在浏览器本地存储。API Key 只保存在本机浏览器，不会主动上传到额外服务器。</p>
    </section>
    <section class="settings-panel">
      <p class="section-label">权限状态</p>
      ${renderStatusList([
        { label: "剪贴板提示", value: onOff(privacy.clipboardPermissionHint) },
        { label: "通知权限", value: notificationPermissionLabel() },
        { label: "麦克风提示", value: onOff(privacy.microphonePermissionHint) }
      ])}
      <div class="toggle-grid">
        <label class="switch-line"><input id="privacyClipboardPermissionHint" type="checkbox" ${privacy.clipboardPermissionHint ? "checked" : ""} /><span>剪贴板使用前提示</span></label>
        <label class="switch-line"><input id="privacyNotificationPermissionHint" type="checkbox" ${privacy.notificationPermissionHint ? "checked" : ""} /><span>后续通知权限提示</span></label>
        <label class="switch-line"><input id="privacyMicrophonePermissionHint" type="checkbox" ${privacy.microphonePermissionHint ? "checked" : ""} /><span>后续麦克风权限提示</span></label>
      </div>
      <div class="row-actions">
        <button class="plain-mini" data-action="request-notification-permission" type="button">${icon("bell")}通知权限</button>
      </div>
    </section>
    <section class="settings-panel">
      <p class="section-label">备份策略</p>
      <div class="toggle-grid">
        <label class="switch-line"><input id="privacyRequireConfirmBeforeImport" type="checkbox" ${privacy.requireConfirmBeforeImport ? "checked" : ""} /><span>导入前二次确认</span></label>
        <label class="switch-line"><input id="privacyExportIncludesApiKey" type="checkbox" ${privacy.exportIncludesApiKey ? "checked" : ""} /><span>导出文件包含 API Key</span></label>
        <label class="switch-line"><input id="privacyRequireConfirmBeforeClear" type="checkbox" ${privacy.requireConfirmBeforeClear ? "checked" : ""} /><span>清理前二次确认</span></label>
      </div>
      <div class="row-actions">
        <button class="solid-mini" data-action="export" type="button">${icon("download")}导出存档</button>
        <button class="plain-mini" data-action="import" type="button">${icon("upload")}导入存档</button>
      </div>
    </section>
  </div>`;
}

function renderDataSettingsPanel() {
  const payloadSize = new Blob([JSON.stringify(state)]).size;
  if (!activeSettingsItem) {
    return renderSettingsItemIndex(
      {
        label: "数据备份",
        title: `${Math.ceil(payloadSize / 1024)}KB 本地存档`,
        body: "数据页负责查看本地规模、导入导出和后续迁移准备。清理单个聊天仍在对应对话详情里操作。"
      },
      [
        { id: "data-overview", title: "存档概况", meta: `${state.characters.length} 角色 · ${state.chats.length} 私聊存档`, iconName: "settings" },
        { id: "data-transfer", title: "导入与导出", meta: state.settings.privacy?.exportIncludesApiKey ? "导出包含 Key" : "导出移除 Key", iconName: "download" },
        { id: "data-storage", title: "存储说明", meta: "当前 localStorage · 后续 IndexedDB", iconName: "memory" }
      ]
    );
  }
  if (activeSettingsItem === "data-overview") {
    return `<div class="settings-stack">
      <section id="dataSettingsPanel" class="settings-panel">
        <p class="section-label">存档概况</p>
        <div class="thread-stat-grid">
          ${renderMemoryMetric("角色", state.characters.length)}
          ${renderMemoryMetric("私聊存档", state.chats.length)}
          ${renderMemoryMetric("群聊", state.groups.length)}
          ${renderMemoryMetric("本地大小", `${Math.ceil(payloadSize / 1024)}KB`)}
        </div>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "data-transfer") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">导入与导出</p>
        <p>导出会生成 JSON 存档。默认会移除 API Key，是否包含 Key 由“本地隐私 -> 备份策略”控制。</p>
        <div class="row-actions">
          <button class="solid-mini" data-action="export" type="button">${icon("download")}导出存档</button>
          <button class="plain-mini" data-action="import" type="button">${icon("upload")}导入存档</button>
        </div>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "data-storage") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">存储说明</p>
        ${renderStatusList([
          { label: "当前存储", value: "浏览器本地" },
          { label: "运行模式", value: "无服务器" },
          { label: "迁移方向", value: "IndexedDB" }
        ])}
        <p>当前版本优先保持本地可用。随着头像、背景、语音和 Live2D 文件增多，后续会把大文件迁移到 IndexedDB 或 Android 本地文件区。</p>
      </section>
    </div>`;
  }
  return `<div class="settings-stack">
    <section id="dataSettingsPanel" class="settings-panel">
      <p class="section-label">存档</p>
      <div class="thread-stat-grid">
        ${renderMemoryMetric("角色", state.characters.length)}
        ${renderMemoryMetric("私聊存档", state.chats.length)}
        ${renderMemoryMetric("群聊", state.groups.length)}
        ${renderMemoryMetric("本地大小", `${Math.ceil(payloadSize / 1024)}KB`)}
      </div>
      <div class="row-actions">
        <button class="solid-mini" data-action="export" type="button">${icon("download")}导出存档</button>
        <button class="plain-mini" data-action="import" type="button">${icon("upload")}导入存档</button>
      </div>
    </section>
  </div>`;
}

function renderDiagnosticsSettingsPanel(settings, memory) {
  if (!activeSettingsItem) {
    return renderSettingsItemIndex(
      {
        label: "诊断",
        title: settings.apiKey ? "可测试连接" : "API Key 未填写",
        body: "诊断页拆成连接、本地状态和权限运行时。后续 Android 阶段会继续补错误日志和原生权限检查。"
      },
      [
        { id: "diagnostics-connection", title: "API 连接", meta: `${settings.model || "未填写"} · ${settings.apiKey ? "Key 已填" : "Key 未填"}`, iconName: "plug" },
        { id: "diagnostics-local", title: "本地状态", meta: `版本 ${state.version || APP_VERSION} · ${state.groups.length} 群聊`, iconName: "settings" },
        { id: "diagnostics-runtime", title: "权限与运行时", meta: `${notificationRuntimeLabel()} · 通知${notificationPermissionLabel()}`, iconName: "phone" }
      ]
    );
  }
  if (activeSettingsItem === "diagnostics-connection") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">API 连接</p>
        <div class="thread-model-summary">
          <span><strong>${escapeHtml(settings.model || "未填写")}</strong>模型</span>
          <span><strong>${settings.apiKey ? "已填写" : "未填写"}</strong>API Key</span>
          <span><strong>${escapeHtml(settings.mode || "chat")}</strong>模式</span>
        </div>
        <div class="row-actions">
          <button class="solid-mini" data-action="test-provider" type="button">${icon("plug")}测试连接</button>
        </div>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "diagnostics-local") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">本地状态</p>
        <div class="thread-stat-grid">
          ${renderMemoryMetric("版本", state.version || APP_VERSION)}
          ${renderMemoryMetric("主动私聊", memory.privateInvites ? "开" : "关")}
          ${renderMemoryMetric("群聊继承", memory.groupToPrivate ? "开" : "关")}
          ${renderMemoryMetric("私聊继承", memory.privateToGroup ? "开" : "关")}
        </div>
      </section>
    </div>`;
  }
  if (activeSettingsItem === "diagnostics-runtime") {
    return `<div class="settings-stack">
      <section class="settings-panel">
        <p class="section-label">权限与运行时</p>
        ${renderStatusList([
          { label: "通知权限", value: notificationPermissionLabel() },
          { label: "通知运行时", value: notificationRuntimeLabel() },
          { label: "原生桥接", value: window.Capacitor ? "已检测" : "未检测" }
        ])}
        <p>浏览器/PWA 无法保证应用完全关闭后的长期后台运行。打包 Android 后会使用本地通知通道、点击路由和权限中心继续增强。</p>
      </section>
    </div>`;
  }
  return `<div class="settings-stack">
    <section class="settings-panel">
      <p class="section-label">连接</p>
      <div class="thread-model-summary">
        <span><strong>${escapeHtml(settings.model || "未填写")}</strong>模型</span>
        <span><strong>${settings.apiKey ? "已填写" : "未填写"}</strong>API Key</span>
        <span><strong>${escapeHtml(settings.mode || "chat")}</strong>模式</span>
      </div>
      <div class="row-actions">
        <button class="solid-mini" data-action="test-provider" type="button">${icon("plug")}测试连接</button>
      </div>
    </section>
    <section class="settings-panel">
      <p class="section-label">本地状态</p>
      <div class="thread-stat-grid">
        ${renderMemoryMetric("版本", state.version || 37)}
        ${renderMemoryMetric("主动私聊", memory.privateInvites ? "开" : "关")}
        ${renderMemoryMetric("群聊继承", memory.groupToPrivate ? "开" : "关")}
        ${renderMemoryMetric("私聊继承", memory.privateToGroup ? "开" : "关")}
      </div>
      <p>这里只做本地状态检查和 API 连接测试。更复杂的错误日志、权限状态和原生能力会在后续 Android 包装阶段拆成独立诊断页。</p>
    </section>
  </div>`;
}

function renderSettingsSectionBody(sectionId, settings, ui, memory, profile) {
  if (sectionId === "api") return renderApiSettingsPanel(settings);
  if (sectionId === "persona") return renderPersonaSettingsPanel(profile);
  if (sectionId === "chat") return renderChatSettingsPanel(settings);
  if (sectionId === "companion") return renderCompanionSettingsPanel(settings, memory);
  if (sectionId === "memory") return renderMemorySettingsPanel(memory);
  if (sectionId === "appearance") return renderAppearanceSettingsPanel(ui);
  if (sectionId === "media") return renderMediaSettingsPanel(settings);
  if (sectionId === "privacy") return renderPrivacySettingsPanel(settings);
  if (sectionId === "data") return renderDataSettingsPanel();
  if (sectionId === "diagnostics") return renderDiagnosticsSettingsPanel(settings, memory);
  return "";
}

function settingsItemTitle(itemId) {
  const titles = {
    "api-provider": "供应商预设",
    "api-credentials": "连接信息",
    "api-generation": "生成参数",
    "api-prompt": "全局提示词",
    "persona-basic": "称呼与身份",
    "persona-self": "自我介绍",
    "persona-chat-style": "聊天风格",
    "persona-relationship": "关系设定",
    "persona-preferences": "偏好与习惯",
    "persona-privacy": "隐私与边界",
    "persona-goals": "目标与跟进",
    "persona-memory": "长期记忆",
    "companion-inbox": "事件收件箱",
    "companion-followups": "延迟跟进",
    "companion-events": "主动事件",
    "companion-group": "群聊联动",
    "notification-permission": "通知权限",
    "notification-rules": "通知规则",
    "quiet-hours": "免打扰时段",
    "android-bridge": "Android 能力",
    "notification-test": "测试通知",
    "memory-routing": "联动规则",
    "memory-legacy": "旧版备注",
    "chat-list": "消息列表",
    "chat-input": "输入与动作",
    "chat-actions": "长按与转发",
    "chat-output": "连续消息",
    "chat-history": "聊天记录",
    "appearance-background": "应用背景",
    "appearance-theme": "主题与标题",
    "appearance-layout": "界面布局",
    "media-library": "照片库",
    "media-images": "图片与截图",
    "media-voice": "语音回复",
    "media-live2d": "Live2D 与本地模型",
    "privacy-local": "本地模式",
    "privacy-permissions": "权限提示",
    "privacy-backup": "备份策略",
    "data-overview": "存档概况",
    "data-transfer": "导入与导出",
    "data-storage": "存储说明",
    "diagnostics-connection": "API 连接",
    "diagnostics-local": "本地状态",
    "diagnostics-runtime": "权限与运行时"
  };
  return titles[itemId] || "";
}

function renderSettings() {
  notificationPermissionStatus = readNotificationPermission();
  const settings = state.settings;
  const ui = settings.ui;
  const memory = memoryConfig();
  const profile = userProfile();
  const sections = settingsSections(settings, ui, memory);
  const current = sections.find((item) => item.id === activeSettingsSection);
  const itemTitle = current && activeSettingsItem ? settingsItemTitle(activeSettingsItem) : "";
  const topbarAction = current
    ? `<button class="icon-button" data-action="settings-home" type="button" aria-label="返回">${icon("back")}</button>`
    : "";
  screen.innerHTML = `<section class="view settings-view ${current ? "is-detail" : ""} ${activeSettingsItem ? "is-item-detail" : ""}">
    ${renderTopbar(itemTitle || current?.title || "设置", itemTitle ? current.title : current ? current.label : "设置中心", topbarAction)}
    ${current ? renderSettingsSectionBody(current.id, settings, ui, memory, profile) : renderSettingsHub(settings, ui, memory)}
  </section>`;
  bindSettingsInputs();
}

function bindSettingsInputs() {
  const bind = (selector, key, parser = (value) => value) => {
    $(selector)?.addEventListener("input", (event) => {
      state.settings[key] = parser(event.target.value);
      saveState();
      if (key === "temperature") $("#temperatureValue").textContent = Number(event.target.value).toFixed(2);
    });
  };
  const bindUi = (selector, key, parser = (value) => value) => {
    $(selector)?.addEventListener("input", (event) => {
      state.settings.ui[key] = parser(event.target.value);
      render();
    });
  };
  const bindMemory = (selector, key, parser = (value) => value) => {
    $(selector)?.addEventListener("input", (event) => {
      memoryConfig()[key] = parser(event.target.type === "checkbox" ? event.target.checked : event.target.value);
      saveState();
    });
  };
  const bindGroup = (group, selector, key, parser = (value) => value, afterSave = null) => {
    const element = $(selector);
    if (!element) return;
    const defaults = group === "chat"
      ? defaultChatSettings()
      : group === "companion"
        ? defaultCompanionSettings()
        : group === "notifications"
          ? defaultNotificationSettings()
          : group === "media"
            ? defaultMediaSettings()
            : defaultPrivacySettings();
    const handler = (event) => {
      state.settings[group] = { ...defaults, ...(state.settings[group] || {}) };
      state.settings[group][key] = parser(event.target.type === "checkbox" ? event.target.checked : event.target.value);
      saveState();
      if (afterSave) afterSave(event);
    };
    element.addEventListener("input", handler);
    element.addEventListener("change", handler);
  };
  const bindUserProfile = (selector, key) => {
    $(selector)?.addEventListener("input", (event) => {
      const profile = userProfile();
      profile[key] = event.target.value;
      if (key === "displayName") state.settings.userName = event.target.value.trim() || "你";
      saveState();
    });
  };

  $("#apiMode")?.addEventListener("change", (event) => {
    state.settings.mode = event.target.value;
    if (state.settings.mode === "responses") {
      state.settings.endpoint = DEFAULT_ENDPOINTS.responses;
      state.settings.model = "gpt-4.1-mini";
    } else if (!state.settings.endpoint) {
      state.settings.endpoint = DEFAULT_ENDPOINTS.chat;
    }
    render();
  });

  bind("#apiEndpoint", "endpoint");
  bind("#apiModel", "model");
  bind("#apiKey", "apiKey");
  bind("#temperature", "temperature", Number);
  bind("#contextLimit", "contextLimit", (value) => Math.min(MAX_CONTEXT_CHARS, Math.max(4000, Number(value) || MAX_CONTEXT_CHARS)));
  bind("#extraInstruction", "extraInstruction");
  bindUserProfile("#userDisplayName", "displayName");
  bindUserProfile("#userPronouns", "pronouns");
  bindUserProfile("#userRoleInChats", "roleInChats");
  bindUserProfile("#userPersona", "persona");
  bindUserProfile("#userSelfIntro", "selfIntro");
  bindUserProfile("#userConversationStyle", "conversationStyle");
  bindUserProfile("#userEmotionalNeeds", "emotionalNeeds");
  bindUserProfile("#userDailyRhythm", "dailyRhythm");
  bindUserProfile("#userRelationship", "relationship");
  bindUserProfile("#userPreferences", "preferences");
  bindUserProfile("#userLikes", "likes");
  bindUserProfile("#userDislikes", "dislikes");
  bindUserProfile("#userBoundaries", "boundaries");
  bindUserProfile("#userPrivacyRules", "privacyRules");
  bindUserProfile("#userSecrets", "secrets");
  bindUserProfile("#userGoals", "goals");
  bindUserProfile("#userReminderPreferences", "reminderPreferences");
  bindUi("#appTitle", "appTitle");
  bindUi("#fontScale", "fontScale", Number);
  bindUi("#radius", "radius", Number);
  bindUi("#density", "density");
  bindGroup("chat", "#chatUnreadBadges", "unreadBadges", Boolean);
  bindGroup("chat", "#chatClearUnreadOnOpen", "clearUnreadOnOpen", Boolean);
  bindGroup("chat", "#chatKeepDrafts", "keepDrafts", Boolean);
  bindGroup("chat", "#chatShowSenderAvatars", "showSenderAvatars", Boolean);
  bindGroup("chat", "#chatRecentLimit", "recentLimit", (value) => Math.min(120, Math.max(10, Number(value) || 50)));
  bindGroup("chat", "#chatTreatParenthesesAsAction", "treatParenthesesAsAction", Boolean);
  bindGroup("chat", "#chatQuoteReplies", "quoteReplies", Boolean);
  bindGroup("chat", "#chatEnterToSend", "enterToSend", Boolean);
  bindGroup("chat", "#chatImagePreview", "imagePreview", Boolean);
  bindGroup("chat", "#chatLongPressActions", "longPressActions", Boolean);
  bindGroup("chat", "#chatMultiSelect", "multiSelect", Boolean);
  bindGroup("chat", "#chatForwardAsCards", "forwardAsCards", Boolean);
  bindGroup("chat", "#chatCaptureScreenshots", "captureScreenshots", Boolean);
  bindGroup("chat", "#chatForwardedTriggersReply", "forwardedTriggersReply", Boolean);
  bindGroup("chat", "#chatAssistantMessageStyle", "assistantMessageStyle");
  bindGroup("chat", "#chatAssistantMaxSegments", "assistantMaxSegments", (value) => Math.min(8, Math.max(1, Number(value) || 5)));
  bindGroup("chat", "#chatHistoryDefaultSort", "historyDefaultSort", (value) => value === "asc" ? "asc" : "desc", (event) => {
    threadHistorySort = event.target.value === "asc" ? "asc" : "desc";
  });
  bindGroup("chat", "#chatHistoryGroupByDate", "historyGroupByDate", Boolean);
  bindGroup("chat", "#chatHistoryConfirmDelete", "historyConfirmDelete", Boolean);
  bindGroup("companion", "#companionMentionPriority", "mentionPriority", Boolean);
  bindGroup("companion", "#companionGroupEventSharing", "groupEventSharing", Boolean);
  bindGroup("companion", "#companionPrivateEventSharing", "privateEventSharing", Boolean);
  bindGroup("companion", "#companionDelayedFollowUps", "delayedFollowUps", Boolean, () => {
    clearFollowUpTimer();
    syncFollowUpLoop();
  });
  bindGroup("companion", "#companionEventCooldownMinutes", "eventCooldownMinutes", (value) => Math.min(240, Math.max(5, Number(value) || 20)));
  bindGroup("companion", "#companionQuietHoursEnabled", "quietHoursEnabled", Boolean);
  bindGroup("companion", "#companionQuietStart", "quietStart");
  bindGroup("companion", "#companionQuietEnd", "quietEnd");
  bindGroup("companion", "#companionProactiveInQuietHours", "proactiveInQuietHours", Boolean);
  bindGroup("companion", "#companionIdleCompanionEnabled", "idleCompanionEnabled", Boolean, () => { clearCompanionPulseTimer(); syncCompanionPulseLoop(); });
  bindGroup("companion", "#companionAndroidKeepAlive", "androidKeepAlive", Boolean);
  bindGroup("companion", "#companionIdleUnlimited", "idleUnlimited", Boolean, () => {
    if (!state.settings.companion.idleUnlimited && Number(state.settings.companion.dailyThreadNotificationLimit || 0) <= 0) {
      state.settings.companion.dailyThreadNotificationLimit = 10;
    }
    if (!state.settings.companion.idleUnlimited && Number(state.settings.companion.dailyTotalNotificationLimit || 0) <= 0) {
      state.settings.companion.dailyTotalNotificationLimit = 60;
    }
    clearCompanionPulseTimer();
    render();
  });
  bindGroup("companion", "#companionIdleMinMinutes", "idleMinMinutes", (value) => Math.min(720, Math.max(15, Number(value) || 90)), () => { clearCompanionPulseTimer(); syncCompanionPulseLoop(); });
  bindGroup("companion", "#companionIdleMaxMinutes", "idleMaxMinutes", (value) => Math.min(1440, Math.max(15, Number(value) || 240)), () => { clearCompanionPulseTimer(); syncCompanionPulseLoop(); });
  bindGroup("companion", "#companionDailyThreadNotificationLimit", "dailyThreadNotificationLimit", (value) => {
    const parsed = Number(value);
    return Math.min(10000, Math.max(0, Number.isFinite(parsed) ? parsed : 10));
  }, () => render());
  bindGroup("companion", "#companionDailyTotalNotificationLimit", "dailyTotalNotificationLimit", (value) => {
    const parsed = Number(value);
    return Math.min(100000, Math.max(0, Number.isFinite(parsed) ? parsed : 60));
  }, () => render());
  bindGroup("companion", "#companionTrackConversationTime", "trackConversationTime", Boolean, () => syncConversationSession());
  bindGroup("companion", "#companionConversationGapMemoryEnabled", "conversationGapMemoryEnabled", Boolean);
  bindGroup("companion", "#companionConversationGapMemoryHours", "conversationGapMemoryHours", (value) => Math.min(720, Math.max(0.25, Number(value) || 5)));
  bindGroup("notifications", "#notificationEnabled", "enabled", Boolean);
  bindGroup("notifications", "#notificationBrowserNotifications", "browserNotifications", Boolean);
  bindGroup("notifications", "#notificationInAppToasts", "inAppToasts", Boolean);
  bindGroup("notifications", "#notificationNotifyPrivateInvites", "notifyPrivateInvites", Boolean);
  bindGroup("notifications", "#notificationNotifyGroupAutotalk", "notifyGroupAutotalk", Boolean);
  bindGroup("notifications", "#notificationNotifyForwardReplies", "notifyForwardReplies", Boolean);
  bindGroup("notifications", "#notificationNotifyPrivateShares", "notifyPrivateShares", Boolean);
  bindGroup("notifications", "#notificationNotifyIdleCompanion", "notifyIdleCompanion", Boolean);
  bindGroup("notifications", "#notificationNotifyOrdinaryReplies", "notifyOrdinaryReplies", Boolean);
  bindGroup("notifications", "#notificationRespectThreadMute", "respectThreadMute", Boolean);
  bindGroup("notifications", "#notificationFollowQuietHours", "followQuietHours", Boolean);
  bindGroup("notifications", "#notificationShowBodyPreview", "showBodyPreview", Boolean);
  bindGroup("notifications", "#notificationVibrate", "vibrate", Boolean);
  bindGroup("notifications", "#notificationAndroidBridge", "androidBridge", Boolean);
  bindGroup("media", "#mediaSaveScreenshotsToGallery", "saveScreenshotsToGallery", Boolean);
  bindGroup("media", "#mediaKeepForwardedImages", "keepForwardedImages", Boolean);
  bindGroup("media", "#mediaGalleryAutoCleanup", "galleryAutoCleanup", Boolean);
  bindGroup("media", "#mediaVoiceReplyEnabled", "voiceReplyEnabled", Boolean, () => {
    if (!state.settings.media.voiceReplyEnabled) stopSpeech();
    else render();
  });
  bindGroup("media", "#mediaAutoPlayVoice", "autoPlayVoice", Boolean);
  bindGroup("media", "#mediaTtsProvider", "ttsProvider");
  bindGroup("media", "#mediaTtsModel", "ttsModel");
  bindGroup("media", "#mediaTtsVoiceURI", "ttsVoiceURI");
  bindGroup("media", "#mediaTtsRate", "ttsRate", (value) => Math.min(1.6, Math.max(0.6, Number(value) || 1)), () => render());
  bindGroup("media", "#mediaTtsPitch", "ttsPitch", (value) => Math.min(1.6, Math.max(0.5, Number(value) || 1)), () => render());
  bindGroup("media", "#mediaVoiceTestText", "voiceTestText");
  bindGroup("media", "#mediaLive2dEnabled", "live2dEnabled", Boolean);
  bindGroup("media", "#mediaLive2dModelPath", "live2dModelPath");
  bindGroup("media", "#mediaLocalModelNote", "localModelNote");
  bindGroup("privacy", "#privacyLocalOnlyMode", "localOnlyMode", Boolean);
  bindGroup("privacy", "#privacyShowLocalStorageNotice", "showLocalStorageNotice", Boolean);
  bindGroup("privacy", "#privacyClipboardPermissionHint", "clipboardPermissionHint", Boolean);
  bindGroup("privacy", "#privacyNotificationPermissionHint", "notificationPermissionHint", Boolean);
  bindGroup("privacy", "#privacyMicrophonePermissionHint", "microphonePermissionHint", Boolean);
  bindGroup("privacy", "#privacyRequireConfirmBeforeImport", "requireConfirmBeforeImport", Boolean);
  bindGroup("privacy", "#privacyExportIncludesApiKey", "exportIncludesApiKey", Boolean);
  bindGroup("privacy", "#privacyRequireConfirmBeforeClear", "requireConfirmBeforeClear", Boolean);
  $$("[data-app-background-card]", screen).forEach((button) => {
    const chooseBackground = (event) => {
      event.preventDefault();
      event.stopPropagation();
      setAppBackground(event.currentTarget.dataset.appBackgroundCard);
    };
    button.addEventListener("click", chooseBackground);
    button.addEventListener("pointerup", chooseBackground);
  });
  bindMemory("#memoryEnabled", "enabled", Boolean);
  bindMemory("#memoryGroupToPrivate", "groupToPrivate", Boolean);
  bindMemory("#memoryPrivateToGroup", "privateToGroup", Boolean);
  bindMemory("#singleMemoryPerThread", "singleMemoryPerThread", Boolean);
  bindMemory("#privateInvites", "privateInvites", Boolean);
  bindMemory("#groupReplyCount", "groupReplyCount", (value) => Math.min(5, Math.max(1, Number(value) || 2)));
  bindMemory("#autoDelayMs", "autoDelayMs", (value) => Math.min(60000, Math.max(2500, Number(value) || 6500)));
  bindMemory("#privateInviteChance", "privateInviteChance", (value) => Math.min(0.8, Math.max(0.02, Number(value) || 0.28)));
  $("#sharedMemory")?.addEventListener("input", (event) => {
    memoryConfig();
    state.memory.shared = clampMemoryText(event.target.value, MEMORY_LIMIT_CHARS * 2);
    saveState();
  });
}

function openCharacterThreadDetail(characterId) {
  const character = state.characters.find((item) => item.id === characterId);
  if (!character) return;
  state.activeCharacterId = character.id;
  state.activeChatId = latestChatForCharacter(character.id).id;
  state.currentThreadType = "single";
  state.chatMode = "single";
  chatToolsOpen = false;
  closeAllChatSheets();
  threadCardActionCharacterId = "";
  deleteArchiveCharacterId = "";
  groupActionId = "";
  activeThreadSettingsItem = "";
  openThreadDialog();
}

function openGroupThreadDetail(groupId) {
  const group = state.groups.find((item) => item.id === groupId);
  if (!group) return;
  state.activeGroupId = group.id;
  state.currentThreadType = "group";
  state.chatMode = "group";
  chatToolsOpen = false;
  closeAllChatSheets();
  threadCardActionCharacterId = "";
  deleteArchiveCharacterId = "";
  groupActionId = "";
  activeThreadSettingsItem = "";
  openThreadDialog();
}

function openThreadDialog() {
  const info = activeThreadInfo();
  const settings = threadSettings(info.thread, info.type);
  const archive = threadArchive(info.thread);
  const title = info.type === "group"
    ? info.thread.title || "群聊"
    : `${info.character?.name || "角色"} · ${info.thread.title || "私聊"}`;
  $("#threadDialogTitle").textContent = `${title} · 聊天详情`;
  $("#threadSettingsBody").innerHTML = renderThreadSettingsBody(info, settings, archive);
  bindThreadDialogInputs(info);
  enhanceTextareaExpanders($("#threadDialog"));
  if (!$("#threadDialog").open) $("#threadDialog").showModal();
}

function renderThreadDetailOverview(info, settings, archive) {
  const thread = info.thread;
  const label = info.type === "group" ? info.thread.title || "群聊" : info.character?.name || "角色";
  const members = info.type === "group" ? info.members || [] : [info.character].filter(Boolean);
  const archiveCount = info.type === "single" && info.character ? chatsForCharacter(info.character.id).length : 1;
  const openTarget = info.type === "group"
    ? `data-open-group="${thread.id}"`
    : `data-open-chat="${thread.id}"`;
  return `<section class="thread-detail-hero">
    <div class="thread-detail-identity">
      ${info.type === "group" ? renderAvatarStack(members) : `<div class="chat-avatar"><img src="${avatarImg(info.character)}" alt="" /></div>`}
      <div>
        <p class="section-label">${info.type === "group" ? "Group Detail" : "Private Detail"}</p>
        <h3>${escapeHtml(label)}</h3>
        <p>${escapeHtml(info.type === "group" ? info.thread.topic || "群内角色会按各自人设联动接话。" : info.character?.subtitle || "角色私聊")}</p>
      </div>
    </div>
    <div class="thread-detail-grid">
      <span><strong>${threadMessageCount(thread)}</strong>消息</span>
      <span><strong>${threadFavoriteCount(thread)}</strong>收藏</span>
      <span><strong>${threadPinnedCount(thread)}</strong>置顶</span>
      <span><strong>${archiveCount}</strong>存档</span>
      <span><strong>${Math.round(Number(settings.contextLimit || 0) / 1000)}k</strong>上下文</span>
      <span><strong>${archive.summary ? "已写入" : "未压缩"}</strong>记录</span>
    </div>
    <div class="thread-detail-actions">
      <button class="solid-mini" ${openTarget} type="button">${icon("messages")}进入聊天</button>
      <button class="plain-mini" data-action="${info.type === "group" ? "edit-active-group" : "edit-active-character"}" type="button">${icon(info.type === "group" ? "edit" : "card")}${info.type === "group" ? "群资料" : "角色卡"}</button>
    </div>
  </section>`;
}

function threadSettingsItems(info, settings, archive) {
  const messages = threadMessagesForInfo(info);
  const mediaCount = threadMediaItems(info).length;
  const favoriteCount = threadFavoriteCount(info.thread);
  const archiveCount = info.type === "single" && info.character ? chatsForCharacter(info.character.id).length : 1;
  const items = [
    { id: "background", title: "聊天背景", meta: "当前对话专属背景", iconName: "image" },
    ...(info.type === "single" ? [{ id: "archives", title: "聊天存档", meta: `${archiveCount} 个存档 · 角色卡只显示一个会话入口`, iconName: "messages" }] : []),
    { id: "history", title: "聊天记录", meta: `${messages.length} 条 · 搜索、日期、删除`, iconName: "search" },
    { id: "favorites", title: "收藏消息", meta: `${favoriteCount} 条收藏`, iconName: "bookmark" },
    { id: "media", title: "媒体图库", meta: `${mediaCount} 个图片/截图项目`, iconName: "image" },
    { id: "memory", title: "记忆与关系", meta: info.type === "group" ? "群专属共同回忆和成员记忆" : "私聊记忆和相关群记忆", iconName: "memory" },
    { id: "proactive", title: "主动与时间", meta: `${threadIdleLimitLabel(settings)} · ${threadConversationTimeLabel(settings)}`, iconName: "sparkles" },
    { id: "context", title: "上下文与压缩", meta: `${Math.round(Number(settings.contextLimit || 0) / 1000)}k 上下文 · ${archive.summary ? "已写入压缩记录" : "未压缩"}`, iconName: "sparkles" },
    { id: "model", title: "模型与提示词", meta: "当前对话专属补充提示词", iconName: "plug" },
    { id: "stats", title: "聊天统计", meta: `${messages.length} 条消息 · ${threadPinnedCount(info.thread)} 条置顶`, iconName: "clock" },
    { id: "danger", title: "清理记录", meta: "删除聊天记录、清空压缩记录", iconName: "trash", danger: true }
  ];
  return items;
}

function renderThreadSettingsHub(info, settings, archive) {
  return `
    ${renderThreadDetailOverview(info, settings, archive)}
    <section class="thread-settings-list">
      ${threadSettingsItems(info, settings, archive).map((item) => `<button class="settings-item-row thread-settings-row ${item.danger ? "is-danger" : ""}" data-thread-settings-item="${item.id}" type="button">
        <span class="hub-icon">${icon(item.iconName)}</span>
        <span><strong>${escapeHtml(item.title)}</strong><em>${escapeHtml(item.meta)}</em></span>
        ${icon("back")}
      </button>`).join("")}
    </section>
  `;
}

function renderThreadSettingsSubpage(info, settings, archive) {
  const item = threadSettingsItems(info, settings, archive).find((entry) => entry.id === activeThreadSettingsItem);
  if (!item) {
    activeThreadSettingsItem = "";
    return renderThreadSettingsHub(info, settings, archive);
  }
  return `<section class="thread-settings-subpage">
    <section class="settings-subpage-card thread-subpage-card">
      <button class="icon-button thread-back-button" data-thread-settings-back type="button" aria-label="返回对话设置目录">${icon("back")}</button>
      <div>
        <p class="section-label">对话设置</p>
        <h2>${escapeHtml(item.title)}</h2>
        <p>${escapeHtml(item.meta)}</p>
      </div>
    </section>
    ${renderThreadSettingsItem(info, settings, archive, activeThreadSettingsItem)}
  </section>`;
}

function renderThreadSettingsItem(info, settings, archive, itemId) {
  if (itemId === "background") return renderThreadBackgroundPanel(info);
  if (itemId === "archives") return info.type === "single" ? renderChatArchivePanel(info.character, info.thread) : "";
  if (itemId === "history") return renderThreadHistoryManager(info);
  if (itemId === "favorites") return renderThreadFavoritesPanel(info);
  if (itemId === "media") return renderThreadMediaPanel(info);
  if (itemId === "memory") return `<div id="threadMemoryPanel" class="thread-panel-wrap">${info.type === "group" ? renderGroupScopedMemoryEditor(info.thread, info.members) : renderSingleScopedMemoryEditor(info.character)}</div>`;
  if (itemId === "proactive") return renderThreadProactivePanel(info, settings);
  if (itemId === "context") return renderThreadContextPanel(info, settings, archive);
  if (itemId === "model") return renderThreadModelPanel(info, settings);
  if (itemId === "stats") return renderThreadStatsPanel(info);
  if (itemId === "danger") return renderThreadDangerPanel(info);
  return "";
}

function threadMessagesForInfo(info) {
  return filteredThreadMessages(info.thread || {});
}

function renderThreadStatsPanel(info) {
  const messages = threadMessagesForInfo(info);
  const userCount = messages.filter((message) => message.role === "user").length;
  const assistantCount = messages.filter((message) => message.role === "assistant").length;
  const days = new Set(messages.map((message) => formatHistoryDate(message.createdAt))).size;
  const speakers = new Map();
  for (const message of messages) {
    if (message.role !== "assistant") continue;
    const speaker = messageHistorySpeaker(message, info);
    speakers.set(speaker, (speakers.get(speaker) || 0) + 1);
  }
  const topSpeakers = [...speakers.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  const lastMessage = messages[messages.length - 1];
  return `<section id="threadStatsPanel" class="settings-panel thread-ops-panel">
    <div class="panel-head">
      <div><p class="section-label">Stats</p><h3>聊天统计</h3></div>
      <span class="mini-label">${days || 0} 天</span>
    </div>
    <div class="thread-stat-grid">
      ${renderMemoryMetric("总消息", messages.length)}
      ${renderMemoryMetric("我发送", userCount)}
      ${renderMemoryMetric("角色回复", assistantCount)}
      ${renderMemoryMetric("收藏", threadFavoriteCount(info.thread))}
    </div>
    <div class="thread-speaker-list">
      ${topSpeakers.length ? topSpeakers.map(([speaker, count]) => `<span><strong>${escapeHtml(speaker)}</strong>${count} 条</span>`).join("") : `<span>还没有角色发言统计。</span>`}
    </div>
    <p>${lastMessage ? `最近一条：${escapeHtml(messageHistorySpeaker(lastMessage, info))} · ${escapeHtml(cleanOneLine(lastMessage.content, 96))}` : "这个对话还没有可统计消息。"}</p>
  </section>`;
}

function threadFavoriteMessages(info) {
  return threadMessagesForInfo(info)
    .filter((message) => message.starred)
    .sort((a, b) => timeValue(b.createdAt) - timeValue(a.createdAt));
}

function renderThreadFavoritesPanel(info) {
  const messages = threadFavoriteMessages(info);
  return `<section id="threadFavoritesPanel" class="settings-panel thread-ops-panel">
    <div class="panel-head">
      <div><p class="section-label">Favorites</p><h3>收藏消息</h3></div>
      <span class="mini-label">${messages.length} 条</span>
    </div>
    <div class="detail-message-list">
      ${messages.length ? messages.slice(0, 8).map((message) => `<article class="detail-message-item">
        <div><strong>${escapeHtml(messageHistorySpeaker(message, info))}</strong><time>${formatDate(message.createdAt)}</time></div>
        <p>${escapeHtml(cleanOneLine(message.content, 160))}</p>
        <button class="plain-mini" data-jump-message="${message.id}" type="button">${icon("search")}定位</button>
      </article>`).join("") : `<p class="empty-history">这个对话还没有收藏消息。长按消息后可以收藏。</p>`}
    </div>
  </section>`;
}

function messageMediaItems(message) {
  const items = [];
  if (message.attachment?.type === "image" && message.attachment.dataUrl) {
    items.push({ src: message.attachment.dataUrl, label: "截图/图片" });
  }
  const pattern = /(https?:\/\/[^\s"'<>]+?\.(?:png|jpe?g|webp|gif))(?:[?#][^\s"'<>]*)?/gi;
  let match;
  while ((match = pattern.exec(message.content || ""))) {
    items.push({ src: match[1], label: "图片链接" });
  }
  return items;
}

function threadMediaItems(info) {
  const items = [];
  for (const message of threadMessagesForInfo(info)) {
    for (const media of messageMediaItems(message)) {
      items.push({ ...media, message });
    }
  }
  return items;
}

function imagePreviewCaption(message, info, label = "图片") {
  if (!message) return label;
  return `${messageHistorySpeaker(message, info)} · ${formatDate(message.createdAt)} · ${label}`;
}

function openImagePreview(src, caption = "图片", messageId = "") {
  if (!src) return;
  imagePreviewMessageId = messageId || "";
  const body = $("#imagePreviewBody");
  if (!body) return;
  body.innerHTML = `
    <figure class="image-preview-frame">
      <img src="${escapeHtml(src)}" alt="" />
      <figcaption>${escapeHtml(caption)}</figcaption>
    </figure>
    <div class="row-actions">
      ${messageId ? `<button class="plain-mini" data-jump-message="${messageId}" type="button">${icon("search")}定位原消息</button>` : ""}
      <button class="plain-mini" type="submit">${icon("close")}关闭</button>
    </div>
  `;
  const dialog = $("#imagePreviewDialog");
  if (dialog && !dialog.open) dialog.showModal();
}

function openMessageImagePreview(messageId) {
  const info = activeThreadInfo();
  const message = messageById(messageId);
  const media = message ? messageMediaItems(message)[0] : null;
  if (!media) return;
  openImagePreview(media.src, imagePreviewCaption(message, info, media.label), message.id);
}

function openThreadMediaPreview(index) {
  const info = activeThreadInfo();
  const item = threadMediaItems(info)[Number(index)];
  if (!item) return;
  if ($("#threadDialog")?.open) $("#threadDialog").close();
  openImagePreview(item.src, imagePreviewCaption(item.message, info, item.label), item.message.id);
}

function renderThreadMediaPanel(info) {
  const items = threadMediaItems(info);
  const background = threadBackground(info.thread, info.character || info.members?.[0] || activeCharacter());
  return `<section id="threadMediaPanel" class="settings-panel thread-ops-panel">
    <div class="panel-head">
      <div><p class="section-label">Media</p><h3>媒体与背景</h3></div>
      <button class="plain-mini" data-action="upload-background" type="button">${icon("upload")}换背景</button>
    </div>
    <div class="thread-media-current">
      <div class="background-preview" style="${backgroundStyle(background)}"></div>
      <div><strong>${escapeHtml(background?.name || "当前背景")}</strong><p>聊天背景归属于当前对话，不影响全局主题背景。</p></div>
    </div>
    <div class="media-thumb-grid">
      ${items.length ? items.slice(0, 12).map((item, index) => `<button class="media-thumb" data-open-thread-media="${index}" type="button">
        <img src="${escapeHtml(item.src)}" alt="" />
        <span>${escapeHtml(item.label)} · ${formatDate(item.message.createdAt)}</span>
      </button>`).join("") : `<p class="empty-history">暂时没有图片消息。v37 会继续补本地附件和图片预览。</p>`}
    </div>
  </section>`;
}

function renderThreadModelPanel(info, settings) {
  const provider = PROVIDER_PRESETS.find((preset) => preset.model === state.settings.model && preset.endpoint === state.settings.endpoint);
  return `<section id="threadModelPanel" class="settings-panel thread-ops-panel">
    <div class="panel-head">
      <div><p class="section-label">Model / API</p><h3>模型与提示词</h3></div>
      <button class="plain-mini" data-view="settings" type="button">${icon("settings")}全局设置</button>
    </div>
    <div class="thread-model-summary">
      <span><strong>${escapeHtml(provider?.label || state.settings.model || "未配置")}</strong>当前模型</span>
      <span><strong>${escapeHtml(state.settings.mode || "chat")}</strong>模式</span>
      <span><strong>${Number(state.settings.temperature || 0).toFixed(2)}</strong>温度</span>
    </div>
    <label><span>当前对话专属补充提示词</span><textarea id="threadModelInstruction" rows="4" placeholder="只影响这个对话。比如：本存档偏日常陪伴，回复更短；或者本群聊更偏事件推进。">${escapeHtml(settings.modelInstruction || "")}</textarea></label>
    <p>这里的补充提示会和角色卡、用户人设、记忆、压缩记录一起进入模型上下文。</p>
  </section>`;
}

function renderThreadDangerPanel(info) {
  return `<section id="threadDangerPanel" class="settings-panel thread-ops-panel danger-panel">
    <div class="panel-head">
      <div><p class="section-label">Danger Zone</p><h3>清理记录</h3></div>
    </div>
    <p>这些操作只处理聊天记录和压缩记录，不删除角色卡，也不清除已经沉淀的角色记忆。</p>
    <div class="row-actions">
      <button class="plain-mini danger-mini" data-action="clear-current-thread-messages" type="button">${icon("trash")}清空当前聊天</button>
      <button class="plain-mini danger-mini" data-action="clear-thread-archive" type="button">${icon("trash")}清空压缩记录</button>
      ${info.type === "single" && info.character ? `<button class="plain-mini danger-mini" data-open-delete-archives="${info.character.id}" type="button">${icon("trash")}删除聊天存档</button>` : ""}
    </div>
  </section>`;
}

function renderThreadProactivePanel(info, settings) {
  const companion = companionConfig();
  const idleConfig = threadIdleCompanionConfig(info.thread, info.type, companion);
  const timeConfig = threadConversationTimeConfig(info.thread, info.type, companion);
  const limitText = idleConfig.limit === Infinity ? "不限制" : `${companionThreadEventCount(info.type, info.thread)} / ${idleConfig.limit}`;
  const totalLimitText = companion.idleUnlimited ? `${companionTotalEventCount()} / 不限制` : `${companionTotalEventCount()} / ${Number(companion.dailyTotalNotificationLimit || 60)}`;
  const sessions = conversationSessions()
    .filter((session) => session.threadType === info.type && session.threadId === info.thread?.id)
    .slice(0, 6);
  return `<div class="settings-stack">
    <section id="threadProactivePanel" class="settings-panel thread-ops-panel">
      <div class="panel-head">
        <div><p class="section-label">主动消息</p><h3>本对话主动规则</h3></div>
        <span class="mini-label">${idleConfig.enabled ? "允许" : "关闭"}</span>
      </div>
      ${renderStatusList([
        { label: "本对话 24h", value: limitText },
        { label: "全局 24h", value: totalLimitText },
        { label: "全局间隔", value: `${Number(companion.idleMinMinutes || 90)}-${Number(companion.idleMaxMinutes || 240)} 分钟` }
      ])}
      <div class="setting-row">
        <label><span>主动消息参与</span><select id="threadIdleCompanionMode">
          <option value="inherit" ${settings.idleCompanionMode === "inherit" ? "selected" : ""}>继承全局</option>
          <option value="on" ${settings.idleCompanionMode === "on" ? "selected" : ""}>本对话允许</option>
          <option value="off" ${settings.idleCompanionMode === "off" ? "selected" : ""}>本对话关闭</option>
        </select></label>
        <label><span>24h 上限来源</span><select id="threadDailyIdleLimitMode">
          <option value="inherit" ${settings.dailyIdleLimitMode === "inherit" ? "selected" : ""}>继承全局每卡上限</option>
          <option value="custom" ${settings.dailyIdleLimitMode === "custom" ? "selected" : ""}>本对话自定义</option>
          <option value="unlimited" ${settings.dailyIdleLimitMode === "unlimited" ? "selected" : ""}>本对话不限制</option>
        </select></label>
        <label><span>本对话 24h 上限</span><input id="threadDailyIdleLimit" type="number" min="1" max="10000" step="1" value="${Number(settings.dailyIdleLimit || 10)}" ${settings.dailyIdleLimitMode !== "custom" ? "disabled" : ""} /></label>
      </div>
      <p>全局主动陪伴关闭时不会自动调度；这里用于决定当前私聊或群聊是否参与，以及是否覆盖每卡 24 小时上限。</p>
    </section>
    <section class="settings-panel thread-ops-panel">
      <div class="panel-head">
        <div><p class="section-label">会话时间</p><h3>打开与结束记录</h3></div>
        <span class="mini-label">${timeConfig.trackConversationTime ? "记录开" : "记录关"}</span>
      </div>
      ${renderStatusList([
        { label: "记录开关", value: onOff(timeConfig.trackConversationTime) },
        { label: "写入记忆", value: onOff(timeConfig.conversationGapMemoryEnabled) },
        { label: "有效阈值", value: `${Number(timeConfig.conversationGapMemoryHours || 5)} 小时` },
        { label: "本对话日志", value: `${sessions.length} 条` }
      ])}
      <div class="setting-row">
        <label><span>打开/结束记录</span><select id="threadConversationTimeMode">
          <option value="inherit" ${settings.conversationTimeMode === "inherit" ? "selected" : ""}>继承全局</option>
          <option value="on" ${settings.conversationTimeMode === "on" ? "selected" : ""}>本对话记录</option>
          <option value="off" ${settings.conversationTimeMode === "off" ? "selected" : ""}>本对话不记录</option>
        </select></label>
        <label><span>超过阈值写入记忆</span><select id="threadConversationGapMemoryMode">
          <option value="inherit" ${settings.conversationGapMemoryMode === "inherit" ? "selected" : ""}>继承全局</option>
          <option value="on" ${settings.conversationGapMemoryMode === "on" ? "selected" : ""}>本对话写入</option>
          <option value="off" ${settings.conversationGapMemoryMode === "off" ? "selected" : ""}>本对话不写入</option>
        </select></label>
        <label><span>本对话阈值小时</span><input id="threadConversationGapMemoryHours" type="number" min="0" max="720" step="0.25" value="${Number(settings.conversationGapMemoryHours || 0)}" /></label>
      </div>
      <p>阈值填 0 时使用全局设置。模型会知道当前打开时间和上次结束时间，但是否在意要按角色人设、关系态度和主动性判断。</p>
    </section>
    <section class="followup-list">
      ${sessions.length ? sessions.map(renderConversationSessionItem).join("") : `<p class="history-empty-state">这个对话还没有时间记录。打开并离开聊天后会出现日志。</p>`}
    </section>
  </div>`;
}

function renderThreadContextPanel(info, settings, archive) {
  return `<section id="threadContextPanel" class="settings-panel thread-ops-panel">
    <p class="section-label">Context</p>
    <div class="setting-row">
      <label><span>近期上下文字符</span><input id="threadContextLimit" type="number" min="4000" max="${MAX_CONTEXT_CHARS}" step="1000" value="${Number(settings.contextLimit)}" /></label>
      <label><span>自动压缩阈值</span><input id="threadArchiveLimit" type="number" min="20000" max="${MAX_CONTEXT_CHARS}" step="5000" value="${Number(settings.archiveLimit)}" /></label>
    </div>
    <label class="switch-line"><input id="threadAutoCompress" type="checkbox" ${settings.autoCompress ? "checked" : ""} /><span>达到阈值后自动写入压缩记录</span></label>
    <div class="row-actions">
      <button class="plain-mini" data-action="compact-thread-now" type="button">${icon("sparkles")}立即压缩</button>
      <button class="plain-mini" data-action="clear-thread-archive" type="button">${icon("trash")}清空压缩记录</button>
    </div>
    <label><span>当前对话压缩记录</span><textarea id="threadArchiveSummary" rows="6">${escapeHtml(archive.summary || "")}</textarea></label>
  </section>`;
}

function renderThreadSettingsBody(info, settings, archive) {
  return activeThreadSettingsItem
    ? renderThreadSettingsSubpage(info, settings, archive)
    : renderThreadSettingsHub(info, settings, archive);
}

function renderThreadBackgroundPanel(info) {
  if (!info?.thread) return "";
  const currentBackgroundId = info.thread.backgroundId || info.character?.backgroundId || info.members?.[0]?.backgroundId || "vn-room";
  return `<section id="threadBackgroundPanel" class="settings-panel">
    <div class="panel-head">
      <div><p class="section-label">Thread Background</p><h3>当前对话背景</h3></div>
      <button class="plain-mini" data-action="upload-background" type="button">${icon("upload")}上传</button>
    </div>
    <label class="background-select-line">
      <span>这个对话专属背景</span>
      <select id="threadBackgroundSelect" onchange="window.__setThreadBackground?.(this.value)" oninput="window.__setThreadBackground?.(this.value)">
        ${allBackgrounds().map((background) => `<option value="${escapeHtml(background.id)}" ${currentBackgroundId === background.id ? "selected" : ""}>${escapeHtml(background.name)}</option>`).join("")}
      </select>
    </label>
    <div class="background-grid compact-bg-grid">
      ${allBackgrounds().map((background) => `<button class="background-card ${currentBackgroundId === background.id ? "is-active" : ""}" data-thread-background-card="${escapeHtml(background.id)}" onclick="window.__setThreadBackground?.('${escapeHtml(background.id)}')" type="button">
        <div class="background-preview" style="${backgroundStyle(background)}"></div>
        <strong>${escapeHtml(background.name)} ${currentBackgroundId === background.id ? "✓" : ""}</strong>
      </button>`).join("")}
    </div>
  </section>`;
}

function setActiveThreadBackground(backgroundId) {
  const info = activeThreadInfo();
  if (!info.thread || !backgroundById(backgroundId)) return;
  info.thread.backgroundId = backgroundId;
  info.thread.updatedAt = nowIso();
  saveState();
  render();
  if ($("#threadDialog")?.open) openThreadDialog();
}

function setAppBackground(backgroundId) {
  if (!backgroundById(backgroundId)) return;
  state.settings.ui.backgroundId = backgroundId;
  saveState();
  render();
}

window.__setThreadBackground = setActiveThreadBackground;
window.__setAppBackground = setAppBackground;

function renderChatArchivePanel(character, activeThread) {
  if (!character) return "";
  const chats = chatsForCharacter(character.id);
  return `<section id="threadArchivePanel" class="settings-panel archive-panel">
    <div class="panel-head">
      <div><p class="section-label">聊天存档</p><h3>聊天存档</h3></div>
      <button class="plain-mini" data-create-archive-for="${character.id}" type="button">${icon("plus")}创建新聊天</button>
    </div>
    <div class="archive-list">
      ${chats.map((chat) => renderArchiveManageRow(chat, character, false, chat.id === activeThread.id)).join("")}
    </div>
  </section>`;
}

function renderArchiveManageRow(chat, character, destructive = false, active = false) {
  const last = chat.messages?.[chat.messages.length - 1];
  return `<article class="archive-row ${active ? "is-active" : ""}">
    <button class="archive-main" data-switch-archive="${chat.id}" type="button">
      <strong>${escapeHtml(chat.title || "未命名聊天")}</strong>
      <span>${escapeHtml(last?.content || character.greeting || "暂无消息").slice(0, 74)} · ${formatDate(chat.updatedAt)}</span>
    </button>
    <button class="plain-mini ${destructive ? "danger-mini" : ""}" data-delete-archive="${chat.id}" type="button">${icon("trash")}删除</button>
  </article>`;
}

function messageHistorySpeaker(message, info) {
  if (message.role === "user") return userDisplayName();
  if (message.speakerName) return message.speakerName;
  const speaker = state.characters.find((character) => character.id === message.characterId);
  if (speaker) return speaker.name;
  return info.character?.name || "AI";
}

function normalizeHistorySearch(value) {
  return String(value || "").trim().toLowerCase();
}

function filteredHistoryMessages(info) {
  const query = normalizeHistorySearch(threadHistoryQuery);
  return (info.thread?.messages || [])
    .filter((message) => !message.pending && ["user", "assistant"].includes(message.role))
    .filter((message) => {
      if (!query) return true;
      const haystack = [
        message.content,
        messageHistorySpeaker(message, info),
        formatHistoryDate(message.createdAt),
        formatTime(message.createdAt)
      ].join(" ").toLowerCase();
      return haystack.includes(query);
    })
    .sort((a, b) => {
      const diff = timeValue(a.createdAt) - timeValue(b.createdAt);
      return threadHistorySort === "asc" ? diff : -diff;
    });
}

function groupHistoryByDate(messages) {
  const groups = [];
  for (const message of messages) {
    const key = formatHistoryDate(message.createdAt);
    let group = groups.find((item) => item.key === key);
    if (!group) {
      group = { key, messages: [] };
      groups.push(group);
    }
    group.messages.push(message);
  }
  return groups;
}

function renderThreadHistoryManager(info) {
  const allCount = (info.thread?.messages || []).filter((message) => !message.pending && ["user", "assistant"].includes(message.role)).length;
  const messages = filteredHistoryMessages(info);
  const groupByDate = state.settings.chat?.historyGroupByDate !== false;
  const groups = groupByDate ? groupHistoryByDate(messages) : [{ key: "全部记录", messages }];
  const background = threadBackground(info.thread, info.character || info.members?.[0] || activeCharacter());
  const title = info.type === "group" ? info.thread?.title || "群聊" : `${info.character?.name || "角色"} · ${info.thread?.title || "私聊"}`;
  return `<section id="threadHistoryPanel" class="settings-panel history-chat-panel">
    <div class="panel-head">
      <div><p class="section-label">History Replay</p><h3>聊天回放</h3></div>
      <span class="mini-label">${escapeHtml(title)}</span>
    </div>
    <div class="history-tools">
      <label><span>搜索当前对话</span><input id="historySearch" value="${escapeHtml(threadHistoryQuery)}" placeholder="关键词 / 角色 / 日期" /></label>
      <label><span>日期排列</span><select id="historySort">
        <option value="desc" ${threadHistorySort === "desc" ? "selected" : ""}>新到旧</option>
        <option value="asc" ${threadHistorySort === "asc" ? "selected" : ""}>旧到新</option>
      </select></label>
    </div>
    <div class="history-summary">
      <span>${messages.length} / ${allCount} 条</span>
      <span>${groupByDate ? `${groups.length} 天` : "未分组"}</span>
    </div>
    <div class="history-chat-window" style="${backgroundStyle(background)}">
      <div class="history-timeline">
        ${messages.length ? groups.map((group) => renderHistoryDateGroup(group, info, groupByDate)).join("") : `<p class="history-empty-state">没有匹配的聊天记录。</p>`}
      </div>
    </div>
  </section>`;
}

function renderHistoryDateGroup(group, info, allowDateDelete = true) {
  return `<div class="history-day">
    <div class="date-divider history-date-divider"><span>${escapeHtml(group.key)}</span></div>
    ${allowDateDelete ? `<div class="history-day-actions"><button class="plain-mini danger-mini" data-delete-history-date="${escapeHtml(group.key)}" type="button">${icon("trash")}删除当天</button></div>` : ""}
    ${group.messages.map((message) => renderHistoryMessage(message, info)).join("")}
  </div>`;
}

function renderHistoryMessage(message, info) {
  const isUser = message.role === "user";
  const speaker = state.characters.find((character) => character.id === message.characterId) || info.character || info.members?.[0] || activeCharacter();
  const speakerName = !isUser && info.type === "group"
    ? `<strong class="speaker-name">${escapeHtml(message.speakerName || speaker.name || "角色")}</strong>`
    : "";
  const avatar = isUser ? "" : `<span class="chat-avatar history-avatar"><img src="${avatarImg(speaker)}" alt="" /></span>`;
  const attachment = message.attachment?.type === "image" && message.attachment.dataUrl
    ? `<button class="bubble-attachment-button" data-open-message-image="${escapeHtml(message.id)}" type="button" aria-label="预览图片"><img class="bubble-attachment" src="${message.attachment.dataUrl}" alt="聊天截图" /></button>`
    : "";
  const forwarded = forwardedMessagePayload(message);
  const forwardedCard = renderForwardedCard(message, forwarded);
  const displayText = forwardedDisplayText(message, forwarded);
  const quote = message.replyTo
    ? `<div class="quote-block"><strong>${escapeHtml(message.replyTo.speaker || "引用")}</strong><span>${escapeHtml(message.replyTo.content || "").slice(0, 120)}</span></div>`
    : "";
  const star = message.starred ? `<span class="message-star">${icon("bookmark")}</span>` : "";
  return `<article class="message-row history-message ${isUser ? "user" : "assistant"}" data-history-message-id="${escapeHtml(message.id)}">
    ${avatar}
    <div class="message-stack">
      ${speakerName}
      <div class="bubble">${star}${quote}${attachment}${forwardedCard}${displayText ? `<p>${escapeHtml(displayText)}</p>` : ""}<time>${formatTime(message.createdAt)}</time></div>
      <div class="history-bubble-actions">
        <button class="plain-mini" data-jump-message="${escapeHtml(message.id)}" type="button">${icon("search")}定位</button>
        <button class="plain-mini danger-mini" data-delete-history-message="${escapeHtml(message.id)}" type="button" aria-label="删除这条记录">${icon("trash")}删除</button>
      </div>
    </div>
  </article>`;
}

function renderGroupScopedMemoryEditor(group, members) {
  const advanced = advancedMemory();
  const groupMemory = groupScopedMemory(group.id);
  return `
    <section class="settings-panel">
      <p class="section-label">群聊记忆</p>
      <label><span>全局关于我的关键记录</span><textarea id="advancedUserMemory" rows="4">${escapeHtml(advanced.user || "")}</textarea></label>
      <label><span>这个群的共同回忆</span><textarea data-group-memory="${group.id}" data-memory-key="shared" rows="5">${escapeHtml(groupMemory.shared || "")}</textarea></label>
      <label><span>这个群里关于我的记录</span><textarea data-group-memory="${group.id}" data-memory-key="user" rows="4">${escapeHtml(groupMemory.user || "")}</textarea></label>
    </section>
    ${members.map((member) => renderGroupMemberMemoryEditor(group.id, member)).join("")}
  `;
}

function renderGroupMemberMemoryEditor(groupId, character) {
  const note = groupScopedMemberMemory(groupId, character.id);
  return `<section class="settings-panel">
    <p class="section-label">${escapeHtml(character.name)} 在此群聊</p>
    <label><span>${escapeHtml(character.name)} 在这个群里的关系变化</span><textarea data-group-member-memory="${groupId}" data-character-id="${character.id}" data-memory-key="relationship" rows="4">${escapeHtml(note.relationship || "")}</textarea></label>
    <label><span>${escapeHtml(character.name)} 在这个群里的故事</span><textarea data-group-member-memory="${groupId}" data-character-id="${character.id}" data-memory-key="story" rows="4">${escapeHtml(note.story || "")}</textarea></label>
    <label><span>${escapeHtml(character.name)} 在这个群需要记住的事实</span><textarea data-group-member-memory="${groupId}" data-character-id="${character.id}" data-memory-key="keyFacts" rows="4">${escapeHtml(note.keyFacts || "")}</textarea></label>
  </section>`;
}

function renderSingleScopedMemoryEditor(character) {
  if (!character) return "";
  const advanced = advancedMemory();
  const singleMemory = singleScopedMemory(character.id);
  const relatedGroups = groupScopedMemoriesForCharacter(character.id);
  return `
    <section class="settings-panel">
      <p class="section-label">私聊记忆</p>
      <label><span>全局关于我的关键记录</span><textarea id="advancedUserMemory" rows="4">${escapeHtml(advanced.user || "")}</textarea></label>
      <label><span>我和 ${escapeHtml(character.name)} 的私聊故事</span><textarea data-single-memory="${character.id}" data-memory-key="userStory" rows="5">${escapeHtml(singleMemory.userStory || "")}</textarea></label>
      <label><span>${escapeHtml(character.name)} 的私聊关键备忘</span><textarea data-single-memory="${character.id}" data-memory-key="keyFacts" rows="4">${escapeHtml(singleMemory.keyFacts || "")}</textarea></label>
    </section>
    ${relatedGroups.map(({ group, memory, member }) => renderRelatedGroupMemoryPreview(group, character.id, memory, member)).join("")}
  `;
}

function renderRelatedGroupMemoryPreview(group, characterId, memory, member) {
  return `<section class="settings-panel">
    <p class="section-label">${escapeHtml(group.title || "群聊")} 记忆</p>
    <label><span>这个群的共同回忆</span><textarea data-group-memory="${group.id}" data-memory-key="shared" rows="4">${escapeHtml(memory.shared || "")}</textarea></label>
    <label><span>这个群里关于我的记录</span><textarea data-group-memory="${group.id}" data-memory-key="user" rows="3">${escapeHtml(memory.user || "")}</textarea></label>
    <label><span>她在这个群里的关系变化</span><textarea data-group-member-memory="${group.id}" data-character-id="${characterId}" data-memory-key="relationship" rows="3">${escapeHtml(member.relationship || "")}</textarea></label>
    <label><span>她在这个群里的故事</span><textarea data-group-member-memory="${group.id}" data-character-id="${characterId}" data-memory-key="story" rows="4">${escapeHtml(member.story || "")}</textarea></label>
    <label><span>她在这个群需要记住的事实</span><textarea data-group-member-memory="${group.id}" data-character-id="${characterId}" data-memory-key="keyFacts" rows="3">${escapeHtml(member.keyFacts || "")}</textarea></label>
  </section>`;
}

function bindThreadDialogInputs(info) {
  $$("[data-thread-settings-item]", $("#threadSettingsBody")).forEach((button) => {
    button.addEventListener("click", (event) => {
      activeThreadSettingsItem = event.currentTarget.dataset.threadSettingsItem;
      refreshThreadDialog(info);
    });
  });
  $("[data-thread-settings-back]", $("#threadSettingsBody"))?.addEventListener("click", () => {
    activeThreadSettingsItem = "";
    refreshThreadDialog(info);
  });
  $("#threadContextLimit")?.addEventListener("input", (event) => {
    threadSettings(info.thread, info.type).contextLimit = Math.min(MAX_CONTEXT_CHARS, Math.max(4000, Number(event.target.value) || DEFAULT_THREAD_CONTEXT_CHARS));
    saveState();
  });
  $("#threadArchiveLimit")?.addEventListener("input", (event) => {
    threadSettings(info.thread, info.type).archiveLimit = Math.min(MAX_CONTEXT_CHARS, Math.max(20000, Number(event.target.value) || DEFAULT_ARCHIVE_LIMIT_CHARS));
    saveState();
  });
  $("#threadAutoCompress")?.addEventListener("input", (event) => {
    threadSettings(info.thread, info.type).autoCompress = event.target.checked;
    saveState();
  });
  $("#threadArchiveSummary")?.addEventListener("input", (event) => {
    threadArchive(info.thread).summary = clampMemoryText(event.target.value, threadSettings(info.thread, info.type).archiveLimit);
    threadArchive(info.thread).updatedAt = nowIso();
    saveState();
  });
  $("#threadModelInstruction")?.addEventListener("input", (event) => {
    threadSettings(info.thread, info.type).modelInstruction = clampMemoryText(event.target.value, 3000);
    info.thread.updatedAt = nowIso();
    saveState();
  });
  $("#threadIdleCompanionMode")?.addEventListener("change", (event) => {
    threadSettings(info.thread, info.type).idleCompanionMode = event.target.value;
    info.thread.updatedAt = nowIso();
    clearCompanionPulseTimer();
    saveState();
    refreshThreadDialog(info);
  });
  $("#threadDailyIdleLimitMode")?.addEventListener("change", (event) => {
    threadSettings(info.thread, info.type).dailyIdleLimitMode = event.target.value;
    info.thread.updatedAt = nowIso();
    clearCompanionPulseTimer();
    saveState();
    refreshThreadDialog(info);
  });
  $("#threadDailyIdleLimit")?.addEventListener("input", (event) => {
    threadSettings(info.thread, info.type).dailyIdleLimit = Math.min(10000, Math.max(1, Number(event.target.value) || 10));
    info.thread.updatedAt = nowIso();
    saveState();
  });
  $("#threadConversationTimeMode")?.addEventListener("change", (event) => {
    threadSettings(info.thread, info.type).conversationTimeMode = event.target.value;
    info.thread.updatedAt = nowIso();
    saveState();
    syncConversationSession();
    refreshThreadDialog(info);
  });
  $("#threadConversationGapMemoryMode")?.addEventListener("change", (event) => {
    threadSettings(info.thread, info.type).conversationGapMemoryMode = event.target.value;
    info.thread.updatedAt = nowIso();
    saveState();
    refreshThreadDialog(info);
  });
  $("#threadConversationGapMemoryHours")?.addEventListener("input", (event) => {
    threadSettings(info.thread, info.type).conversationGapMemoryHours = Math.min(720, Math.max(0, Number(event.target.value) || 0));
    info.thread.updatedAt = nowIso();
    saveState();
  });
  $("#advancedUserMemory")?.addEventListener("input", (event) => {
    advancedMemory().user = clampMemoryText(event.target.value, ADVANCED_MEMORY_LIMIT_CHARS);
    saveState();
  });
  $$("[data-group-memory]", $("#threadSettingsBody")).forEach((textarea) => {
    textarea.addEventListener("input", (event) => {
      const note = groupScopedMemory(event.target.dataset.groupMemory);
      note[event.target.dataset.memoryKey] = clampMemoryText(event.target.value, ADVANCED_MEMORY_LIMIT_CHARS);
      note.updatedAt = nowIso();
      saveState();
    });
  });
  $$("[data-group-member-memory]", $("#threadSettingsBody")).forEach((textarea) => {
    textarea.addEventListener("input", (event) => {
      const note = groupScopedMemberMemory(event.target.dataset.groupMemberMemory, event.target.dataset.characterId);
      note[event.target.dataset.memoryKey] = clampMemoryText(event.target.value, ADVANCED_MEMORY_LIMIT_CHARS);
      groupScopedMemory(event.target.dataset.groupMemberMemory).updatedAt = nowIso();
      saveState();
    });
  });
  $$("[data-single-memory]", $("#threadSettingsBody")).forEach((textarea) => {
    textarea.addEventListener("input", (event) => {
      const note = singleScopedMemory(event.target.dataset.singleMemory);
      note[event.target.dataset.memoryKey] = clampMemoryText(event.target.value, ADVANCED_MEMORY_LIMIT_CHARS);
      note.updatedAt = nowIso();
      saveState();
    });
  });
  $$("[data-thread-background-card]", $("#threadSettingsBody")).forEach((button) => {
    const chooseBackground = (event) => {
      event.preventDefault();
      event.stopPropagation();
      setActiveThreadBackground(event.currentTarget.dataset.threadBackgroundCard);
    };
    button.addEventListener("click", chooseBackground);
    button.addEventListener("pointerup", chooseBackground);
  });
  $("#threadBackgroundSelect")?.addEventListener("change", (event) => {
    setActiveThreadBackground(event.target.value);
  });
  $("#historySearch")?.addEventListener("input", (event) => {
    threadHistoryQuery = event.target.value;
    refreshThreadDialog(info);
  });
  $("#historySort")?.addEventListener("change", (event) => {
    threadHistorySort = event.target.value === "asc" ? "asc" : "desc";
    refreshThreadDialog(info);
  });
}

function refreshThreadDialog(info = activeThreadInfo()) {
  const settings = threadSettings(info.thread, info.type);
  const archive = threadArchive(info.thread);
  $("#threadDialogTitle").textContent = info.type === "group"
    ? info.thread.title || "群聊"
    : `${info.character?.name || "角色"} · ${info.thread.title || "私聊"}`;
  $("#threadSettingsBody").innerHTML = renderThreadSettingsBody(info, settings, archive);
  bindThreadDialogInputs(info);
  enhanceTextareaExpanders($("#threadDialog"));
}

function switchChatArchive(chatId) {
  const chat = state.chats.find((item) => item.id === chatId);
  if (!chat) return;
  state.activeCharacterId = chat.characterId;
  state.activeChatId = chat.id;
  state.currentThreadType = "single";
  saveState();
  render();
  if ($("#threadDialog")?.open) openThreadDialog();
}

function createArchiveForCharacter(characterId, openNow = true) {
  const chat = createChatForCharacter(characterId);
  if (openNow) {
    state.activeCharacterId = characterId;
    state.activeChatId = chat.id;
    state.currentThreadType = "single";
    state.currentView = "chat";
  }
  threadCardActionCharacterId = "";
  deleteArchiveCharacterId = "";
  render();
  if ($("#threadDialog")?.open && openNow) openThreadDialog();
}

function togglePinCharacter(characterId) {
  const character = state.characters.find((item) => item.id === characterId);
  if (!character) return;
  character.pinnedAt = character.pinnedAt ? "" : nowIso();
  threadCardActionCharacterId = "";
  saveState();
  render();
}

function toggleMuteCharacter(characterId) {
  const character = state.characters.find((item) => item.id === characterId);
  if (!character) return;
  character.muted = !character.muted;
  threadCardActionCharacterId = "";
  saveState();
  render();
}

function toggleUnreadCharacter(characterId) {
  const chats = chatsForCharacter(characterId);
  const hasUnread = chats.some((chat) => unreadCount(chat));
  const readAt = hasUnread ? nowIso() : new Date(Date.now() - 60 * 1000).toISOString();
  for (const chat of chats) chat.readAt = readAt;
  threadCardActionCharacterId = "";
  saveState();
  render();
}

function toggleMuteGroup(groupId) {
  const group = state.groups.find((item) => item.id === groupId);
  if (!group) return;
  group.muted = !group.muted;
  saveState();
  render();
}

function toggleUnreadGroup(groupId) {
  const group = state.groups.find((item) => item.id === groupId);
  if (!group) return;
  group.readAt = unreadCount(group) ? nowIso() : new Date(Date.now() - 60 * 1000).toISOString();
  saveState();
  render();
}

function deleteArchive(chatId) {
  const chat = state.chats.find((item) => item.id === chatId);
  if (!chat) return;
  const characterId = chat.characterId;
  const chats = chatsForCharacter(characterId);
  if (!confirm(`删除「${chat.title || "未命名聊天"}」这份聊天记录？角色记忆会保留。`)) return;
  state.chats = state.chats.filter((item) => item.id !== chatId);
  if (!state.chats.some((item) => item.characterId === characterId)) {
    createChatForCharacter(characterId, state, false);
  }
  if (state.activeChatId === chatId) {
    state.activeChatId = latestChatForCharacter(characterId).id;
    state.activeCharacterId = characterId;
  }
  deleteArchiveCharacterId = chats.length <= 1 ? "" : deleteArchiveCharacterId;
  saveState();
  render();
  if ($("#threadDialog")?.open) openThreadDialog();
}

function deleteAllArchivesForCharacter(characterId) {
  const character = state.characters.find((item) => item.id === characterId);
  if (!character) return;
  const count = chatsForCharacter(characterId).length;
  if (!confirm(`删除「${character.name}」的全部 ${count} 个聊天存档？角色记忆会保留。`)) return;
  state.chats = state.chats.filter((chat) => chat.characterId !== characterId);
  const chat = createChatForCharacter(characterId, state, false);
  if (state.activeCharacterId === characterId) state.activeChatId = chat.id;
  deleteArchiveCharacterId = "";
  threadCardActionCharacterId = "";
  saveState();
  render();
  if ($("#threadDialog")?.open) openThreadDialog();
}

function resetThreadArchiveAfterHistoryDelete(thread) {
  if (!thread) return;
  thread.archive = defaultArchiveState();
}

function deleteHistoryMessage(messageId) {
  const info = activeThreadInfo();
  if (state.settings.chat?.historyConfirmDelete !== false && !confirm("删除这条聊天记录？")) return;
  const before = info.thread.messages.length;
  info.thread.messages = (info.thread.messages || []).filter((message) => message.id !== messageId);
  if (info.thread.messages.length === before) return;
  info.thread.updatedAt = nowIso();
  resetThreadArchiveAfterHistoryDelete(info.thread);
  saveState();
  render();
  openThreadDialog();
  toast("已删除这条聊天记录。");
}

function deleteHistoryDate(dateKey) {
  const info = activeThreadInfo();
  const targets = (info.thread.messages || []).filter((message) => (
    !message.pending &&
    ["user", "assistant"].includes(message.role) &&
    formatHistoryDate(message.createdAt) === dateKey
  ));
  if (!targets.length) return;
  if (state.settings.chat?.historyConfirmDelete !== false && !confirm(`删除 ${dateKey} 的 ${targets.length} 条聊天记录？`)) return;
  const targetIds = new Set(targets.map((message) => message.id));
  info.thread.messages = (info.thread.messages || []).filter((message) => !targetIds.has(message.id));
  info.thread.updatedAt = nowIso();
  resetThreadArchiveAfterHistoryDelete(info.thread);
  saveState();
  render();
  openThreadDialog();
  toast("已删除当天聊天记录。");
}

function clearCurrentThreadMessages() {
  const info = activeThreadInfo();
  const count = threadMessageCount(info.thread);
  if (!count) {
    toast("当前对话没有可清理的聊天记录。");
    return;
  }
  const title = info.type === "group" ? info.thread.title || "群聊" : `${info.character?.name || "角色"} · ${info.thread.title || "私聊"}`;
  if (!confirm(`清空「${title}」里的 ${count} 条聊天记录？角色记忆和群回忆会保留。`)) return;
  info.thread.messages = (info.thread.messages || []).filter((message) => !["user", "assistant"].includes(message.role));
  info.thread.updatedAt = nowIso();
  info.thread.readAt = nowIso();
  resetThreadArchiveAfterHistoryDelete(info.thread);
  saveState();
  render();
  openThreadDialog();
  toast("已清空当前聊天记录，记忆未删除。");
}

function compactActiveThreadNow() {
  const info = activeThreadInfo();
  compactThreadIfNeeded(info.thread, info.type, info.character, true);
  saveState();
  refreshThreadDialog(info);
  toast(threadArchive(info.thread).summary ? "已写入压缩记录。" : "当前消息还不够多，暂时不需要压缩。");
}

function clearActiveThreadArchive() {
  const info = activeThreadInfo();
  info.thread.archive = defaultArchiveState();
  saveState();
  refreshThreadDialog(info);
  toast("当前对话压缩记录已清空。");
}

function selectCharacter(characterId, nextView = null) {
  if (!state.characters.some((character) => character.id === characterId)) {
    openCharacterDialog();
    return;
  }
  if (nextView === "chat") setChatReturnViewFromCurrent();
  state.activeCharacterId = characterId;
  state.activeChatId = chatsForCharacter(characterId)[0]?.id || createChatForCharacter(characterId, state, true)?.id || "";
  state.currentThreadType = "single";
  state.chatMode = "single";
  if (nextView) state.currentView = nextView;
  render();
}

function createChatForCharacter(characterId, targetState = state, shouldSave = true) {
  const character = targetState.characters.find((item) => item.id === characterId) || targetState.characters[0];
  if (!character) return null;
  const time = nowIso();
  const chat = {
    id: uid("chat"),
    characterId: character.id,
    title: `Chapter ${String(chatsForCharacter(character.id).length + 1).padStart(2, "0")} · 新存档`,
    createdAt: time,
    updatedAt: time,
    readAt: time,
    backgroundId: character.backgroundId || "vn-room",
    settings: defaultThreadSettings("single"),
    archive: defaultArchiveState(),
    messages: [{ id: uid("msg"), role: "assistant", content: character.greeting || `你好，我是 ${character.name}。`, createdAt: time }]
  };
  targetState.chats.push(chat);
  if (shouldSave) saveState();
  return chat;
}

function createNewChat() {
  if (!activeCharacter()) {
    openCharacterDialog();
    return;
  }
  setChatReturnViewFromCurrent();
  const chat = createChatForCharacter(state.activeCharacterId);
  if (!chat) return;
  state.activeChatId = chat.id;
  state.currentThreadType = "single";
  state.chatMode = "single";
  state.currentView = "chat";
  render();
}

function createGroupFromMembers(memberIds, title = "新群聊", topic = "") {
  const time = nowIso();
  const members = [...new Set(memberIds)].filter((id) => state.characters.some((character) => character.id === id));
  const group = {
    id: uid("group"),
    title: title.trim() || "新群聊",
    topic: topic.trim() || "群内角色会按各自人设联动接话。",
    memberIds: members,
    createdAt: time,
    updatedAt: time,
    readAt: time,
    backgroundId: state.characters.find((character) => character.id === members[0])?.backgroundId || "vn-room",
    settings: defaultThreadSettings("group"),
    archive: defaultArchiveState(),
    messages: [
      {
        id: uid("msg"),
        role: "assistant",
        characterId: members[0],
        speakerName: state.characters.find((character) => character.id === members[0])?.name || "AI",
        content: "群聊已创建。你发一句话，我会按群成员的人设轮流接话。",
        createdAt: time
      }
    ]
  };
  state.groups.push(group);
  return group;
}

function openGroupDialog(groupId = null) {
  editingGroupId = groupId;
  const group =
    state.groups.find((item) => item.id === groupId) ||
    {
      title: "放学后新群",
      topic: "让这些角色围绕用户的话题互相补充、吐槽和推进对话。",
      memberIds: state.characters.slice(0, Math.min(3, state.characters.length)).map((character) => character.id)
    };

  $("#groupDialogTitle").textContent = groupId ? "编辑群聊" : "新建群聊";
  $("#groupName").value = group.title || "";
  $("#groupTopic").value = group.topic || "";
  renderGroupMemberPicker(group.memberIds || []);
  $("#groupDialog").showModal();
}

function renderGroupMemberPicker(selectedIds) {
  const selected = new Set(selectedIds);
  $("#groupMemberList").innerHTML = state.characters
    .map((character) => `<label class="member-choice">
      <input type="checkbox" value="${escapeHtml(character.id)}" ${selected.has(character.id) ? "checked" : ""} />
      <span class="chat-avatar"><img src="${avatarImg(character)}" alt="" /></span>
      <strong>${escapeHtml(character.name)}</strong>
      <small>${escapeHtml(character.relationship || "角色")}</small>
    </label>`)
    .join("");
}

function saveGroupFromDialog() {
  const time = nowIso();
  const memberIds = $$("input[type='checkbox']:checked", $("#groupMemberList")).map((input) => input.value);
  if (memberIds.length < 2) {
    toast("群聊至少需要 2 个角色。");
    return;
  }

  const payload = {
    title: $("#groupName").value.trim() || "新群聊",
    topic: $("#groupTopic").value.trim() || "群内角色会按各自人设联动接话。",
    memberIds,
    updatedAt: time
  };

  if (editingGroupId) {
    Object.assign(state.groups.find((item) => item.id === editingGroupId), payload);
    state.activeGroupId = editingGroupId;
  } else {
    const group = createGroupFromMembers(memberIds, payload.title, payload.topic);
    state.activeGroupId = group.id;
  }

  setChatReturnViewFromCurrent();
  state.chatMode = "group";
  state.currentThreadType = "group";
  state.currentView = "chat";
  $("#groupDialog").close();
  render();
}

function openCharacterDialog(characterId = null) {
  editingCharacterId = characterId;
  const fallbackBackground = activeCharacter()?.backgroundId || "vn-room";
  const character =
    state.characters.find((item) => item.id === characterId) ||
    {
      name: "New Heroine",
      relationship: "新角色",
      subtitle: "新的二次元角色卡。",
      tags: ["新角色", "可编辑"],
      persona: "这是一个成年虚拟陪伴角色。她有清晰的性格、边界和说话风格。",
      scenario: "",
      rules: "自然、具体、不过度迎合。默认使用中文。",
      greeting: "你好，我在。",
      avatar: "",
      avatarTone: ["#3d365a", "#ef9aaa"],
      backgroundId: fallbackBackground
    };

  characterDraft = {
    ...JSON.parse(JSON.stringify(character)),
    tags: Array.isArray(character.tags) ? [...character.tags] : [],
    profile: normalizeCharacterProfile(character.profile)
  };
  activeCharacterEditorItem = "";
  draftAvatar = characterDraft.avatar || "";
  renderCharacterEditor();
  $("#characterDialog").showModal();
}

function characterEditorItemTitle(itemId) {
  const titles = {
    basic: "基础资料",
    persona: "人设与开场",
    behavior: "说话与联动",
    boundaries: "偏好与边界",
    media: "头像与声音",
    prompt: "提示模板"
  };
  return titles[itemId] || "";
}

function characterEditorSummary(itemId, draft = characterDraft) {
  const profile = normalizeCharacterProfile(draft?.profile);
  if (itemId === "basic") return `${draft?.relationship || "角色"} · ${(draft?.tags || []).slice(0, 2).join(" / ") || "未填标签"}`;
  if (itemId === "persona") return `${draft?.persona ? "人设已填" : "人设未填"} · ${draft?.greeting ? "有开场白" : "无开场白"}`;
  if (itemId === "behavior") return `${profile.initiativeLevel}% 主动性 · ${profile.groupStyle ? "群聊风格已填" : "群聊风格未填"}`;
  if (itemId === "boundaries") return `${profile.boundaries ? "有边界" : "边界未填"} · ${profile.secrets ? "有秘密规则" : "无秘密规则"}`;
  if (itemId === "media") return `${draft?.avatar ? "头像已设置" : "无头像"} · ${profile.voiceName || "无声线"}`;
  if (itemId === "prompt") return promptTemplateLabel(profile.promptTemplate);
  return "";
}

function promptTemplateLabel(templateId) {
  const labels = {
    balanced: "自然平衡",
    warm: "温柔陪伴",
    concise: "短句克制",
    dramatic: "视觉小说",
    coaching: "监督推进"
  };
  return labels[templateId] || labels.balanced;
}

function renderCharacterEditor() {
  if (!characterDraft) return;
  const title = activeCharacterEditorItem ? characterEditorItemTitle(activeCharacterEditorItem) : (editingCharacterId ? "编辑角色卡" : "新建角色卡");
  $("#characterDialogTitle").textContent = title;
  const body = $("#characterEditorBody");
  body.innerHTML = activeCharacterEditorItem
    ? renderCharacterEditorDetail(activeCharacterEditorItem)
    : renderCharacterEditorIndex();
  bindCharacterEditorInputs();
  enhanceTextareaExpanders($("#characterDialog"));
}

function renderCharacterEditorIndex() {
  const draft = characterDraft;
  const items = [
    { id: "basic", iconName: "card" },
    { id: "persona", iconName: "edit" },
    { id: "behavior", iconName: "sparkles" },
    { id: "boundaries", iconName: "tools" },
    { id: "media", iconName: "image" },
    { id: "prompt", iconName: "memory" }
  ];
  return `<div class="character-editor-stack">
    <section class="character-editor-hero">
      <span class="chat-avatar large"><img src="${avatarImg({ ...draft, avatar: draftAvatar })}" alt="" /></span>
      <div>
        <p class="section-label">角色卡</p>
        <h3>${escapeHtml(draft.name || "New Heroine")}</h3>
        <p>${escapeHtml(draft.subtitle || "新的角色卡。")}</p>
      </div>
    </section>
    <section class="settings-item-list">
      ${items.map((item) => `<button class="settings-item-row" data-character-editor-item="${item.id}" type="button">
        <span class="hub-icon">${icon(item.iconName)}</span>
        <span><strong>${escapeHtml(characterEditorItemTitle(item.id))}</strong><em>${escapeHtml(characterEditorSummary(item.id, draft))}</em></span>
        ${icon("back")}
      </button>`).join("")}
    </section>
  </div>`;
}

function renderCharacterEditorDetail(itemId) {
  const draft = characterDraft;
  const profile = normalizeCharacterProfile(draft.profile);
  const back = `<button class="plain-mini" data-character-editor-back type="button">${icon("back")}返回目录</button>`;
  if (itemId === "basic") {
    return `<div class="character-editor-stack">
      ${back}
      <section class="settings-panel">
        <p class="section-label">基础资料</p>
        <div class="dialog-grid">
          <label><span>名称</span><input data-character-field="name" maxlength="32" value="${escapeHtml(draft.name || "")}" required /></label>
          <label><span>关系</span><input data-character-field="relationship" maxlength="24" value="${escapeHtml(draft.relationship || "")}" placeholder="恋人 / 知己 / 搭子" /></label>
          <label class="full"><span>短描述</span><input data-character-field="subtitle" maxlength="80" value="${escapeHtml(draft.subtitle || "")}" /></label>
          <label class="full"><span>性格标签，逗号分隔</span><input data-character-tags maxlength="96" value="${escapeHtml((draft.tags || []).join("，"))}" /></label>
        </div>
      </section>
    </div>`;
  }
  if (itemId === "persona") {
    return `<div class="character-editor-stack">
      ${back}
      <section class="settings-panel">
        <p class="section-label">人设与开场</p>
        <label><span>人设</span><textarea data-character-field="persona" rows="7" required>${escapeHtml(draft.persona || "")}</textarea></label>
        <label><span>场景与长期关系</span><textarea data-character-field="scenario" rows="5">${escapeHtml(draft.scenario || "")}</textarea></label>
        <label><span>回复风格规则</span><textarea data-character-field="rules" rows="5">${escapeHtml(draft.rules || "")}</textarea></label>
        <label><span>开场白</span><textarea data-character-field="greeting" rows="3">${escapeHtml(draft.greeting || "")}</textarea></label>
      </section>
    </div>`;
  }
  if (itemId === "behavior") {
    return `<div class="character-editor-stack">
      ${back}
      <section class="settings-panel">
        <p class="section-label">说话与联动</p>
        <label><span>私聊说话风格</span><textarea data-character-profile-field="speechStyle" rows="4">${escapeHtml(profile.speechStyle)}</textarea></label>
        <label><span>群聊行为风格</span><textarea data-character-profile-field="groupStyle" rows="4">${escapeHtml(profile.groupStyle)}</textarea></label>
        <label><span>关系态度</span><textarea data-character-profile-field="relationshipStance" rows="3">${escapeHtml(profile.relationshipStance)}</textarea></label>
        <label><span>情绪倾向</span><textarea data-character-profile-field="emotionalTendency" rows="3">${escapeHtml(profile.emotionalTendency)}</textarea></label>
        <label><span>主动性 <b id="characterInitiativeValue">${Number(profile.initiativeLevel)}</b>%</span><input data-character-profile-field="initiativeLevel" type="range" min="0" max="100" step="5" value="${Number(profile.initiativeLevel)}" /></label>
      </section>
    </div>`;
  }
  if (itemId === "boundaries") {
    return `<div class="character-editor-stack">
      ${back}
      <section class="settings-panel">
        <p class="section-label">偏好与边界</p>
        <label><span>喜欢与会主动接的话题</span><textarea data-character-profile-field="likes" rows="3">${escapeHtml(profile.likes)}</textarea></label>
        <label><span>不喜欢或容易回避的话题</span><textarea data-character-profile-field="dislikes" rows="3">${escapeHtml(profile.dislikes)}</textarea></label>
        <label><span>边界</span><textarea data-character-profile-field="boundaries" rows="4">${escapeHtml(profile.boundaries)}</textarea></label>
        <label><span>秘密与公开规则</span><textarea data-character-profile-field="secrets" rows="4">${escapeHtml(profile.secrets)}</textarea></label>
        <label><span>私聊/群聊分享倾向</span><select data-character-profile-field="shareTendency">
          <option value="character" ${profile.shareTendency === "character" ? "selected" : ""}>按角色性格判断</option>
          <option value="balanced" ${profile.shareTendency === "balanced" ? "selected" : ""}>平衡</option>
          <option value="private" ${profile.shareTendency === "private" ? "selected" : ""}>更偏私聊</option>
          <option value="group" ${profile.shareTendency === "group" ? "selected" : ""}>更愿意群聊分享</option>
          <option value="reserved" ${profile.shareTendency === "reserved" ? "selected" : ""}>谨慎保留</option>
        </select></label>
      </section>
    </div>`;
  }
  if (itemId === "media") {
    return `<div class="character-editor-stack">
      ${back}
      <section class="settings-panel">
        <div class="character-media-head">
          <span class="chat-avatar large"><img src="${avatarImg({ ...draft, avatar: draftAvatar })}" alt="" /></span>
          <div class="row-actions">
            <button class="solid-mini" data-action="pick-character-avatar" type="button">${icon("upload")}选择头像</button>
            <button class="plain-mini" data-action="clear-character-avatar" type="button">${icon("trash")}清除</button>
          </div>
        </div>
        <div id="avatarLibrary" class="avatar-library"></div>
      </section>
      <section class="settings-panel">
        <p class="section-label">语音与 Live2D</p>
        <label><span>语音供应商</span><input data-character-profile-field="voiceProvider" value="${escapeHtml(profile.voiceProvider)}" placeholder="例如 SiliconFlow / 自定义" /></label>
        <label><span>声线名称</span><input data-character-profile-field="voiceName" value="${escapeHtml(profile.voiceName)}" /></label>
        <label><span>试听文本</span><textarea data-character-profile-field="voiceSampleText" rows="3">${escapeHtml(profile.voiceSampleText)}</textarea></label>
        <div class="row-actions">
          <button class="plain-mini" data-action="test-character-voice" type="button">${icon("voice")}试听角色声线</button>
          <button class="plain-mini" data-action="focus-media-settings" type="button">${icon("settings")}语音总设置</button>
        </div>
        <label><span>Live2D 模型路径</span><input data-character-profile-field="live2dModelPath" value="${escapeHtml(profile.live2dModelPath)}" placeholder="本地模型路径占位" /></label>
        <label><span>动作/表情备注</span><textarea data-character-profile-field="live2dMotion" rows="3">${escapeHtml(profile.live2dMotion)}</textarea></label>
      </section>
    </div>`;
  }
  if (itemId === "prompt") {
    return `<div class="character-editor-stack">
      ${back}
      <section class="settings-panel">
        <p class="section-label">提示模板</p>
        <label><span>默认模板</span><select data-character-profile-field="promptTemplate">
          <option value="balanced" ${profile.promptTemplate === "balanced" ? "selected" : ""}>自然平衡</option>
          <option value="warm" ${profile.promptTemplate === "warm" ? "selected" : ""}>温柔陪伴</option>
          <option value="concise" ${profile.promptTemplate === "concise" ? "selected" : ""}>短句克制</option>
          <option value="dramatic" ${profile.promptTemplate === "dramatic" ? "selected" : ""}>视觉小说</option>
          <option value="coaching" ${profile.promptTemplate === "coaching" ? "selected" : ""}>监督推进</option>
        </select></label>
        ${renderStatusList([
          { label: "私聊", value: profile.speechStyle ? "使用专属风格" : "使用角色规则" },
          { label: "群聊", value: profile.groupStyle ? "使用群聊风格" : "使用角色规则" },
          { label: "主动事件", value: `${Number(profile.initiativeLevel)}%` }
        ])}
        <p>模板会影响私聊、群聊、无限对话和主动事件的提示词。每个对话详情里的专属提示仍然优先作为当前对话补充。</p>
      </section>
    </div>`;
  }
  return `<div class="character-editor-stack">${back}<section class="settings-panel"><p>这个编辑项不存在。</p></section></div>`;
}

function renderAvatarLibrary() {
  const library = $("#avatarLibrary");
  if (!library) return;
  const custom = customPhotoLibrary();
  library.innerHTML = `<p class="section-label">内置头像库</p>
    <div class="avatar-grid">
      ${AVATAR_LIBRARY.map((avatar) => `<button class="avatar-choice ${draftAvatar === avatar.src ? "is-active" : ""}" data-avatar-preset="${avatar.src}" type="button" title="${escapeHtml(avatar.name)}">
        <img src="${avatar.src}" alt="" />
      </button>`).join("")}
    </div>
    <p class="section-label">我的照片库</p>
    <div class="avatar-grid">
      ${custom.length ? custom.map((photo) => `<button class="avatar-choice ${draftAvatar === photo.src ? "is-active" : ""}" data-avatar-preset="${escapeHtml(photo.src)}" type="button" title="${escapeHtml(photo.name)}">
        <img src="${escapeHtml(photo.src)}" alt="" />
      </button>`).join("") : `<p class="empty-history">还没有上传图片。可以点上方“选择头像”或到“我的 - 照片库”上传。</p>`}
    </div>`;
}

function bindCharacterEditorInputs() {
  const body = $("#characterEditorBody");
  if (!body || !characterDraft) return;
  $$("[data-character-field]", body).forEach((input) => {
    input.addEventListener("input", (event) => {
      characterDraft[event.target.dataset.characterField] = event.target.value;
    });
  });
  $("[data-character-tags]", body)?.addEventListener("input", (event) => {
    characterDraft.tags = event.target.value.split(/[，,]/).map((item) => item.trim()).filter(Boolean).slice(0, 8);
  });
  $$("[data-character-profile-field]", body).forEach((input) => {
    const handler = (event) => {
      const key = event.target.dataset.characterProfileField;
      characterDraft.profile = normalizeCharacterProfile(characterDraft.profile);
      characterDraft.profile[key] = event.target.type === "range" ? Number(event.target.value) : event.target.value;
      if (key === "initiativeLevel") $("#characterInitiativeValue").textContent = String(event.target.value);
    };
    input.addEventListener("input", handler);
    input.addEventListener("change", handler);
  });
  renderAvatarLibrary();
}

function saveCharacterFromDialog() {
  const time = nowIso();
  if (!characterDraft) return;
  characterDraft.profile = normalizeCharacterProfile(characterDraft.profile);
  const payload = {
    name: String(characterDraft.name || "").trim() || "New Heroine",
    relationship: String(characterDraft.relationship || "").trim() || "角色",
    subtitle: String(characterDraft.subtitle || "").trim(),
    tags: Array.isArray(characterDraft.tags) ? characterDraft.tags.map((item) => String(item).trim()).filter(Boolean).slice(0, 8) : [],
    persona: String(characterDraft.persona || "").trim(),
    scenario: String(characterDraft.scenario || "").trim(),
    rules: String(characterDraft.rules || "").trim(),
    greeting: String(characterDraft.greeting || "").trim(),
    avatar: draftAvatar,
    profile: characterDraft.profile,
    updatedAt: time
  };
  if (!payload.persona) {
    toast("先填写角色人设。");
    activeCharacterEditorItem = "persona";
    renderCharacterEditor();
    return;
  }

  if (editingCharacterId) {
    Object.assign(state.characters.find((item) => item.id === editingCharacterId), payload);
  } else {
    const character = {
      id: uid("char"),
      ...payload,
      avatarTone: ["#3d365a", "#ef9aaa"],
      backgroundId: activeCharacter().backgroundId,
      createdAt: time
    };
    state.characters.push(character);
    const chat = createChatForCharacter(character.id, state, false);
    setChatReturnViewFromCurrent();
    state.activeCharacterId = character.id;
    state.activeChatId = chat.id;
    state.currentView = "chat";
  }

  $("#characterDialog").close();
  characterDraft = null;
  activeCharacterEditorItem = "";
  render();
}

function characterPromptTemplateText(templateId) {
  const templates = {
    balanced: "整体风格自然、具体、有角色感；在情绪、行动和对话推进之间保持平衡。",
    warm: "优先提供陪伴感和情绪接住，语气柔软，但不要空泛重复安慰。",
    concise: "回复更短、更克制，少铺陈，重点回应用户刚才真正表达的内容。",
    dramatic: "可以使用更强的视觉小说式动作、停顿和场景感，但仍只输出当前角色一人的自然消息。",
    coaching: "更偏监督和推进，给出清晰下一步，但不要命令或羞辱用户。"
  };
  return templates[templateId] || templates.balanced;
}

function characterProfilePrompt(character, context = {}) {
  const profile = characterProfile(character);
  const lines = [
    `角色提示模板：${characterPromptTemplateText(profile.promptTemplate)}`,
    profile.speechStyle ? `私聊说话风格：${profile.speechStyle}` : "",
    context.type === "group" && profile.groupStyle ? `群聊行为风格：${profile.groupStyle}` : "",
    profile.relationshipStance ? `关系态度：${profile.relationshipStance}` : "",
    profile.emotionalTendency ? `情绪倾向：${profile.emotionalTendency}` : "",
    profile.likes ? `容易主动接住的话题：${profile.likes}` : "",
    profile.dislikes ? `不喜欢或需要回避的话题：${profile.dislikes}` : "",
    profile.boundaries ? `角色边界：${profile.boundaries}` : "",
    profile.secrets ? `秘密与公开规则：${profile.secrets}` : "",
    `主动性：${Number(profile.initiativeLevel)}%。这会影响是否主动私聊、跟进、分享到群，但仍需符合上下文。`,
    `分享倾向：${profile.shareTendency === "private" ? "更偏私聊" : profile.shareTendency === "group" ? "更愿意群聊分享" : profile.shareTendency === "reserved" ? "谨慎保留" : "按角色性格判断"}。`,
    profile.voiceName ? `声线设定：${profile.voiceProvider ? `${profile.voiceProvider} / ` : ""}${profile.voiceName}` : "",
    profile.live2dModelPath ? `Live2D 显示备注：${profile.live2dModelPath}${profile.live2dMotion ? `；${profile.live2dMotion}` : ""}` : ""
  ].filter(Boolean);
  return lines.length ? lines.join("\n") : "";
}

function deleteCharacter(characterId) {
  if (state.characters.length <= 1) {
    toast("至少保留一个角色卡。");
    return;
  }
  const character = state.characters.find((item) => item.id === characterId);
  if (!character || !confirm(`删除角色卡「${character.name}」及其全部对话？`)) return;
  state.characters = state.characters.filter((item) => item.id !== characterId);
  state.chats = state.chats.filter((chat) => chat.characterId !== characterId);
  state.groups = normalizeGroups(
    state.groups.map((group) => ({ ...group, memberIds: (group.memberIds || []).filter((id) => id !== characterId) })),
    state.characters
  );
  if (!state.groups.some((group) => group.id === state.activeGroupId)) {
    state.activeGroupId = state.groups[0]?.id || null;
  }
  if (state.activeCharacterId === characterId) {
    state.activeCharacterId = state.characters[0].id;
    state.activeChatId = chatsForCharacter()[0]?.id || createChatForCharacter(state.activeCharacterId).id;
  }
  render();
}

function buildInstructions(character, context = {}) {
  const memory = memoryPromptFor(context.type || "single", context.threadId || "", character.id);
  const threadExtra = threadSpecificInstruction(context);
  return [
    `你正在扮演一个名为「${character.name}」的成年二次元虚拟陪伴角色。`,
    `关系定位：${character.relationship || "虚拟陪伴角色"}。`,
    userIdentityPrompt(),
    `角色人设：${character.persona || "未填写。"}。`,
    `场景与长期记忆：${character.scenario || "未填写。"}。`,
    characterProfilePrompt(character, context),
    memory ? `可继承记忆：\n${memory}` : "",
    conversationTimePromptFor(context),
    threadExtra ? `当前对话专属补充提示：${threadExtra}` : "",
    `回复风格规则：${character.rules || "自然、具体、尊重边界。"}。`,
    `全局补充：${state.settings.extraInstruction || "无"}。`,
    `输出格式：只输出「${character.name}」这一位角色的自然回复正文；不要加角色名前缀；不要替用户本人或其他角色说话。`,
    assistantMessageStylePrompt(),
    "行动感规则：如果用户明确让你去群里说、告诉大家、稍后单独找他，回复要像真的准备行动；不要只写空泛承诺。系统会根据你的回复和用户意图把相关内容同步到群聊或私聊。",
    "边界：你是 AI 角色，不声称自己是真实人类；不诱导依赖；不输出露骨色情内容；遇到自伤、违法、医疗、法律、金融等高风险内容时，保持支持性并建议寻求专业帮助。"
  ].filter(Boolean).join("\n\n");
}

function buildGroupInstructions(character, group, options = {}) {
  const roster = groupMembers(group)
    .map((member) => `- ${member.name}：${member.relationship || "角色"}；${member.subtitle || "无短描述"}`)
    .join("\n");
  return [
    buildInstructions(character, { type: "group", threadId: group.id }),
    `当前是群聊「${group.title || "未命名群聊"}」。`,
    `群主题：${group.topic || "围绕用户的话题自然群聊。"}。`,
    `群成员只包含以下角色，用户本人不在群成员名单内：\n${roster}`,
    `消息归属规则：上下文里的【${userMessageLabel()}】是用户本人发言；【角色｜名字】才是角色发言。不要把用户本人说的话归属给任何角色。`,
    `当前轮到「${character.name}」发言。只输出「${character.name}」这一位角色的回复，不要替其他成员说话，不要加角色名前缀。若用户刚才点名了你，你必须直接回应点名内容；若用户点名别人，你只能接在自己被安排发言的语境里，不要抢话。`,
    "禁止输出多人剧本格式，禁止写“其他角色名：台词”。如果要回应别人，只能转述或接话，不能替对方发言。",
    options.autonomous
      ? "这是无限对话模式中的自发发言：你需要自然接上上一位角色或用户留下的话题，不要等待用户提问。"
      : "要读懂前面角色刚说过的话，允许接梗、补充、轻微反驳、安慰或推进话题；回复长度控制在一条自然消息的长度。"
  ].join("\n\n");
}

function formatMessageForArchive(message, type = "single", character = null) {
  if (type === "group") return formatGroupMessageForModel(message);
  return formatSingleMessageForModel(message, character);
}

function filteredThreadMessages(thread) {
  return (thread.messages || []).filter((message) => !message.pending && ["user", "assistant"].includes(message.role));
}

function compactThreadIfNeeded(thread, type = "single", character = null, force = false) {
  if (!thread) return;
  const settings = threadSettings(thread, type);
  if (!settings.autoCompress && !force) return;
  const archive = threadArchive(thread);
  const source = filteredThreadMessages(thread);
  const formatted = source.map((message) => formatMessageForArchive(message, type, character));
  const fullText = formatted.join("\n");
  if (!force && fullText.length <= settings.archiveLimit) return;
  if (source.length < 8) return;

  let keepChars = 0;
  let keepFrom = source.length;
  const targetKeep = Math.max(settings.contextLimit, 12_000);
  for (let i = formatted.length - 1; i >= 0; i -= 1) {
    keepChars += formatted[i].length;
    keepFrom = i;
    if (keepChars >= targetKeep) break;
  }

  let compressTo = Math.max(0, keepFrom);
  if (force && compressTo <= archive.compressedUntil) {
    compressTo = Math.floor((source.length + archive.compressedUntil) / 2);
  }
  if (compressTo <= archive.compressedUntil) return;
  const chunk = formatted.slice(archive.compressedUntil, compressTo);
  if (!chunk.length) return;
  const record = buildArchiveRecord(chunk, type);
  archive.summary = clampMemoryText(`${archive.summary || ""}\n${record}`, settings.archiveLimit);
  archive.compressedUntil = compressTo;
  archive.updatedAt = nowIso();
}

function buildArchiveRecord(lines, type) {
  const title = type === "group" ? "群聊早期压缩记录" : "私聊早期压缩记录";
  const joined = lines.join(" / ").replace(/\s+/g, " ");
  const first = joined.slice(0, 520);
  const tail = joined.length > 520 ? joined.slice(-520) : "";
  const userLines = lines.filter((line) => line.includes("用户本人")).slice(-5).join(" / ");
  const roleLines = lines.filter((line) => line.includes("【角色｜")).slice(-6).join(" / ");
  return [
    `${formatDate(nowIso())}｜${title}｜共 ${lines.length} 条。`,
    userLines ? `用户相关：${userLines.slice(0, 700)}` : "",
    roleLines ? `角色互动：${roleLines.slice(0, 700)}` : "",
    `摘要片段：${first}${tail ? ` ... ${tail}` : ""}`
  ].filter(Boolean).join("\n");
}

function collectContextMessages(chat) {
  const character = state.characters.find((item) => item.id === chat.characterId) || activeCharacter();
  compactThreadIfNeeded(chat, "single", character);
  const settings = threadSettings(chat, "single");
  const archive = threadArchive(chat);
  const limit = Math.min(MAX_CONTEXT_CHARS, Number(settings.contextLimit || DEFAULT_THREAD_CONTEXT_CHARS));
  const source = filteredThreadMessages(chat).slice(archive.compressedUntil);
  const selected = [];
  let used = 0;
  for (let i = source.length - 1; i >= 0; i -= 1) {
    const content = formatSingleMessageForModel(source[i], character);
    if (selected.length && used + content.length > limit) break;
    selected.unshift({ role: source[i].role, content: content.slice(0, limit) });
    used += content.length;
    if (used >= limit) break;
  }
  return selected;
}

function formatSingleMessageForModel(message, character) {
  const quote = message.replyTo ? `\n引用回复：${message.replyTo.speaker || "未知"}｜${message.replyTo.content || ""}` : "";
  const forwarded = forwardedModelText(message);
  const content = forwarded ? `${message.content || "转发消息"}\n${forwarded}` : message.content;
  if (message.role === "user") return `${formatUserMessageForModel(content)}${quote}`;
  return `【角色｜${character?.name || "AI"}】${content || ""}${quote}`;
}

function collectGroupContextMessages(group) {
  compactThreadIfNeeded(group, "group");
  const settings = threadSettings(group, "group");
  const archive = threadArchive(group);
  const limit = Math.min(MAX_CONTEXT_CHARS, Number(settings.contextLimit || DEFAULT_GROUP_CONTEXT_CHARS));
  const source = filteredThreadMessages(group).slice(archive.compressedUntil);
  const selected = [];
  let used = 0;
  for (let i = source.length - 1; i >= 0; i -= 1) {
    const content = formatGroupMessageForModel(source[i]);
    if (selected.length && used + content.length > limit) break;
    selected.unshift({ role: source[i].role, content: content.slice(0, limit) });
    used += content.length;
    if (used >= limit) break;
  }
  return selected;
}

function formatUserMessageForModel(content) {
  if (state.settings.chat?.treatParenthesesAsAction === false) return `【${userMessageLabel()}】${String(content || "").trim()}`;
  const parsed = parseUserUtterance(content);
  if (!parsed.actions.length) return `【${userMessageLabel()}】${parsed.speech || ""}`;
  return [
    `【${userMessageLabel()}】`,
    ...parsed.actions.map((action) => `用户动作：${action}`),
    parsed.speech ? `用户说：${parsed.speech}` : ""
  ].filter(Boolean).join("\n");
}

function parseUserUtterance(content) {
  const text = String(content || "").trim();
  const actions = [];
  let speech = "";
  let lastIndex = 0;
  const pattern = /[（(]([^（）()]{1,240})[）)]/g;
  let match;
  while ((match = pattern.exec(text))) {
    speech += text.slice(lastIndex, match.index);
    const action = match[1].trim();
    if (action) actions.push(action);
    lastIndex = match.index + match[0].length;
  }
  speech += text.slice(lastIndex);
  return {
    actions,
    speech: speech.replace(/\s+/g, " ").trim()
  };
}

function formatGroupMessageForModel(message) {
  const quote = message.replyTo ? `\n引用回复：${message.replyTo.speaker || "未知"}｜${message.replyTo.content || ""}` : "";
  const forwarded = forwardedModelText(message);
  const content = forwarded ? `${message.content || "转发消息"}\n${forwarded}` : message.content;
  if (message.role === "user") return `${formatUserMessageForModel(content)}${quote}`;
  const speaker =
    message.speakerName ||
    state.characters.find((character) => character.id === message.characterId)?.name ||
    "AI";
  return `【角色｜${speaker}】${content || ""}${quote}`;
}

function assistantMessageStyleLabel(style = state.settings.chat?.assistantMessageStyle) {
  const labels = {
    single: "完整一条",
    multi: "多段连续",
    dialogueAction: "话语/动作拆开",
    actionFirst: "动作先行"
  };
  return labels[style] || labels.multi;
}

function assistantMessageStylePrompt() {
  const style = state.settings.chat?.assistantMessageStyle || "multi";
  if (style === "single") return "消息排版：尽量把回复放在一条自然消息里。";
  if (style === "dialogueAction") return "消息排版：可以把语言、动作、心理活动拆成连续几条短消息；括号里的动作或心理可单独成条。";
  if (style === "actionFirst") return "消息排版：需要动作/心理时，可以先写一到两条括号动作或心理，再写正文语言。";
  return "消息排版：允许像真实聊天一样连续发几条，不要每次都单一格式；可以语言一条、动作一条、心理一条，也可以只发一条。";
}

function assistantMessageParts(text) {
  const raw = String(text || "").replace(/\r/g, "").trim();
  if (!raw) return [""];
  const chat = { ...defaultChatSettings(), ...(state.settings.chat || {}) };
  const style = chat.assistantMessageStyle || "multi";
  const max = Math.min(8, Math.max(1, Number(chat.assistantMaxSegments || 5)));
  if (style === "single" || max <= 1) return [raw];
  let parts = raw.split(/\n{2,}/).map((part) => part.trim()).filter(Boolean);
  if (parts.length <= 1 && (style === "dialogueAction" || style === "actionFirst" || /[（(][^（）()]{4,260}[）)]/.test(raw))) {
    parts = [];
    const pattern = /[（(][^（）()]{4,260}[）)]/g;
    let last = 0;
    let match;
    while ((match = pattern.exec(raw))) {
      const before = raw.slice(last, match.index).trim();
      if (before) parts.push(before);
      parts.push(match[0].trim());
      last = match.index + match[0].length;
    }
    const tail = raw.slice(last).trim();
    if (tail) parts.push(tail);
  }
  if (parts.length <= 1 && style === "multi") parts = raw.split(/\n+/).map((part) => part.trim()).filter(Boolean);
  if (style === "actionFirst" && parts.length > 1) {
    const actions = parts.filter((part) => /^[（(]/.test(part));
    const speeches = parts.filter((part) => !/^[（(]/.test(part));
    parts = [...actions, ...speeches];
  }
  if (parts.length <= max) return parts.length ? parts : [raw];
  return [...parts.slice(0, max - 1), parts.slice(max - 1).join("\n\n")];
}
function applyAssistantMessageParts(thread, pending, text) {
  const parts = assistantMessageParts(text);
  pending.content = parts[0] || String(text || "");
  const index = (thread.messages || []).indexOf(pending);
  if (index >= 0 && parts.length > 1) {
    const extras = parts.slice(1).map((part) => ({
      ...pending,
      id: uid("msg"),
      content: part,
      pending: false,
      createdAt: nowIso()
    }));
    thread.messages.splice(index + 1, 0, ...extras);
  }
  return parts.join("\n\n");
}
function normalizeEndpoint(endpoint, mode) {
  const fallback = mode === "responses" ? DEFAULT_ENDPOINTS.responses : DEFAULT_ENDPOINTS.chat;
  const url = new URL(endpoint || fallback);
  if (mode === "chat") {
    const clean = url.pathname.replace(/\/+$/, "");
    if (!clean || clean === "/" || clean === "/v1" || clean === "/beta") {
      url.pathname = `${clean === "/" ? "" : clean}/chat/completions`;
    }
  }
  return url.toString();
}

function buildProviderPayload(character, chat, options = {}) {
  const messages = options.messages || collectContextMessages(chat);
  const instructions = options.instructions || buildInstructions(character, options.context || {});
  if (state.settings.mode === "responses") {
    return {
      model: state.settings.model,
      instructions,
      input: messages,
      temperature: Number(state.settings.temperature)
    };
  }
  return {
    model: state.settings.model,
    messages: [{ role: "system", content: instructions }, ...messages],
    temperature: Number(state.settings.temperature)
  };
}

async function sendMessage(content) {
  if (sending) return;
  const trimmed = content.trim();
  if (!trimmed) return;
  if (state.currentThreadType === "group") {
    await sendGroupMessage(trimmed);
    return;
  }

  const character = activeCharacter();
  const chat = activeChat();
  const replyTo = activeQuoteSnapshot();
  character.draft = "";
  quotedMessageId = "";
  chat.messages.push({ id: uid("msg"), role: "user", content: trimmed, createdAt: nowIso(), replyTo });
  if (chat.messages.filter((message) => message.role === "user").length === 1) chat.title = trimmed.slice(0, 24);

  const pending = { id: uid("msg"), role: "assistant", content: "正在回复", createdAt: nowIso(), pending: true };
  chat.messages.push(pending);
  chat.updatedAt = nowIso();
  sending = true;
  render();
  if (wantsGroupShare(trimmed)) {
    await maybeSharePrivateToGroup(character, chat, trimmed, "", { explicitOnly: true, immediate: true });
  }

  try {
    pending.content = state.settings.apiKey
      ? await requestModelReply(character, chat, { context: { type: "single", threadId: chat.id } })
      : await createLocalReply(character, trimmed);
    applyAssistantMessageParts(chat, pending, sanitizeSpeakerText(pending.content, character, [...state.characters, userSpeakerForSanitize()]));
  } catch (error) {
    pending.content = `这次调用失败：${error.message}`;
  } finally {
    pending.pending = false;
    pending.createdAt = nowIso();
    chat.updatedAt = nowIso();
    compactThreadIfNeeded(chat, "single", character);
    rememberThread("single", chat, `${character.name} 私聊`);
    maybeScheduleFollowUpFromText(character, chat, "single", trimmed);
    void notifyThreadEvent({
      eventType: "ordinary",
      threadType: "single",
      thread: chat,
      character,
      message: pending,
      title: character.name,
      body: pending.content
    });
    if (!wantsGroupShare(trimmed)) await maybeSharePrivateToGroup(character, chat, trimmed, pending.content);
    sending = false;
    render();
  }
}

function targetGroupForCharacter(character) {
  return state.groups
    .filter((group) => (group.memberIds || []).includes(character.id))
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))[0] || null;
}

function characterInitiativeFactor(character) {
  const level = Number(characterProfile(character).initiativeLevel || 55);
  return Math.min(1.65, Math.max(0.35, level / 55));
}

function characterShareChance(character, base, direction = "group") {
  const profile = characterProfile(character);
  let chance = Number(base || 0);
  chance *= characterInitiativeFactor(character);
  if (profile.shareTendency === "reserved") chance *= 0.45;
  if (direction === "group" && profile.shareTendency === "group") chance *= 1.45;
  if (direction === "group" && profile.shareTendency === "private") chance *= 0.62;
  if (direction === "private" && profile.shareTendency === "private") chance *= 1.45;
  if (direction === "private" && profile.shareTendency === "group") chance *= 0.72;
  return Math.min(0.82, Math.max(0.01, chance));
}

async function maybeSharePrivateToGroup(character, chat, userText, replyText, options = {}) {
  const config = memoryConfig();
  if (!config.privateToGroup || !character || !chat) return;
  const combined = `${userText}\n${replyText}`;
  const explicit = wantsGroupShare(combined);
  const secret = isSecretLike(combined);
  if (options.explicitOnly && !explicit) return;
  if (!explicit && secret) return;
  if (!explicit && Math.random() > characterShareChance(character, 0.18, "group")) return;
  const group = targetGroupForCharacter(character);
  if (!group) return;
  const shareText = explicit
    ? `${userDisplayName()}让我来群里说一下。${secret ? "我会避开不能公开的细节，只说可以说的部分。" : ""}\n\n${summarizeShareText(combined)}`
    : `我刚才想到一件可以和大家接着聊的事。\n\n${summarizeShareText(combined)}`;
  await postCharacterToGroup(character, group, shareText, { source: "private-share", allowReply: true });
  toast(`${character.name} 去「${group.title || "群聊"}」里说话了。`);
}

function summarizeShareText(text) {
  return String(text || "").replace(/\s+/g, " ").slice(0, 180);
}

async function postCharacterToGroup(character, group, content, options = {}) {
  const message = {
    id: uid("msg"),
    role: "assistant",
    characterId: character.id,
    speakerName: character.name,
    content,
    createdAt: nowIso(),
    source: options.source || "character-share"
  };
  group.messages.push(message);
  group.updatedAt = message.createdAt;
  rememberThread("group", group, group.title || "群聊");
  void notifyThreadEvent({
    eventType: options.source === "private-share" ? "private-share" : "ordinary",
    threadType: "group",
    thread: group,
    characterId: character.id,
    message,
    title: group.title || "群聊",
    body: `${character.name}：${content}`
  });
  if (options.allowReply) await continueGroupFromShare(group, character, content);
}

async function continueGroupFromShare(group, sourceCharacter, sourceText) {
  const members = groupMembers(group);
  const sequence = pickGroupReplySequence(members.filter((member) => member.id !== sourceCharacter.id), group, 1, sourceText);
  const member = sequence[0];
  if (!member) return;
  const pending = {
    id: uid("msg"),
    role: "assistant",
    characterId: member.id,
    speakerName: member.name,
    content: "正在接话",
    createdAt: nowIso(),
    pending: true,
    source: "group-followup"
  };
  group.messages.push(pending);
  try {
    pending.content = state.settings.apiKey
      ? await requestModelReply(member, group, {
          instructions: buildGroupInstructions(member, group),
          messages: collectGroupContextMessages(group)
        })
      : await createLocalGroupReply(member, group, sourceText);
    applyAssistantMessageParts(group, pending, sanitizeSpeakerText(pending.content, member, [...members, userSpeakerForSanitize()]));
  } catch (error) {
    pending.content = `${member.name} 接话失败：${error.message}`;
  } finally {
    pending.pending = false;
    pending.createdAt = nowIso();
    group.updatedAt = nowIso();
    rememberThread("group", group, group.title || "群聊");
    void notifyThreadEvent({
      eventType: "private-share",
      threadType: "group",
      thread: group,
      characterId: member.id,
      message: pending,
      title: group.title || "群聊",
      body: `${member.name}：${pending.content}`
    });
    saveState();
  }
}

function lastGroupSpeakerId(group) {
  for (let i = (group.messages || []).length - 1; i >= 0; i -= 1) {
    const message = group.messages[i];
    if (message.role === "assistant" && message.characterId) return message.characterId;
  }
  return "";
}

function groupSpeakerScore(member, group, text = "", avoidId = "") {
  const profile = characterProfile(member);
  let score = Math.random() * 0.24 * characterInitiativeFactor(member);
  if (member.id === avoidId) score -= 0.7;
  if (textMentionsCharacter(text, member)) score += 5;
  const recent = (group.messages || []).slice(-8).map((message) => `${message.speakerName || ""} ${message.content || ""}`).join("\n");
  if (textMentionsCharacter(recent, member)) score += 0.5;
  const lower = String(text || "");
  if (profile.groupStyle && textMatchesAny(lower, profile.groupStyle)) score += 0.35;
  if (profile.likes && textMatchesAny(lower, profile.likes)) score += 0.28;
  if (profile.dislikes && textMatchesAny(lower, profile.dislikes)) score -= 0.2;
  if (/谁|有人|随便|你们|大家|都/.test(lower)) score += 0.25;
  if (/安慰|担心|害怕|难受|认真/.test(lower) && /澪|Mio|梓|Azusa|紬|䌷|Mugi/.test(member.name)) score += 0.35;
  if (/吐槽|笑|开玩笑|热闹|气氛|社团/.test(lower) && /律|Ritsu|唯|Yui/.test(member.name)) score += 0.35;
  return score;
}

function textMatchesAny(text, terms) {
  const source = String(text || "").toLowerCase();
  return String(terms || "")
    .split(/[，,、\s\n]+/)
    .map((item) => item.trim().toLowerCase())
    .filter((item) => item.length >= 2)
    .slice(0, 12)
    .some((item) => source.includes(item));
}

function pickNextGroupSpeaker(members, group, avoidId = "", text = "") {
  const candidates = [...members].sort((a, b) => groupSpeakerScore(b, group, text, avoidId) - groupSpeakerScore(a, group, text, avoidId));
  return candidates[0] || null;
}

function pickGroupReplySequence(members, group, count, text = "") {
  const sequence = [];
  const mentioned = mentionedMembersFromText(text, members);
  let avoidId = lastGroupSpeakerId(group);
  for (const member of mentioned) {
    if (sequence.length >= count) break;
    sequence.push(member);
    avoidId = member.id;
  }
  const wantsMany = /你们|大家|每个人|都说|一起|轮流/.test(String(text || ""));
  const targetCount = mentioned.length ? Math.max(mentioned.length, wantsMany ? Math.min(members.length, count) : 1) : count;
  for (let i = sequence.length; i < targetCount; i += 1) {
    const speaker = pickNextGroupSpeaker(members.filter((member) => !sequence.some((item) => item.id === member.id)), group, avoidId, text);
    if (!speaker) break;
    sequence.push(speaker);
    avoidId = speaker.id;
  }
  return sequence;
}

function maybeCreatePrivateInvite(member, group, sourceText) {
  const config = memoryConfig();
  if (!config.privateInvites || !member || !group || !sourceText) return;
  const clean = String(sourceText || "").replace(/\s+/g, " ").trim();
  if (!clean || clean.startsWith("本地模拟")) return;
  if (!/单独|私聊|悄悄|认真|担心|在意|别让|只跟|想和你|需要你|等下找你|慢慢说/.test(clean)) return;
  const advanced = advancedMemory();
  const key = `${group.id}:${member.id}`;
  const lastInviteAt = timeValue(advanced.privateInvites[key]);
  if (Date.now() - lastInviteAt < 45 * 60 * 1000) return;
  const chance = Math.min(0.56, Math.max(0.02, characterShareChance(member, Number(config.privateInviteChance || 0.18), "private")));
  const interesting = /想|在意|担心|有趣|单独|悄悄|认真|喜欢|记得|刚才|我们|你/.test(clean);
  if (!interesting || Math.random() > chance) return;

  const chat = chatsForCharacter(member.id)[0] || createChatForCharacter(member.id, state, false);
  const inviteText = privateInviteText(member, group, clean);
  const message = {
    id: uid("msg"),
    role: "assistant",
    content: inviteText,
    createdAt: nowIso(),
    source: "group-private-invite",
    groupId: group.id
  };
  chat.messages.push(message);
  chat.updatedAt = message.createdAt;
  const note = characterMemory(member.id);
  note.userStory = appendMemo(note.userStory, `从「${group.title || "群聊"}」主动发起私聊：${clean}`);
  const scopedMember = groupScopedMemberMemory(group.id, member.id);
  scopedMember.relationship = appendMemo(scopedMember.relationship, `从这个群主动找用户私聊：${clean}`);
  scopedMember.story = appendMemo(scopedMember.story, `因为群里这句话延伸出一次私聊：${clean}`);
  groupScopedMemory(group.id).updatedAt = nowIso();
  advanced.privateInvites[key] = message.createdAt;
  rememberThread("single", chat, `${member.name} 主动私聊`);
  void notifyThreadEvent({
    eventType: "private-invite",
    threadType: "single",
    thread: chat,
    character: member,
    message,
    title: member.name,
    body: inviteText
  });
  if (state.currentThreadType === "group" && state.activeGroupId === group.id) {
    group.messages.push({
      id: uid("msg"),
      role: "system",
      content: `${member.name} 想单独聊聊`,
      createdAt: nowIso(),
      characterId: member.id,
      privateInviteChatId: chat.id,
      privateInviteCharacterId: member.id
    });
    group.updatedAt = nowIso();
  }
}

function privateInviteText(member, group, clean) {
  const variants = [
    `刚才那句话我有点放不下。要是你愿意，我们换到私聊里慢慢说。\n\n我指的是：${clean.slice(0, 120)}`,
    `我不想在「${group.title || "群聊"}」里把这件事说得太满，但我想听你多说一点。\n\n刚才那里：${clean.slice(0, 120)}`,
    `我刚才读到这里，突然觉得应该单独问问你。不是催你，只是我在。\n\n${clean.slice(0, 120)}`
  ];
  const seed = Math.abs([...member.id].reduce((sum, ch) => sum + ch.charCodeAt(0), clean.length));
  return variants[seed % variants.length];
}

async function sendGroupMessage(trimmed) {
  const group = activeGroup();
  const members = groupMembers(group);
  if (members.length < 2) {
    toast("这个群聊至少需要 2 个有效角色。");
    return;
  }

  group.messages.push({ id: uid("msg"), role: "user", content: trimmed, createdAt: nowIso() });
  const replyTo = activeQuoteSnapshot();
  if (replyTo) group.messages[group.messages.length - 1].replyTo = replyTo;
  quotedMessageId = "";
  group.draft = "";
  if (group.messages.filter((message) => message.role === "user").length === 1) group.title = group.title || trimmed.slice(0, 24);
  rememberThread("group", group, group.title || "群聊");
  const replyCount = Math.min(members.length, Math.max(1, Number(memoryConfig().groupReplyCount || 2)));
  const sequence = pickGroupReplySequence(members, group, replyCount, trimmed);

  group.updatedAt = nowIso();
  sending = true;
  render();

  for (const member of sequence) {
    const pending = {
      id: uid("msg"),
      role: "assistant",
      characterId: member.id,
      speakerName: member.name,
      content: "正在接话",
      createdAt: nowIso(),
      pending: true
    };
    group.messages.push(pending);
    render();
    try {
      pending.content = state.settings.apiKey
        ? await requestModelReply(member, group, {
            instructions: buildGroupInstructions(member, group),
            messages: collectGroupContextMessages(group)
          })
        : await createLocalGroupReply(member, group, trimmed);
      applyAssistantMessageParts(group, pending, sanitizeSpeakerText(pending.content, member, [...members, userSpeakerForSanitize()]));
      maybeCreatePrivateInvite(member, group, pending.content);
    } catch (error) {
      pending.content = `${member.name} 这次接话失败：${error.message}`;
    } finally {
      pending.pending = false;
      pending.createdAt = nowIso();
      group.updatedAt = nowIso();
      compactThreadIfNeeded(group, "group");
      rememberThread("group", group, group.title || "群聊");
      void notifyThreadEvent({
        eventType: "ordinary",
        threadType: "group",
        thread: group,
        characterId: member.id,
        message: pending,
        title: group.title || "群聊",
        body: `${member.name}：${pending.content}`
      });
      render();
    }
  }

  sending = false;
  maybeScheduleFollowUpFromText(sequence[0], group, "group", trimmed);
  group.updatedAt = nowIso();
  render();
}

async function continueGroupAutotalk(groupId) {
  autoTalkTimer = null;
  autoTalkTimerGroupId = null;
  const group = state.groups.find((item) => item.id === groupId);
  if (!group?.autoTalk || sending || autoTalkInFlight) {
    syncAutoTalkLoop();
    return;
  }

  const members = groupMembers(group);
  const recentText = (group.messages || []).slice(-4).map((message) => message.content || "").join("\n");
  const member = pickNextGroupSpeaker(members, group, lastGroupSpeakerId(group), recentText);
  if (!member) return;

  const pending = {
    id: uid("msg"),
    role: "assistant",
    characterId: member.id,
    speakerName: member.name,
    content: "正在接话",
    createdAt: nowIso(),
    pending: true,
    autonomous: true
  };
  group.messages.push(pending);
  group.updatedAt = nowIso();
  autoTalkInFlight = true;
  sending = true;
  render();

  try {
    pending.content = state.settings.apiKey
      ? await requestModelReply(member, group, {
          instructions: buildGroupInstructions(member, group, { autonomous: true }),
          messages: collectGroupContextMessages(group)
        })
      : await createLocalAutotalkReply(member, group);
    applyAssistantMessageParts(group, pending, sanitizeSpeakerText(pending.content, member, [...members, userSpeakerForSanitize()]));
    maybeCreatePrivateInvite(member, group, pending.content);
  } catch (error) {
    pending.content = `${member.name} 自动接话失败：${error.message}`;
  } finally {
    pending.pending = false;
    pending.createdAt = nowIso();
    group.updatedAt = nowIso();
    compactThreadIfNeeded(group, "group");
    rememberThread("group", group, group.title || "群聊");
    maybeScheduleFollowUpFromText(member, group, "group", pending.content, { allowCharacterSource: true });
    void notifyThreadEvent({
      eventType: "group-autotalk",
      threadType: "group",
      thread: group,
      characterId: member.id,
      message: pending,
      title: group.title || "群聊",
      body: `${member.name}：${pending.content}`
    });
    autoTalkInFlight = false;
    sending = false;
    render();
  }
}

async function requestModelReply(character, chat, options = {}) {
  const response = await fetch(normalizeEndpoint(state.settings.endpoint, state.settings.mode), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${state.settings.apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(buildProviderPayload(character, chat, options))
  });
  const raw = await response.text();
  let data;
  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    data = { raw };
  }
  if (!response.ok) throw new Error(data?.error?.message || data?.message || raw || "Provider request failed.");
  return extractProviderText(data);
}

function extractProviderText(data) {
  if (typeof data.output_text === "string" && data.output_text.trim()) return data.output_text.trim();
  if (Array.isArray(data.output)) {
    const parts = [];
    for (const item of data.output) {
      for (const content of item.content || []) {
        if (typeof content.text === "string") parts.push(content.text);
        if (typeof content.output_text === "string") parts.push(content.output_text);
      }
    }
    if (parts.length) return parts.join("\n").trim();
  }
  return data?.choices?.[0]?.message?.content?.trim() || data?.raw || "模型没有返回可显示的文本。";
}

async function createLocalReply(character, text) {
  await new Promise((resolve) => setTimeout(resolve, 360));
  if (wantsGroupShare(text)) return `嗯，我明白。你是想让我把这件事带到群里说，对吧？\n\n我会挑能公开的部分讲，不把不该说的细节摊开。你刚才这句我先记住：${text.slice(0, 120)}`;
  return `我听到了。\n\n${text.slice(0, 120)}\n\n这句我会按自己的方式接住。填入 API Key 后，我会带着完整人设和记忆继续聊得更自然。`;
}

async function createLocalForwardReply(character, chat) {
  await new Promise((resolve) => setTimeout(resolve, 280));
  const last = (chat.messages || []).filter((message) => message.role === "user").slice(-1)[0];
  return `我看到你转发来的内容了。现在是本地模拟回应；填入 API Key 后，我会按「${character.name}」的人设认真读完这段转发，再结合我们的记忆回应。\n\n我先接住重点：${String(last?.content || "").replace(/\s+/g, " ").slice(0, 160)}`;
}

async function createLocalGroupReply(character, group, text) {
  await new Promise((resolve) => setTimeout(resolve, 220));
  const members = groupMembers(group).map((member) => member.name).join("、");
  return `我先接一下。\n\n你刚才说「${text.slice(0, 90)}」，这句在群里不是随便丢出来的，我会按「${character.name}」的立场回应。${members ? `现在在场的是：${members}。` : ""}`;
}

async function createLocalAutotalkReply(character, group) {
  await new Promise((resolve) => setTimeout(resolve, 240));
  const last = group.messages.filter((message) => !message.pending).slice(-2).map(formatGroupMessageForModel).join(" / ");
  return `本地模拟无限对话：现在由「${character.name}」接上一句继续聊。\n\n上一段：${last || "暂无上下文"}\n\n填入 API Key 后，她会真正按人设自发接话。`;
}

async function createLocalForwardGroupReply(character, group) {
  await new Promise((resolve) => setTimeout(resolve, 260));
  const last = group.messages.filter((message) => message.role === "user").slice(-1)[0];
  return `我看到转发到群里的内容了。现在由「${character.name}」先接一句；填入 API Key 后，群成员会按各自人设读取转发内容并继续联动。\n\n刚才转发的重点：${String(last?.content || "").replace(/\s+/g, " ").slice(0, 150)}`;
}

function quickPrompt() {
  if (state.currentThreadType === "group") {
    const group = activeGroup();
    const prompts = [
      `让「${group.title}」里的每个人围绕我今天的状态聊一轮。`,
      "我刚刚有点累，你们按各自人设接一句，不要太长。",
      "以轻音部社团室的氛围，围绕今晚吃什么和明天计划自由聊起来。",
      "我想听你们互相吐槽一下我的拖延，然后给我一个能马上做的小步骤。"
    ];
    const input = $("#messageInput");
    input.value = prompts[Math.floor(Math.random() * prompts.length)];
    autosizeTextarea(input);
    input.focus();
    return;
  }
  const character = activeCharacter();
  const prompts = [
    `用 ${character.name} 的口吻，开启一段视觉小说式夜聊。`,
    "自然地问我今天发生了什么。",
    "帮我把今天的情绪整理成三句话。",
    "基于当前角色卡，给我一个不敷衍的回应。"
  ];
  const input = $("#messageInput");
  input.value = prompts[Math.floor(Math.random() * prompts.length)];
  autosizeTextarea(input);
  input.focus();
}

function autosizeTextarea(textarea) {
  textarea.style.height = "auto";
  textarea.style.height = `${Math.min(textarea.scrollHeight, 118)}px`;
}

function textareaEditorTitle(textarea) {
  return textarea.closest("label")?.querySelector("span")?.textContent?.trim() || textarea.getAttribute("aria-label") || "全屏编辑";
}

function enhanceTextareaExpanders(root = document) {
  $$("textarea", root).forEach((textarea) => {
    if (textarea.id === "textEditorInput") return;
    if (textarea.closest(".textarea-expand-wrap")) return;
    const wrap = document.createElement("div");
    wrap.className = "textarea-expand-wrap";
    const button = document.createElement("button");
    button.className = "textarea-expand-trigger";
    button.type = "button";
    button.innerHTML = `${icon("edit")}<span>展开</span>`;
    button.setAttribute("aria-label", `全屏编辑${textareaEditorTitle(textarea)}`);
    button.addEventListener("click", () => openTextareaEditor(textarea));
    textarea.parentNode.insertBefore(wrap, textarea);
    wrap.appendChild(textarea);
    wrap.appendChild(button);
  });
}

function updateTextEditorCount() {
  const input = $("#textEditorInput");
  const count = $("#textEditorCount");
  if (input && count) count.textContent = `${input.value.length} 字`;
}

function openTextareaEditor(textarea) {
  expandedTextareaSource = textarea;
  $("#textEditorTitle").textContent = textareaEditorTitle(textarea);
  $("#textEditorHint").textContent = "内容会在保存后写回原输入框。";
  $("#textEditorInput").value = textarea.value || "";
  updateTextEditorCount();
  $("#textEditorDialog").showModal();
  $("#textEditorInput").focus();
}

function saveTextareaEditor() {
  if (!expandedTextareaSource) return;
  expandedTextareaSource.value = $("#textEditorInput").value;
  expandedTextareaSource.dispatchEvent(new Event("input", { bubbles: true }));
  expandedTextareaSource.dispatchEvent(new Event("change", { bubbles: true }));
  $("#textEditorDialog").close();
  expandedTextareaSource = null;
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

function exportArchive() {
  const exportState = JSON.parse(JSON.stringify(state));
  if (exportState.settings && state.settings.privacy?.exportIncludesApiKey !== true) {
    exportState.settings.apiKey = "";
  }
  const payload = JSON.stringify(exportState, null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `liora-archive-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
  navigator.clipboard?.writeText(payload).then(
    () => toast("存档已下载，并复制到剪贴板。"),
    () => toast("存档已下载。")
  );
}

function importArchive(raw) {
  if (state.settings.privacy?.requireConfirmBeforeImport !== false && !confirm("导入存档会覆盖当前本地数据，继续吗？")) return false;
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed.characters) || !Array.isArray(parsed.chats)) throw new Error("JSON 缺少 characters 或 chats。");
  if (parsed.groups && !Array.isArray(parsed.groups)) throw new Error("JSON 中的 groups 格式不正确。");
  state = migrateState(parsed);
  saveState();
  render();
  return true;
}

async function testProvider() {
  if (!state.settings.apiKey) {
    toast("先在 API 设置里填入 Key。");
    return;
  }
  const character = activeCharacter();
  const chat = {
    messages: [{ role: "user", content: "请只回复：连接正常。", createdAt: nowIso() }]
  };
  try {
    const text = await requestModelReply(character, chat);
    toast(text.slice(0, 80) || "连接正常。");
  } catch (error) {
    toast(error.message);
  }
}

function applyProviderPreset(presetId) {
  const preset = PROVIDER_PRESETS.find((item) => item.id === presetId);
  if (!preset) return;
  state.settings.mode = preset.mode;
  state.settings.endpoint = preset.endpoint;
  state.settings.model = preset.model;
  render();
}

function toast(message) {
  $(".toast")?.remove();
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  $(".phone").append(el);
  window.setTimeout(() => el.remove(), 2800);
}

function wireEvents() {
  document.addEventListener("click", (event) => {
    const toggleMessage = event.target.closest("[data-toggle-message]");
    if (toggleMessage) {
      toggleMessageSelection(toggleMessage.dataset.toggleMessage);
      return;
    }

    const profileAvatar = event.target.closest("[data-profile-character]");
    if (profileAvatar) {
      openProfileSheet(profileAvatar.dataset.profileCharacter);
      return;
    }

    const profileChat = event.target.closest("[data-profile-chat]");
    if (profileChat) {
      openPrivateChatForProfile(profileChat.dataset.profileChat);
      return;
    }

    const messageImage = event.target.closest("[data-open-message-image]");
    if (messageImage) {
      openMessageImagePreview(messageImage.dataset.openMessageImage);
      return;
    }

    const speakButton = event.target.closest("[data-speak-message]");
    if (speakButton) {
      speakMessage(speakButton.dataset.speakMessage);
      return;
    }

    const forwardedDetail = event.target.closest("[data-open-forwarded-detail]");
    if (forwardedDetail) {
      openForwardedDetail(forwardedDetail.dataset.openForwardedDetail);
      return;
    }

    const threadMedia = event.target.closest("[data-open-thread-media]");
    if (threadMedia) {
      openThreadMediaPreview(threadMedia.dataset.openThreadMedia);
      return;
    }

    const jumpMessage = event.target.closest("[data-jump-message]");
    if (jumpMessage) {
      jumpToMessage(jumpMessage.dataset.jumpMessage);
      return;
    }

    const insertPreset = event.target.closest("[data-insert-preset]");
    if (insertPreset) {
      insertPresetText(insertPreset.dataset.insertPreset);
      return;
    }

    const selectableMessage = event.target.closest("[data-selectable-message]");
    if (selectableMessage && state.currentView === "chat") {
      if (selectionMode) {
        toggleMessageSelection(selectableMessage.dataset.selectableMessage);
        return;
      }
    }

    const forwardTarget = event.target.closest("[data-forward-target]");
    if (forwardTarget) {
      appendForwardedMessages(forwardTarget.dataset.forwardTarget);
      return;
    }

    const privateInvite = event.target.closest("[data-open-private-invite]");
    if (privateInvite) {
      const chat = state.chats.find((item) => item.id === privateInvite.dataset.openPrivateInvite);
      if (chat) {
        setChatReturnViewFromCurrent();
        state.activeCharacterId = chat.characterId;
        state.activeChatId = chat.id;
        state.currentThreadType = "single";
        state.chatMode = "single";
        state.currentView = "chat";
        render();
      }
      return;
    }

    const settingsSectionButton = event.target.closest("[data-settings-section]");
    if (settingsSectionButton) {
      activeSettingsSection = settingsSectionButton.dataset.settingsSection;
      activeSettingsItem = settingsSectionButton.dataset.settingsItem || "";
      state.currentView = "settings";
      chatToolsOpen = false;
      closeAllChatSheets();
      render();
      return;
    }

    const settingsItemButton = event.target.closest("[data-settings-item]");
    if (settingsItemButton) {
      activeSettingsItem = settingsItemButton.dataset.settingsItem;
      if (activeSettingsItem === "companion-inbox") markCompanionEventsRead();
      state.currentView = "settings";
      render();
      return;
    }

    const viewButton = event.target.closest("[data-view]");
    if (viewButton) {
      if (selectionMode) {
        exitSelection();
        return;
      }
      if ($("#threadDialog")?.open && viewButton.closest("#threadDialog")) $("#threadDialog").close();
      state.currentView = viewButton.dataset.view;
      if (state.currentView === "settings") {
        activeSettingsSection = "";
        activeSettingsItem = "";
      }
      chatToolsOpen = false;
      closeAllChatSheets();
      render();
      return;
    }

    const select = event.target.closest("[data-select-character]");
    if (select) {
      selectCharacter(select.dataset.selectCharacter, select.dataset.viewAfter || null);
      return;
    }

    const chatMode = event.target.closest("[data-chat-mode]");
    if (chatMode) {
      state.chatMode = chatMode.dataset.chatMode;
      render();
      return;
    }

    const groupActions = event.target.closest("[data-open-group-actions]");
    if (groupActions) {
      groupActionId = groupActions.dataset.openGroupActions;
      threadCardActionCharacterId = "";
      deleteArchiveCharacterId = "";
      render();
      return;
    }

    const characterDetail = event.target.closest("[data-open-character-detail]");
    if (characterDetail) {
      openCharacterThreadDetail(characterDetail.dataset.openCharacterDetail);
      return;
    }

    const groupDetail = event.target.closest("[data-open-group-detail]");
    if (groupDetail) {
      openGroupThreadDetail(groupDetail.dataset.openGroupDetail);
      return;
    }

    const characterThread = event.target.closest("[data-open-character-thread]");
    if (characterThread) {
      const characterId = characterThread.dataset.openCharacterThread;
      setChatReturnViewFromCurrent();
      state.activeCharacterId = characterId;
      state.activeChatId = latestChatForCharacter(characterId).id;
      state.currentThreadType = "single";
      state.chatMode = "single";
      state.currentView = "chat";
      chatToolsOpen = false;
      closeAllChatSheets();
      threadCardActionCharacterId = "";
      deleteArchiveCharacterId = "";
      groupActionId = "";
      render();
      return;
    }

    const threadActions = event.target.closest("[data-open-thread-actions]");
    if (threadActions) {
      threadCardActionCharacterId = threadActions.dataset.openThreadActions;
      deleteArchiveCharacterId = "";
      groupActionId = "";
      render();
      return;
    }

    const togglePin = event.target.closest("[data-toggle-pin-character]");
    if (togglePin) {
      togglePinCharacter(togglePin.dataset.togglePinCharacter);
      return;
    }

    const toggleMute = event.target.closest("[data-toggle-mute-character]");
    if (toggleMute) {
      toggleMuteCharacter(toggleMute.dataset.toggleMuteCharacter);
      return;
    }

    const toggleUnread = event.target.closest("[data-toggle-unread-character]");
    if (toggleUnread) {
      toggleUnreadCharacter(toggleUnread.dataset.toggleUnreadCharacter);
      return;
    }

    const toggleGroupMute = event.target.closest("[data-toggle-mute-group]");
    if (toggleGroupMute) {
      groupActionId = "";
      toggleMuteGroup(toggleGroupMute.dataset.toggleMuteGroup);
      return;
    }

    const toggleGroupUnread = event.target.closest("[data-toggle-unread-group]");
    if (toggleGroupUnread) {
      groupActionId = "";
      toggleUnreadGroup(toggleGroupUnread.dataset.toggleUnreadGroup);
      return;
    }

    const editGroup = event.target.closest("[data-edit-group]");
    if (editGroup) {
      groupActionId = "";
      openGroupDialog(editGroup.dataset.editGroup);
      return;
    }

    const openDeleteArchives = event.target.closest("[data-open-delete-archives]");
    if (openDeleteArchives) {
      deleteArchiveCharacterId = openDeleteArchives.dataset.openDeleteArchives;
      threadCardActionCharacterId = "";
      groupActionId = "";
      render();
      return;
    }

    const deleteAllArchives = event.target.closest("[data-delete-all-archives]");
    if (deleteAllArchives) {
      deleteAllArchivesForCharacter(deleteAllArchives.dataset.deleteAllArchives);
      return;
    }

    const deleteArchiveButton = event.target.closest("[data-delete-archive]");
    if (deleteArchiveButton) {
      deleteArchive(deleteArchiveButton.dataset.deleteArchive);
      return;
    }

    const createArchive = event.target.closest("[data-create-archive-for]");
    if (createArchive) {
      createArchiveForCharacter(createArchive.dataset.createArchiveFor);
      return;
    }

    const switchArchive = event.target.closest("[data-switch-archive]");
    if (switchArchive) {
      switchChatArchive(switchArchive.dataset.switchArchive);
      return;
    }

    const toggleStar = event.target.closest("[data-toggle-star-message]");
    if (toggleStar) {
      toggleStarMessage(toggleStar.dataset.toggleStarMessage);
      return;
    }

    const threadBackgroundCard = event.target.closest("[data-thread-background-card]");
    if (threadBackgroundCard) {
      event.preventDefault();
      setActiveThreadBackground(threadBackgroundCard.dataset.threadBackgroundCard);
      return;
    }

    const appBackgroundCard = event.target.closest("[data-app-background-card]");
    if (appBackgroundCard) {
      event.preventDefault();
      setAppBackground(appBackgroundCard.dataset.appBackgroundCard);
      return;
    }

    const threadBackground = event.target.closest("[data-thread-background]");
    if (threadBackground) {
      setActiveThreadBackground(threadBackground.dataset.threadBackground);
      return;
    }

    const chat = event.target.closest("[data-open-chat]");
    if (chat) {
      const next = state.chats.find((item) => item.id === chat.dataset.openChat);
      if (next) {
        if ($("#threadDialog")?.open) $("#threadDialog").close();
        setChatReturnViewFromCurrent();
        state.activeCharacterId = next.characterId;
        state.activeChatId = next.id;
        state.currentThreadType = "single";
        state.chatMode = "single";
        state.currentView = "chat";
        render();
      }
      return;
    }

    const group = event.target.closest("[data-open-group]");
    if (group) {
      const next = state.groups.find((item) => item.id === group.dataset.openGroup);
      if (next) {
        if ($("#threadDialog")?.open) $("#threadDialog").close();
        setChatReturnViewFromCurrent();
        state.activeGroupId = next.id;
        state.currentThreadType = "group";
        state.chatMode = "group";
        state.currentView = "chat";
        groupActionId = "";
        chatToolsOpen = false;
        closeAllChatSheets();
        render();
      }
      return;
    }

    const edit = event.target.closest("[data-edit-character]");
    if (edit) {
      openCharacterDialog(edit.dataset.editCharacter);
      return;
    }

    const del = event.target.closest("[data-delete-character]");
    if (del) {
      deleteCharacter(del.dataset.deleteCharacter);
      return;
    }

    const bg = event.target.closest("[data-background]");
    if (bg) {
      setAppBackground(bg.dataset.background);
      return;
    }

    const avatar = event.target.closest("[data-avatar-preset]");
    if (avatar) {
      draftAvatar = avatar.dataset.avatarPreset;
      if (characterDraft) characterDraft.avatar = draftAvatar;
      renderAvatarLibrary();
      toast("头像已选择，保存角色卡后生效。");
      return;
    }

    const characterEditorItem = event.target.closest("[data-character-editor-item]");
    if (characterEditorItem) {
      activeCharacterEditorItem = characterEditorItem.dataset.characterEditorItem;
      renderCharacterEditor();
      return;
    }

    const characterEditorBack = event.target.closest("[data-character-editor-back]");
    if (characterEditorBack) {
      activeCharacterEditorItem = "";
      renderCharacterEditor();
      return;
    }

    const providerPreset = event.target.closest("[data-provider-preset]");
    if (providerPreset) {
      applyProviderPreset(providerPreset.dataset.providerPreset);
      return;
    }

    const themePreset = event.target.closest("[data-theme-preset]");
    if (themePreset) {
      state.settings.ui.theme = themePreset.dataset.themePreset;
      render();
      return;
    }

    const deleteMessage = event.target.closest("[data-delete-history-message]");
    if (deleteMessage) {
      deleteHistoryMessage(deleteMessage.dataset.deleteHistoryMessage);
      return;
    }

    const deleteDate = event.target.closest("[data-delete-history-date]");
    if (deleteDate) {
      deleteHistoryDate(deleteDate.dataset.deleteHistoryDate);
      return;
    }

    const openCompanion = event.target.closest("[data-open-companion-event]");
    if (openCompanion) {
      openCompanionEvent(openCompanion.dataset.openCompanionEvent);
      return;
    }

    const deleteCompanion = event.target.closest("[data-delete-companion-event]");
    if (deleteCompanion) {
      deleteCompanionEvent(deleteCompanion.dataset.deleteCompanionEvent);
      return;
    }

    const openFollowUp = event.target.closest("[data-open-follow-up]");
    if (openFollowUp) {
      openFollowUpThread(openFollowUp.dataset.openFollowUp);
      return;
    }

    const cancelFollowUpButton = event.target.closest("[data-cancel-follow-up]");
    if (cancelFollowUpButton) {
      cancelFollowUp(cancelFollowUpButton.dataset.cancelFollowUp);
      return;
    }

    const deleteFollowUpButton = event.target.closest("[data-delete-follow-up]");
    if (deleteFollowUpButton) {
      deleteFollowUp(deleteFollowUpButton.dataset.deleteFollowUp);
      return;
    }

    const discoverLike = event.target.closest("[data-toggle-discover-like]");
    if (discoverLike) {
      toggleDiscoverLike(discoverLike.dataset.toggleDiscoverLike);
      return;
    }

    const discoverDelete = event.target.closest("[data-delete-discover-post]");
    if (discoverDelete) {
      deleteDiscoverPost(discoverDelete.dataset.deleteDiscoverPost);
      return;
    }

    const action = event.target.closest("[data-action]");
    if (!action) return;
    if (
      (action.classList.contains("sheet-backdrop") || action.classList.contains("message-menu-backdrop")) &&
      event.target.closest(".forward-sheet, .profile-sheet, .message-menu")
    ) {
      return;
    }
    const name = action.dataset.action;
    const focusMap = {
      "focus-api-settings": "api",
      "focus-persona-settings": "persona",
      "focus-companion-settings": "companion",
      "focus-chat-settings": "chat",
      "focus-notification-settings": "companion",
      "focus-memory-routing": "memory",
      "focus-appearance-settings": "appearance",
      "focus-media-settings": "media",
      "focus-data-settings": "data"
    };
    if (focusMap[name]) {
      activeSettingsSection = focusMap[name];
      activeSettingsItem = "";
      state.currentView = "settings";
      if ($("#characterDialog")?.open) $("#characterDialog").close();
      if ($("#groupDialog")?.open) $("#groupDialog").close();
      render();
      return;
    }
    if (name === "settings-home") {
      if (activeSettingsItem) activeSettingsItem = "";
      else activeSettingsSection = "";
      render();
      return;
    }
    if (name === "test-voice") {
      const media = mediaSettings();
      const character = editingCharacterId
        ? state.characters.find((item) => item.id === editingCharacterId) || activeCharacter()
        : activeCharacter();
      speakText(media.voiceTestText || "今天想听我怎么说话？", { character, messageId: "__voice_test__" });
      return;
    }
    if (name === "test-character-voice") {
      const draft = characterDraft || activeCharacter();
      const character = editingCharacterId
        ? state.characters.find((item) => item.id === editingCharacterId) || activeCharacter()
        : activeCharacter();
      const profile = normalizeCharacterProfile(draft.profile || character.profile);
      speakText(profile.voiceSampleText || state.settings.media?.voiceTestText || "今天想听我怎么说话？", {
        character: { ...character, profile },
        messageId: "__character_voice_test__"
      });
      return;
    }
    if (name === "stop-voice") {
      stopSpeech();
      return;
    }
    if (name === "request-notification-permission") {
      requestNotificationPermission();
      return;
    }
    if (name === "test-notification") {
      sendTestNotification();
      return;
    }
    if (name === "pick-user-avatar") {
      avatarUploadTarget = "user";
      $("#avatarInput").value = "";
      $("#avatarInput").click();
      return;
    }
    if (name === "clear-user-avatar") {
      const profile = userProfile();
      profile.avatar = "";
      saveState();
      render();
      toast("我的头像已清除。");
      return;
    }
    if (name === "trigger-companion-pulse") {
      clearCompanionPulseTimer();
      void runCompanionPulse();
      toast("正在触发一次主动消息测试。");
      return;
    }
    if (name === "publish-user-post") {
      publishUserPost();
      return;
    }
    if (name === "clear-discover-draft") {
      discoverState().draft = "";
      saveState();
      render();
      return;
    }
    if (name === "generate-character-post") {
      void generateCharacterPost();
      toast("正在生成角色动态。");
      return;
    }
    if (name === "pick-character-avatar") {
      avatarUploadTarget = "character";
      $("#avatarInput").value = "";
      $("#avatarInput").click();
      return;
    }
    if (name === "clear-character-avatar") {
      draftAvatar = "";
      if (characterDraft) characterDraft.avatar = "";
      renderCharacterEditor();
      toast("头像将在保存后清除。");
      return;
    }
    if (name === "clear-companion-events") {
      clearCompanionEvents();
      return;
    }
    if (name === "add-test-followup") {
      addTestFollowUp();
      return;
    }
    if (name === "clear-completed-followups") {
      clearCompletedFollowUps();
      return;
    }
    if (name === "new-character") openCharacterDialog();
    if (name === "edit-active-character") openCharacterDialog(state.activeCharacterId);
    if (name === "new-chat") createNewChat();
    if (name === "new-group") openGroupDialog();
    if (name === "edit-active-group") openGroupDialog(state.activeGroupId);
    if (name === "thread-settings") {
      closeAllChatSheets();
      chatToolsOpen = false;
      activeThreadSettingsItem = "";
      openThreadDialog();
    }
    if (name === "toggle-chat-tools") {
      chatToolsOpen = !chatToolsOpen;
      closeAllChatSheets();
      render();
    }
    if (name === "open-chat-search") {
      chatSearchOpen = true;
      favoritesOpen = false;
      memoryPanelOpen = false;
      actionPanelOpen = false;
      chatToolsOpen = false;
      render();
      window.setTimeout(() => $("#chatSearchInput")?.focus(), 40);
    }
    if (name === "close-chat-search") {
      chatSearchOpen = false;
      render();
    }
    if (name === "open-favorites") {
      favoritesOpen = true;
      chatSearchOpen = false;
      memoryPanelOpen = false;
      actionPanelOpen = false;
      chatToolsOpen = false;
      render();
    }
    if (name === "close-favorites") {
      favoritesOpen = false;
      render();
    }
    if (name === "clear-quote") {
      quotedMessageId = "";
      render();
    }
    if (name === "copy-message") copyMessageText();
    if (name === "speak-menu-message") speakMessage(actionMenuMessageId);
    if (name === "quote-message") quoteMessage();
    if (name === "toggle-star-message") toggleStarMessage();
    if (name === "toggle-pin-message") togglePinMessage();
    if (name === "open-action-panel") {
      actionPanelOpen = true;
      favoritesOpen = false;
      chatSearchOpen = false;
      memoryPanelOpen = false;
      chatToolsOpen = false;
      render();
    }
    if (name === "close-action-panel") {
      actionPanelOpen = false;
      render();
    }
    if (name === "open-memory-panel") {
      memoryPanelOpen = true;
      favoritesOpen = false;
      chatSearchOpen = false;
      actionPanelOpen = false;
      chatToolsOpen = false;
      render();
    }
    if (name === "close-memory-panel") {
      memoryPanelOpen = false;
      render();
    }
    if (name === "open-recent-threads") {
      closeAllChatSheets();
      chatToolsOpen = false;
      state.chatMode = "recent";
      state.currentView = "chats";
      render();
    }
    if (name === "star-selected-messages") starSelectedMessages();
    if (name === "close-thread-card-actions") {
      threadCardActionCharacterId = "";
      render();
    }
    if (name === "close-delete-archives") {
      deleteArchiveCharacterId = "";
      render();
    }
    if (name === "close-group-actions") {
      groupActionId = "";
      render();
    }
    if (name === "compact-thread-now") compactActiveThreadNow();
    if (name === "clear-thread-archive") clearActiveThreadArchive();
    if (name === "clear-current-thread-messages") clearCurrentThreadMessages();
    if (name === "close-message-menu") closeMessageActionMenu();
    if (name === "open-forwarded-detail") openForwardedDetail(actionMenuMessageId);
    if (name === "close-forwarded-detail") closeForwardedDetail();
    if (name === "copy-forwarded-detail") copyForwardedDetail();
    if (name === "select-from-menu") enterSelection(actionMenuMessageId);
    if (name === "capture-from-menu") {
      ensureSelectedForAction();
      openForwardSheet("capture");
    }
    if (name === "capture-selected") openForwardSheet("capture");
    if (name === "forward-one-by-one") {
      ensureSelectedForAction();
      openForwardSheet("separate");
    }
    if (name === "forward-merged") {
      ensureSelectedForAction();
      openForwardSheet("merge");
    }
    if (name === "delete-selected-messages") deleteSelectedMessages();
    if (name === "cancel-selection") exitSelection();
    if (name === "close-forward-sheet") closeForwardSheet();
    if (name === "close-profile-sheet") closeProfileSheet();
    if (name === "more-selection") {
      actionMenuMessageId = selectedMessageIds[0] || "";
      render();
    }
    if (name === "toggle-autotalk") {
      const group = activeGroup();
      group.autoTalk = !group.autoTalk;
      group.updatedAt = nowIso();
      if (!group.autoTalk) clearAutoTalkTimer();
      render();
    }
    if (name === "open-chat") {
      setChatReturnViewFromCurrent();
      state.currentThreadType = "single";
      state.chatMode = "single";
      state.currentView = "chat";
      render();
    }
    if (name === "quick-prompt") quickPrompt();
    if (name === "upload-background") {
      backgroundUploadTarget = state.currentView === "chat" || $("#threadDialog")?.open ? "thread" : "app";
      $("#backgroundInput").click();
    }
    if (name === "upload-photo-library") {
      backgroundUploadTarget = "library";
      $("#backgroundInput").click();
    }
    if (name === "export") exportArchive();
    if (name === "import") $("#importDialog").showModal();
    if (name === "test-provider") testProvider();
    if (name === "clear-shared-memory") {
      memoryConfig();
      state.memory.shared = "";
      render();
      toast("共同回忆已清空。");
    }
  });

  document.addEventListener("submit", (event) => {
    if (event.target.id === "composer") {
      event.preventDefault();
      sendMessage($("#messageInput").value);
    }
    if (event.target.id === "characterForm") {
      event.preventDefault();
      saveCharacterFromDialog();
    }
    if (event.target.id === "groupForm") {
      event.preventDefault();
      saveGroupFromDialog();
    }
    if (event.target.id === "importForm") {
      event.preventDefault();
      try {
        const imported = importArchive($("#importText").value);
        if (!imported) return;
        $("#importDialog").close();
        $("#importText").value = "";
        toast("存档已导入。");
      } catch (error) {
        toast(error.message);
      }
    }
    if (event.target.id === "textEditorForm") {
      event.preventDefault();
      saveTextareaEditor();
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.id === "threadSearch") {
      threadSearchQuery = event.target.value;
      window.clearTimeout(threadSearchTimer);
      threadSearchTimer = window.setTimeout(() => render(), 140);
    }
    if (event.target.id === "memorySearchInput") {
      memorySearchQuery = event.target.value;
      window.clearTimeout(threadSearchTimer);
      threadSearchTimer = window.setTimeout(() => {
        render();
        const input = $("#memorySearchInput");
        if (input) {
          input.focus();
          input.selectionStart = input.selectionEnd = input.value.length;
        }
      }, 120);
    }
    if (event.target.id === "memoryCenterUserNote") {
      advancedMemory().user = clampMemoryText(event.target.value, ADVANCED_MEMORY_LIMIT_CHARS);
      saveState();
    }
    if (event.target.id === "discoverDraftInput") {
      discoverState().draft = event.target.value;
      saveState();
    }
    if (event.target.id === "chatSearchInput") {
      chatSearchQuery = event.target.value;
      render();
      window.setTimeout(() => {
        const input = $("#chatSearchInput");
        if (input) {
          input.focus();
          input.selectionStart = input.selectionEnd = input.value.length;
        }
      }, 20);
    }
    if (event.target.id === "threadBackgroundSelect") {
      setActiveThreadBackground(event.target.value);
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target.id === "threadBackgroundSelect") {
      setActiveThreadBackground(event.target.value);
    }
    if (event.target.id === "discoverCharacterSelect") {
      discoverState().selectedCharacterId = event.target.value;
      saveState();
      render();
    }
  });

  document.addEventListener("keydown", (event) => {
    if ($("#textEditorDialog")?.open && event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      saveTextareaEditor();
      return;
    }
    if (event.target.id === "messageInput" && event.key === "Enter" && !event.shiftKey && state.settings.chat?.enterToSend) {
      event.preventDefault();
      sendMessage(event.target.value);
    }
  });

  $$("[data-close-dialog]").forEach((button) => {
    if (button.classList.contains("icon-button")) button.innerHTML = icon("close");
    button.addEventListener("click", () => $(`#${button.dataset.closeDialog}`).close());
  });

  $("#textEditorInput")?.addEventListener("input", updateTextEditorCount);
  $("#textEditorDialog")?.addEventListener("close", () => {
    expandedTextareaSource = null;
  });
  $("#characterDialog")?.addEventListener("close", () => {
    characterDraft = null;
    activeCharacterEditorItem = "";
  });
  enhanceTextareaExpanders(document);

  const pickAvatarButton = $("#pickAvatarButton");
  if (pickAvatarButton) {
    pickAvatarButton.innerHTML = `${icon("upload")}选择头像`;
    pickAvatarButton.addEventListener("click", () => {
      avatarUploadTarget = "character";
      $("#avatarInput").value = "";
      $("#avatarInput").click();
    });
  }
  $("#clearAvatarButton")?.addEventListener("click", () => {
    draftAvatar = "";
    if (characterDraft) characterDraft.avatar = "";
    renderAvatarLibrary();
    toast("头像将在保存后清除。");
  });

  $("#avatarInput").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    addPhotoToLibrary(dataUrl, file.name || "头像");
    if (avatarUploadTarget === "user") {
      userProfile().avatar = dataUrl;
      avatarUploadTarget = "character";
      saveState();
      render();
      toast("我的头像已更新。");
      return;
    }
    if ($("#characterDialog").open) {
      draftAvatar = dataUrl;
      if (characterDraft) characterDraft.avatar = dataUrl;
      renderCharacterEditor();
      toast("头像已载入，保存角色卡后生效。");
      return;
    }
    activeCharacter().avatar = dataUrl;
    render();
  });

  $("#backgroundInput").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    const background = addPhotoToLibrary(dataUrl, file.name || "图片");
    if (!background) return;
    if (backgroundUploadTarget === "library") {
      saveState();
      render();
      toast("图片已加入照片库。");
      return;
    }
    if (backgroundUploadTarget === "thread") {
      const info = activeThreadInfo();
      info.thread.backgroundId = background.id;
      info.thread.updatedAt = nowIso();
    } else {
      state.settings.ui.backgroundId = background.id;
    }
    saveState();
    render();
    if ($("#threadDialog")?.open) openThreadDialog();
  });

  document.addEventListener("pointerdown", (event) => {
    if (state.settings.chat?.longPressActions === false) return;
    if (event.target.closest("[data-profile-character]")) return;
    if (event.target.closest("[data-speak-message]")) return;
    const message = event.target.closest("[data-selectable-message]");
    if (!message || state.currentView !== "chat") return;
    window.clearTimeout(longPressTimer);
    longPressTimer = window.setTimeout(() => openMessageActionMenu(message.dataset.selectableMessage), 520);
  });

  document.addEventListener("pointerup", (event) => {
    window.clearTimeout(longPressTimer);
  });

  document.addEventListener("pointercancel", () => {
    window.clearTimeout(longPressTimer);
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("/sw.js").catch(() => {});
}

function registerNativeNotificationBridge() {
  const localNotifications = window.Capacitor?.Plugins?.LocalNotifications;
  if (!localNotifications?.addListener) return;
  localNotifications.addListener("localNotificationActionPerformed", (event) => {
    const data = event?.notification?.extra || event?.notification?.data || {};
    navigateToNotificationThread(data);
  });
}

wireEvents();
render();
registerServiceWorker();
registerNativeNotificationBridge();

if (speechSupported()) {
  refreshSpeechVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    refreshSpeechVoices();
    if (state.currentView === "settings" && activeSettingsSection === "media" && activeSettingsItem === "media-voice") render();
  };
}

window.addEventListener("beforeunload", () => {
  closeConversationSession(activeConversationSession());
  saveState();
});

window.addEventListener("pagehide", () => {
  closeConversationSession(activeConversationSession());
  saveState();
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    closeConversationSession(activeConversationSession());
    saveState();
    return;
  }
  syncConversationSession();
  saveState();
});
