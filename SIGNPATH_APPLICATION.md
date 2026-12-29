# SignPath Foundation application preparation

This document is the project information to use when applying for free open-source code signing. It is not evidence of acceptance.

## Project

- Product: LIVE LINK Bridge
- Repository: https://github.com/sarawut60225440-create/001
- License: MIT
- Maintainer: individual developer
- Platform: Windows 10/11 x64
- Artifact: NSIS installer (EXE)
- CI: GitHub Actions, GitHub-hosted Windows runner
- Build workflow: .github/workflows/build-windows.yml

## Scope and data handling

LIVE LINK Bridge is a desktop companion for LIVE LINK V4. It connects to TikFinity Desktop on the same computer and forwards user-authorized LIVE event data and heartbeats to the LIVE LINK V4 backend. Depending on the events received, this may include TikTok user identifiers, display names, gift details, and chat/comment content. It does not request TikTok passwords. The Bridge Token is stored using Electron safeStorage and is sent to the backend over HTTPS.

See PRIVACY.md and SECURITY.md for the user-facing disclosures and current limitations. The application has not yet completed an independent security review or full end-to-end validation.

## Build and release integrity

- Source and build workflow are public in this repository.
- Windows installers are built by GitHub-hosted Actions runners.
- The workflow uploads an unsigned installer artifact and computes SHA-256 checksums.
- Optional SignPath submission is prepared but remains inactive until the project is accepted and the SignPath organization/project/policy identifiers and API token are configured as GitHub repository variables/secrets.
- No certificate, private signing key, or API token is stored in source control.
- Releases must be reviewed before signing and publishing.

## Required attribution

If accepted, add this exact attribution to the release/download page and code-signing policy:

> Free code signing provided by SignPath.io, certificate by SignPath Foundation

Do not display this attribution as an active signing claim before acceptance and before a signed release exists.

## Application checklist

1. Create a SignPath account with the maintainer's own email and enable MFA.
2. Apply to the SignPath Foundation free open-source code-signing program as an individual maintainer.
3. Provide the public repository URL above and confirm the MIT license.
4. Explain that the app sends TikFinity event data and heartbeats to its companion backend as described in PRIVACY.md; do not claim that it makes no network transfers.
5. Disclose that the software is early development software and list the remaining validation work.
6. If accepted, configure the GitHub trusted build system and SignPath project for this repository, with a Windows installer artifact configuration and a release signing policy.
7. Add the SignPath organization ID, project slug, and signing-policy slug as GitHub Actions repository variables named `SIGNPATH_ORGANIZATION_ID`, `SIGNPATH_PROJECT_SLUG`, and `SIGNPATH_SIGNING_POLICY_SLUG`.
8. Add the API token as a GitHub Actions repository secret named `SIGNPATH_API_TOKEN`. Never share it in chat or commit it.
9. Run the workflow, verify origin metadata and the signing request, approve according to the configured policy, and verify the resulting Authenticode signature before publishing.

Acceptance and signing are controlled by SignPath Foundation. Public source availability alone does not guarantee acceptance or eliminate Windows SmartScreen warnings.
