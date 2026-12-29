# LIVE LINK Bridge Desktop

Windows background companion for LIVE LINK V4. The website remains the control panel; this app runs in the Windows notification area and reads TikFinity's local WebSocket.

## Current development build

- Windows 10/11 x64
- TikFinity Desktop must be running on the same PC.
- Local control API binds only to 127.0.0.1:47821 and only accepts the production LIVE LINK website plus local Vite development origins.
- Bridge Token is encrypted with Electron safeStorage and is never sent to LIVE LINK website servers by the desktop app.
- TikFinity endpoint is restricted to ws://127.0.0.1:21213/.
- The website can check status and request connect/disconnect; events flow directly from the desktop worker to the LIVE LINK API.

## Build

CI builds a Windows x64 NSIS installer and publishes it as a temporary GitHub Actions artifact after each relevant change. A public website download link will be added only after the installer has been built and checked.



```sh
npm install
npm run build:win
```

The installer is written to `dist/`. The app currently runs in the system tray without a separate dashboard window.

## Important

This is an early Windows build. Verify the actual TikFinity payload format and perform a real TikTok LIVE end-to-end test before production use. No TikTok password is collected.
