# LIVE LINK Bridge

A Windows desktop companion for LIVE LINK V4. It connects to the locally running TikFinity Desktop WebSocket and forwards supported LIVE events to the LIVE LINK Bridge API for delivery to the corresponding Roblox room.

> **Early development software.** This source release is provided for testing and review. TikFinity payload compatibility, queue recovery, security hardening, Windows installation, and end-to-end LIVE-to-Roblox behavior still require validation. Do not use it for production-critical workflows yet.

## Scope and architecture

- Runs on Windows 10/11 x64 as a tray application.
- Connects only to TikFinity on the local computer (ws://127.0.0.1:21213/).
- The website communicates with the local Bridge API on 127.0.0.1:47821.
- Bridge events and heartbeats are sent outbound to the LIVE LINK V4 API using a per-source Bridge Token.
- The Bridge Token is stored using Electron safeStorage; it is not placed in website JavaScript.
- No TikTok password is requested or collected.
- This repository contains Bridge source only. LIVE LINK V4 website, backend, database schema, Roblox server code, and deployment secrets are maintained separately and are not included here.

## Requirements

- Windows 10 or Windows 11, 64-bit.
- TikFinity Desktop installed and running on the same computer.
- A LIVE LINK V4 account, an eligible room, and a Bridge Token created by the LIVE LINK V4 website.

## Development

    npm install
    npm start

Build a Windows x64 installer:

    npm run build:win

The installer is generated in dist/.

## Event support

The current adapter maps TikFinity gift, like, follow, share, chat, and subscribe messages. Payload field names can vary by TikFinity version and must be verified against real, consented test events. Unsupported messages are ignored.

## Security notes

- Keep Bridge Tokens private. Never paste them into an issue, chat, screenshot, or source file.
- The local control API is intended for the LIVE LINK website and binds to loopback only.
- The app forwards TikFinity event data to the LIVE LINK API. This can include TikTok user identifiers/display names and gift/comment details supplied by TikFinity.
- The current prototype has not completed an independent security review. Review SECURITY.md before testing.
- Do not assume an unsigned installer is safe merely because the source is public. Verify release checksums and obtain installers only from the official release page.

## Privacy

See PRIVACY.md.

## Code signing

See CODE_SIGNING_POLICY.md. The project has not yet been accepted into the SignPath Foundation program; no claim is made that current installers are signed or SmartScreen-reputation approved.

## License

This Bridge source is licensed under the MIT License. See LICENSE.
