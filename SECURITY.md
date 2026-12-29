# Security Policy

## Current status

LIVE LINK Bridge is early development software and has not completed an independent security audit. Do not treat it as production-ready.

## Reporting a vulnerability

Please do not publish credentials, Bridge Tokens, personal data, or exploitable details in a public issue. Until a private security contact is published, report only a high-level description in a repository issue and ask for a private reporting channel. Do not attach real TikTok LIVE payloads containing personal data.

## Important safeguards

- Never commit Bridge Tokens, signing certificates, passwords, API keys, or environment files.
- Do not expose the local control API beyond loopback.
- Keep dependencies updated and review dependency advisories.
- Validate TikFinity message size and structure before processing.
- Test reconnect, duplicate delivery, and offline queue behavior before any production use.
