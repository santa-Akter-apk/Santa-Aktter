# Multi WhatsApp Web (Android)

A free, ad-free Android WebView container with five separate Android WebView data-directory processes. Each account session signs in independently at the official https://web.whatsapp.com/ site; scan the QR using WhatsApp > Linked devices > Link a device.

## Build

Requirements: Android SDK (API 35), JDK 17, Gradle 8.9+.

```bash
gradle assembleDebug
```

APK output: `app/build/outputs/apk/debug/app-debug.apk`.

## GitHub Actions

Push this project to a GitHub repository's `main` branch or run the **Build Android APK** workflow manually. Download the `MultiWhatsAppWeb-debug-apk` artifact from the workflow run.

## Important limitations

- This is an independent browser wrapper, not an official WhatsApp app and not affiliated with Meta/WhatsApp.
- WhatsApp controls whether Web sessions are accepted and may change its web requirements. Linking unofficial wrappers may create account/security risk; use the official WhatsApp apps or browser if reliability is essential.
- Android process management, WebView provider versions, device memory, and WhatsApp's policies can affect simultaneous sessions. Five app slots do not guarantee five concurrent logged-in sessions.
- This starter build does not claim background message notifications, chat scraping, or automatic login. QR linking is manual and remains controlled by WhatsApp.
- The app has no ads, analytics SDK, subscription, or payment code.
