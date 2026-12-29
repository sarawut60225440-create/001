# Privacy Notice — LIVE LINK Bridge

Last updated: 2026-12-29

## What the Bridge does

LIVE LINK Bridge is a desktop companion operated by the user. It reads event messages from the user's local TikFinity Desktop WebSocket and, after the user connects a LIVE LINK Bridge Token, sends supported event data and periodic connection heartbeats to the LIVE LINK V4 API.

## Data the Bridge may transmit

Depending on the TikFinity event and fields provided by TikFinity, the Bridge may transmit:
- Event type and event timestamp.
- TikTok user identifier and display name supplied by TikFinity.
- Gift name, gift identifier, gift count, and related gift metadata.
- Like count, comment text, and other supported event payload fields.
- A Bridge Token in an HTTPS request header to authenticate the user's Bridge source.
- Periodic heartbeat requests to maintain the source connection.

The Bridge does not ask for or collect a TikTok password.

## Local storage

The desktop app stores the Bridge Token using Electron's safeStorage facility in the operating system's application data directory. Pending events are queued locally so that temporary network interruptions do not immediately discard them. The local queue may contain TikFinity event data.

## Network destinations

The desktop app connects to the local TikFinity WebSocket at 127.0.0.1:21213 and sends Bridge API requests to the LIVE LINK V4 API endpoint configured in the application source. The website uses a loopback-only local control API at 127.0.0.1:47821.

The Bridge is designed to transmit event data to the LIVE LINK V4 service as part of the connection explicitly initiated by the user. This notice does not claim that the wider LIVE LINK V4 service has no other data processing; refer to that service's own privacy information.

## User controls

The user can disconnect the Bridge from the LIVE LINK website or stop the desktop app. Removing the Bridge source from the LIVE LINK account should also revoke its server-side access. Users should disconnect and revoke a source before uninstalling or disposing of a computer.

## Current limitations

This is an early development build. The exact TikFinity payload fields and all data-handling paths are still undergoing verification. Do not use it to transmit sensitive personal information. A fuller privacy review will be published before production release.

## Contact

For privacy questions, open an issue in this repository without including Bridge Tokens, private account information, or raw LIVE event data.
