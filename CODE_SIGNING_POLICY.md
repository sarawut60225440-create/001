# Code Signing Policy

## Current status

LIVE LINK Bridge is preparing an application to the SignPath Foundation code-signing program. The project has **not** been accepted, and no current installer is represented as signed by SignPath Foundation.

Until an application is approved and a signed release is published:
- Windows installers may be unsigned.
- Windows SmartScreen may display an unknown-publisher or reputation warning.
- Users should download only from the official GitHub Releases page and verify the published SHA-256 checksum.
- Do not disable Microsoft Defender, SmartScreen, or other security protections to install this software.

If the project is accepted, the release page and this policy will be updated to include the required attribution:

> Free code signing provided by SignPath.io, certificate by SignPath Foundation

Signing will be limited to binaries built from the public source in this repository through the documented build process. Signing credentials and private keys will never be committed to this repository.
