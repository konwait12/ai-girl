# Virtual Girlfriend Mobile Product Roadmap

Last updated: 2026-06-07

## Read This First

Every future implementation pass for this app should read this document before changing code. It captures the product direction, the APK reference analysis, and the staged plan for turning the current local PWA into a richer mobile-first AI companion app.

Always keep the user-requested GitHub reference `konwait12/ai-girl` in view when planning feature breadth and information architecture: https://github.com/konwait12/ai-girl

The goal is not to copy another app's proprietary UI, code, assets, or exact product identity. The goal is to learn from the breadth and maturity of the referenced APK, then build our own local-first anime-style companion app with stronger structure, better memory, and more coherent mobile interaction.

## Product Direction

This is a local-first mobile AI companion app.

Core experience:

- The user can create and edit multiple character cards.
- Each character has exactly one visible conversation card in the message list.
- Each character can contain multiple chat archives inside that conversation.
- Group chats can be created freely and have scoped shared memories.
- Private chats and group chats can optionally inherit each other's memories.
- Characters should feel alive through event-driven behavior, not random canned responses.
- The app should feel like a mobile app, not a desktop web page squeezed into a phone shell.
- Keep the bundled example characters, example group chat, and default image library as starter/test content. Users can add their own characters, groups, and photos on top of them.
- The photo library is a shared local media vault. Default role images, default backgrounds, and user-uploaded images should be reusable for avatars, app backgrounds, chat backgrounds, and later stickers or message images.

Design direction:

- Anime-style, but restrained enough to remain usable.
- Game-save feeling plus mobile chat feeling.
- No visible copy that says the app is imitating another chat product.
- Avoid dumping every feature into the same screen.
- Prefer detail pages, sheets, segmented controls, and clear hierarchy over button piles.

Mobile operation rules:

- Treat the product as a phone app first, not a desktop page.
- Primary transient surfaces should open as bottom sheets or full-height mobile detail pages.
- Settings pages should use index entry -> category/detail -> single function screen, not expanded forms in one long page.
- Chat-related history should read like a chat replay, with management actions kept secondary.
- Keep headers, return/close controls, and destructive actions reachable without losing context.
- Respect safe areas for bottom navigation, composers, action bars, and sheet footers.
- Prefer 44px or larger touch targets, clear pressed states, and smooth single-direction transitions.
- Avoid hover-only affordances and desktop-style dense toolbars.
- Every multiline text editor should have a visible expand action that opens a full-screen editor on phones. The resize handle alone is not enough.
- Functional pages should use direct labels and actions. Avoid concept slogans, odd English eyebrow labels, or explanatory copy that does not help the user complete the current task.

Local-first constraints:

- Current implementation is a static PWA with browser storage.
- No required server for normal use.
- User supplies their own API key and model provider.
- Long-term Android features can be considered through a native wrapper, but the current app should remain useful locally in the browser.

## APK Reference Summary

Referenced file: the user-provided `base(1).apk` APK.

Static analysis found:

- Package: `com.shuoshuo.aiyu`
- Version: `2.7.7`
- App positioning: local companion / AI API interaction tool.
- No account system required, based on bundled agreement text.
- Server mainly used for update checks, based on bundled agreement text.
- APK is protected/obfuscated, so business code could not be fully read from plain DEX.

Confirmed exposed features from manifest, permissions, assets, and bundled agreements:

- Home/main activities.
- Chat settings.
- Chat search.
- Chat stats.
- Favorites.
- Forwarded-message detail.
- Image preview.
- Memory management.
- API connection testing.
- Voice testing.
- Voice call activity.
- Settings.
- Guide screen.
- Diagnosis screen.
- Crash/error screen.
- Developer and sponsor pages.
- Third-party SDK disclosure page.
- Proactive message receiver/service.
- Floating pet service.
- Desktop accessibility service.
- Device admin receiver.
- File provider.
- MLKit text recognition integration.
- Live2D local model import and display, described in agreements.
- Custom speech synthesis, including default SiliconFlow service and custom model/provider options, described in agreements.
- ONNX and sherpa-onnx assets, suggesting local speech/audio processing.
- Permissions for notifications, vibration, overlay window, foreground services, recording audio, external storage, exact alarms, boot completed, Bluetooth audio, usage stats, and device admin.

Reference lessons:

- The reference app is not just a chat surface. It is a complete mobile companion system with settings, diagnostics, permissions, active events, voice, Live2D, desktop pet behavior, and local data explanations.
- Its richness comes from independent feature modules and deep settings, not from one crowded chat toolbar.
- We should borrow the product completeness pattern, not its exact UI or protected implementation.

## GitHub Reference Sources

Primary GitHub reference requested by the user:

- `konwait12/ai-girl`: https://github.com/konwait12/ai-girl

Usage rules:

- Read this repository when network access or a local clone is available before planning large feature passes.
- Use it to compare feature breadth, information architecture, settings depth, and mobile interaction patterns.
- Do not copy its code, proprietary assets, exact product identity, or visible copy directly into this app.
- If the repository cannot be fetched in the current environment, keep the link in this roadmap and ask the user for a local clone only when detailed comparison is needed.
- Treat this reference as complementary to the APK analysis. The product should still keep its own local-first anime companion direction.

## Current App Baseline

Current source app:

- `virtual-girlfriend-mobile/public/app.js`
- `virtual-girlfriend-mobile/public/styles.css`
- `virtual-girlfriend-mobile/public/index.html`
- `virtual-girlfriend-mobile/public/sw.js`

Current running copy is usually synced to:

- `D:/project/virtual-girlfriend-mobile`

Current implemented themes and features include:

- Local-first PWA.
- Role cards.
- Private chats with multiple archives per character.
- Group chats.
- Contextual group reply selection.
- Auto-talk mode.
- Shared and scoped memories.
- Message long-press actions.
- Favorites, quote reply, pin, forward, screenshot, delete, multi-select.
- Per-thread background settings.
- Global non-chat background setting.
- Chat history search/sort/delete in thread settings.
- DeepSeek V4 Pro / Flash provider presets and OpenAI-compatible API support.
- 1M max context character cap at the code level.
- Cold launch defaults back to Home unless a URL deep link explicitly selects another view.
- PWA notification center, notification permission flow, in-app notification fallback, Service Worker notification click routing, and Capacitor LocalNotifications bridge preparation.
- Local companion event inbox for proactive private invites, infinite group talk, forwarded replies, private-to-group shares, and notification tests, with unread counts, open-thread routing, single delete, and clear-all.
- Local delayed follow-up queue for explicit reminders, later/tomorrow/follow-up topics, with a dedicated settings page, cancellation, cleanup, test trigger, and event/notification integration while the app is open.
- Layered advanced character card editor with separate pages for base info, persona, behavior, boundaries, media/voice/Live2D placeholders, and prompt template.
- Clean Liora app manifest, cache versioning, and cleaned static dialog copy.
- Per-thread chat settings now use a mobile settings directory with one detail page per function, including background, archives, history, favorites, media, memory, context compression, model prompt, stats, and cleanup.
- Bottom navigation now uses a dedicated "我的" personal center instead of exposing global settings as a root tab; user avatar, hobbies, persona, notification, chat, and proactive companion entries route into layered detail pages.
- Proactive companion frequency is configurable per app-open loop, including per-thread 24h limits and an explicit unlimited mode for users who accept higher API usage.
- Conversation session timing is tracked locally: each chat open/end is logged, significant gaps defaulting to over 5 hours can be written into the corresponding private or group memory, and prompts let each character decide how much the gap matters based on persona.
- Browser-local voice reply prototype: media settings expose Web Speech TTS voice selection, rate, pitch, testing, stop playback, chat bubble playback controls, long-press read-aloud, and optional auto-play for newly generated active-chat replies.
- Bottom navigation uses Home, Messages, Discover, Characters, and My. Memories are still important, but they live under My and relevant detail settings rather than as a bottom tab.
- My page is a compact mobile personal center with a small avatar/profile card and grouped menu rows, not a large all-in-one settings form.
- Discover now exists as a local social-style feed where the user can publish posts and characters can generate posts from their persona and recent context.
- Media settings include a shared photo library surface that shows bundled default assets and user-uploaded local images.

Known weaknesses:

- Some UI is still too crowded.
- Settings are not deep or organized enough.
- The memory model exists but is not yet presented as a mature product surface.
- Event-driven behavior needs to be more reliable.
- Media, voice, Live2D, diagnostics, and deeper Android-level features are mostly missing.
- Android native packaging is prepared but not generated; dependency installation and native notification channel resources still need a networked packaging pass.
- The current app still feels closer to a web prototype than a complete mobile app.

## Target Architecture

The product should be divided into explicit domains:

```mermaid
flowchart TD
  A["Mobile App Shell"] --> B["Home / Messages / Characters / Memories / Settings"]
  B --> C["Chat Domain"]
  B --> D["Character Domain"]
  B --> E["Group Domain"]
  B --> F["Memory Domain"]
  B --> G["Media Vault"]
  B --> H["Event Engine"]
  H --> I["Proactive Private Chats / Group Shares / Reminders"]
  C --> J["AI Provider Profiles"]
  D --> J
  E --> J
  F --> J
  K["Local Storage / Future IndexedDB"] --> C
  K --> D
  K --> E
  K --> F
  K --> G
```

Domain responsibilities:

- App Shell: navigation, page transitions, mobile viewport, global sheets and dialogs.
- Chat Domain: private messages, group messages, archives, history, message actions.
- Character Domain: character cards, persona, avatar, voice, Live2D profile, relationship defaults.
- Group Domain: group roster, group topic, scoped shared memories, group events.
- Memory Domain: summaries, key records, relationship memories, group memories, compression.
- Media Vault: local images, avatars, backgrounds, generated screenshots, attachments.
- Event Engine: proactive private messages, group sharing, mention handling, delayed follow-ups.
- Provider Profiles: model settings, API keys, per-thread provider/model selection, connection tests.

## Phase Plan

### v36: Foundation And Mobile Structure

Goal: stop piling features into one surface and establish real app hierarchy.

Build:

- Bottom navigation: Home, Messages, Characters, Memories, Settings.
- Message list with one card per character and one card per group.
- Chat detail page/sheet for each private or group thread.
- Central settings index with clear sections.
- Remove redundant action entry points where a detail page already covers them.
- Keep mobile-first spacing and page transitions.

Chat detail should include:

- Background.
- Chat archives.
- Chat history.
- Favorites.
- Media.
- Memory.
- Model/API.
- Delete/clear records.

### v37: Mature Chat Operations

Goal: make the chat system comparable to a mature mobile chat app without copying proprietary UI.

Build:

- Full chat history page with date grouping.
- Search with jump-to-message.
- Favorites center.
- Forwarded-message detail page/sheet.
- Image preview.
- Per-thread media gallery.
- Chat stats: message counts, active days, top participants, recent events.
- Cleaner long-press action flow.

### v38: Memory Center

Goal: turn memory from hidden prompt text into a readable/editable product surface.

Build:

- Dedicated Memories tab.
- User key memories.
- Per-character private memories.
- Per-group shared memories.
- Per-character-in-group memories.
- Locked important memories.
- Auto-compressed archive viewer.
- Memory source labels, such as private chat, group chat, manual, compressed summary.
- Editing, deleting, locking, and searching memories.

Memory types:

- Facts.
- Relationship state.
- Emotional notes.
- Promises and unfinished events.
- Secrets.
- Shared stories.
- Long-term preferences.

### v39: Event Engine

Goal: make characters act from context and memory instead of flat randomness.

Build:

- Mention-aware speaker selection.
- Private-to-group sharing events.
- Group-to-private invite events.
- Delayed follow-up events.
- Event inbox.
- Configurable proactive behavior.
- Per-character sharing tendencies.
- Secret/private-topic handling based on personality.

Event rules:

- If the user clearly asks a named character to respond, that character should respond first.
- If the user asks a private character to say something in a group, a group message event should be created.
- Group events should write to the group's scoped memory, not a global shared bucket.
- Private events should update that character's private memory and optional group-related member memory.

### v40: Advanced Character And User Cards

Goal: make character cards deep enough to drive behavior.

Build:

- User persona card.
- Character speech style.
- Group behavior style.
- Relationship stance.
- Initiative level.
- Emotional tendency.
- Likes/dislikes.
- Boundaries and secrets.
- Default background.
- Voice profile placeholder.
- Live2D profile placeholder.
- Prompt template selection.

Prompt template groups:

- Private chat.
- Group chat.
- Autonomous group talk.
- Proactive private invite.
- Private-to-group sharing.
- Memory extraction.
- Context compression.

### v41: Voice And Media Prototype

Goal: add the UI and data model for voice/media before native Android work.

Build:

- TTS provider settings.
- Voice profile per character.
- Voice reply toggle.
- Voice message placeholder UI.
- Image attachment and local gallery.
- Background library manager.
- Avatar/background import management.
- Model file placeholder for future native/local import.

v41 starting status:

- Settings -> Media and Voice -> Voice Reply now uses browser-local Web Speech TTS for an immediately usable local prototype.
- Voice settings include support status, voice list, provider/model notes, rate, pitch, test text, test playback, and stop playback.
- Assistant chat bubbles can show a voice playback chip when enabled, and the long-press message menu can read a message aloud.
- Auto-play can speak newly generated assistant messages only when the user is currently in that chat, avoiding surprise playback from background notifications.
- Character cards already keep voice provider/name/sample text; the character media editor can test a character voice sample against the global browser TTS settings.
- Remaining v41 work: attach local images directly from the composer, build a proper media vault over IndexedDB, improve gallery cleanup, and prepare native TTS/provider integration for Android.

### v42+: Native Android Wrapper Exploration

Goal: evaluate which APK-like features require a native wrapper.

Possible path:

- Capacitor or similar wrapper.
- Local file picker and persistent file access.
- System notifications.
- Background tasks.
- Microphone input.
- Better media storage.
- Optional desktop pet / overlay feature.

High-permission features such as accessibility, device admin, lock screen, usage stats, and overlay should not be rushed. If implemented later, they must have clear consent, simple exit, transparent permissions, and no destructive behavior.

## Settings Center Target

The final settings center should include:

- API and Models.
- Memory.
- Appearance.
- Chat.
- Proactive Companion.
- Media.
- Data and Backup.
- Diagnostics.
- About and Local Privacy.

API and Models:

- Multiple provider profiles.
- Per-character and per-group model selection.
- Connection tests.
- Context defaults.
- Cost and token-use hints.

Memory:

- Private memory inheritance.
- Group memory inheritance.
- Shared group memory scope.
- Auto-compression threshold.
- Key memory extraction.
- Manual memory editing.

Appearance:

- Global non-chat background.
- Per-chat background remains in chat detail.
- Theme preset.
- Bubble style.
- UI density.
- Motion intensity.

Chat:

- Archive behavior.
- History search.
- Favorites.
- Message action defaults.
- Read/unread and pin behavior.

Proactive Companion:

- Active private invites.
- Group sharing.
- Infinite group talk.
- Frequency.
- Quiet hours.
- Character initiative.

Media:

- Avatar library.
- Background library.
- Chat image gallery.
- Attachment cleanup.

Data and Backup:

- Export.
- Import.
- Reset.
- Storage usage.
- Future encryption option.

Diagnostics:

- API connection test.
- Storage health.
- Version.
- Error log.
- Provider response debug.

## Implementation Rules

- Read this file before each new implementation pass.
- Keep visible UI text original; do not mention imitation of another product.
- Do not copy proprietary APK UI, code, assets, names, or exact interaction flows.
- Keep one visible conversation card per character.
- Put per-chat background inside that chat's detail/settings, not global settings.
- Global background affects non-chat pages only.
- Group shared memories are scoped per group.
- A character can have different member memories in different groups.
- Shared stories must be generated from the current group and its current members. Do not bake a fixed cast, fixed work, or fixed sample group into product-level memory UI.
- User persona is part of the prompt context and must be distinguishable from character speech.
- Parenthesized user behavior should be treated as action, not spoken dialogue.
- Prefer adding structured data and detail pages over adding more loose buttons.
- For large data growth, plan migration from localStorage to IndexedDB.

## Immediate Next Build

Current implementation pass: v40.

v36 status:

- Bottom navigation, Memories tab, Settings hub, one visible row per character, group rows, and thread detail entry points are in place.
- Character and group row overflow actions now open detail pages instead of duplicating visible controls.
- Per-thread backgrounds remain inside the corresponding chat detail. Global background remains for non-chat pages.

v37 primary deliverable:

- Mature per-thread operations inside the private/group chat detail surface.
- Chat detail should present stats, favorites, media/background, model prompt overrides, context compression, memory, history search, archive switching, and scoped clearing in a coherent mobile layout.

v37 acceptance checks:

- Message page stays clean and does not regain top-level button clutter.
- Each character still has one visible conversation row; multiple archives are managed inside detail.
- Private and group thread detail both have useful stats, favorites, media, memory, history, model, and cleanup sections.
- Clearing current chat records does not delete character memories or group memories.
- Per-thread model instruction enters the prompt only for that thread.
- Forwarded messages render as structured cards with a detail sheet, and model context still receives the forwarded source messages.
- The running local copy is synced after source changes so the in-app browser can refresh directly.

v38 starting status:

- Memories tab has a search bar for filtering private and group memories by names, stories, summaries, and group notes.
- Memories tab exposes the user's core long-term memo for direct editing, while per-character and per-group memory remains scoped inside each thread detail.
- Settings Center now uses a two-level mobile structure: the top level shows category entries and summaries, while API, persona, memory routing, appearance, data, and diagnostics open as separate detail pages.
- Recovery note, 2026-06-07: `app.js` was restored from the Codex browser cache after a zero-byte sync incident. The current runnable v44 has the expanded Settings Center, Chat, Proactive Companion, Media/Voice, Local Privacy modules, and full-screen textarea editing restored.
- Update, 2026-06-07: the fully three-level settings structure has been reintroduced for the global settings center: total settings -> category -> individual setting item page. API, user persona, chat, proactive companion/notifications, memory, appearance, media/voice, local privacy, data backup, and diagnostics all now use category indexes before showing controls.
- Chat settings can affect parentheses-as-action parsing, Enter-to-send, long-press actions, forwarded-message replies, history grouping, and export/import privacy defaults.

v39 starting status:

- The active companion event inbox now exists under Settings -> Proactive Companion -> Event Inbox.
- Event records are written from the shared notification/event path before notification suppression, so muted/foreground/denied-notification cases still preserve the fact that an event happened.
- The inbox keeps up to 200 records, shows unread counts, marks records read when opened, can jump to the related private/group thread, and supports single delete or clear-all.
- Delayed follow-up now has its own Proactive Companion detail page. Strong reminder/later/tomorrow/follow-up cues can schedule a local queue item, the queue can be inspected or cancelled, a test item can be created, and due items write back into the matching private or group chat before producing an event/notification. Browser/PWA follow-ups only run while the app is open; closed-app background follow-up remains an Android native phase item.

v40 starting status:

- Character cards now have a structured `profile` object for speech style, group style, relationship stance, initiative level, emotional tendency, likes/dislikes, boundaries, secrets, sharing tendency, voice placeholders, Live2D placeholders, and prompt template.
- Existing characters are migrated with default profile values; new characters save the same structure.
- The character editor is now layered as a mobile directory with one detail page per editing area instead of a single crowded form.
- Private chat, group chat, autonomous talk, and proactive event prompts read the advanced character profile. Group speaker selection and proactive sharing chances also use initiative and sharing tendency.
- User persona now has a structured profile with separate fields for display name, calling preference, self introduction, role in chats, conversation style, emotional needs, daily rhythm, relationship, preferences, likes/dislikes, privacy rules, secrets, goals, and follow-up preferences.
- Settings -> My Persona is layered into individual detail pages instead of a crowded form, and the expanded user profile is injected into private and group prompts so models distinguish the real user from character cards and group members.
- Update, 2026-06-07: the bottom navigation's settings slot has been replaced with "我的", a personal center with avatar/profile entries and shortcuts into layered settings. Proactive companion settings now include an unlimited 24h mode, app-open idle messages, Android keep-alive preference text, and a dedicated conversation-time memory page.
- Update, 2026-06-07: conversation open/end sessions are stored under local event state. When the gap from the previous close exceeds the configurable threshold, the app writes a compact time-memory line into the relevant private or group memory so future prompts can read it without turning it into a chat bubble.
- Remaining v40 work: per-character prompt template library UI, better profile previews on the character list, and deeper per-character initiative controls for how strongly each character reacts to long absences.
