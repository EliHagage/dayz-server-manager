# R5.2 beta — Expansion startup hotfix

The retired manager adapter @DayZServerManagerExpansion no longer loads through manager-generated mod lists. Its bundled PBO is an inert replacement. Official Expansion mods and base manager reporting are unchanged. Expansion-specific vehicle tracking is temporarily unavailable. Stop the manager and DayZ before updating, back up the executable and configuration, and test in a separate installation. Remove only @DayZServerManagerExpansion from external launch scripts. If a manually loaded old adapter folder remains, move it aside while the server is stopped. Do not remove official Expansion mods. Live DayZ acceptance remains pending.

# DataPro DayZ Server Manager — release candidate

This fork preserves the original MIT-licensed project by mr-guard and contributors. Original repository: https://github.com/mr-guard/dayz-server-manager

## Status

Development candidate, not a stable release. A successful build and unit tests do not establish compatibility with a running DayZ server. The legacy Expansion reporting integration is opt-in and requires separate verification. Node 16 is end-of-life; do not expose the manager's web interface directly to the internet. Use a trusted local network or authenticated HTTPS reverse proxy.

## Safe installation and rollback

1. Back up the existing manager executable, server-manager.json, databases, server profiles, mission files, keys, mods and persistence data. Keep credentials private.
2. Extract the candidate into a separate folder. Do not overwrite a working installation. Use a separate test configuration and distinct game, query, RCon and web ports. Do not point the candidate at production storage.
3. Compare the ZIP SHA-256 against the accompanying checksum. Preserve Steam Guard authentication; provide credentials only to the trusted local installation.
4. Run the manager from the test folder and inspect its logs. If testing fails, stop the test instance and continue using the unchanged original installation.

## Release gates

- Windows executable builds and the full backend suite passes.
- Start/stop/restart on an isolated Windows DayZ server; a failed process query must never spawn a duplicate server.
- Verify SteamCMD login, app installation/update and Workshop download/update.
- Verify player counts and RCon, dashboard metrics and graceful shutdown.
- Test Types XML editing on a case-sensitive Linux filesystem, including backup and malformed input.
- Test the target DayZ build with actual Expansion packages, including player/vehicle reporting. Do not enable the legacy Expansion integration unless compatible.
- Verify release ZIP contents and checksum. Publish as a candidate until the live tests pass.

## Repairs through R4

Windows process detection, startup and restart protection, SteamCMD batch handling, multiword Discord messages, CPU settings and metrics, report retry handling, Linux filename casing, Types editor load safeguards, RCon timeout handling, event dispatch and configuration reload.
