# Android Capacitor Preparation

This project is still a local-first PWA. Android native capabilities are prepared through `capacitor.config.json` and the front-end notification bridge in `public/app.js`.

## Native Notification Target

- App id: `app.liora.archive`
- App name: `Liora Archive`
- Web directory: `public`
- Notification channel id used by the app: `liora-companion`
- Notification click payload fields: `threadType`, `chatId`, `characterId`, `groupId`, `url`

## Install When Native Packaging Is Needed

Run these from `virtual-girlfriend-mobile` after network access is available:

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/local-notifications
npx cap add android
npx cap sync android
```

Then configure Android notification icons in the generated Android project. The browser/PWA build will keep working without these packages.

## Runtime Behavior

- In browser/PWA mode, notifications use the Web Notification API and `sw.js` notification click routing.
- In Android Capacitor mode, the app first tries `LocalNotifications.schedule`.
- If native notification permission is denied or unavailable, the app falls back to PWA notifications and then in-app toasts.
- Long-running background behavior is still constrained by Android power management; exact alarms, boot receivers, foreground services, overlays, voice calls, and desktop-pet behavior should be added as separate permission-gated modules.
