# DataPro DayZ Server Manager

[![Public beta](https://img.shields.io/badge/Release-R5.1%20Public%20Beta-orange)](https://github.com/EliHagage/dayz-server-manager/releases/tag/datapro-r5.1-beta)
[![Windows x64](https://img.shields.io/badge/Windows-x64-blue)](https://github.com/EliHagage/dayz-server-manager/releases/tag/datapro-r5-beta)
[![Tests](https://img.shields.io/badge/R5%20tests-217%2F217%20passed-brightgreen)](https://github.com/EliHagage/dayz-server-manager/actions/runs/46682310622)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![Downloads](https://img.shields.io/github/downloads/EliHagage/dayz-server-manager/total)](https://github.com/EliHagage/dayz-server-manager/releases)

Free, open-source server installation, monitoring and administration software for DayZ Standalone. Manage server updates, Workshop mods, scheduled restarts, backups, RCon, Discord and a browser-based control panel from a single application.

DataPro is an independently maintained fork of [DayZ Server Manager by mr-guard and contributors](https://github.com/mr-guard/dayz-server-manager). It is not an official Bohemia Interactive or Valve product.

## Download — Windows Public Beta

**[Download R5.1 Public Beta for Windows x64 (ZIP)](https://github.com/EliHagage/dayz-server-manager/releases/download/datapro-r5.1-beta/server-manager-windows-candidate.zip)**

[R5.1 release notes](https://github.com/EliHagage/dayz-server-manager/releases/tag/datapro-r5.1-beta) · [R5.1 SHA-256 checksum](https://github.com/EliHagage/dayz-server-manager/releases/download/datapro-r5.1-beta/server-manager-windows-candidate.zip.sha256)

R5.1 is now published after successful build and executable smoke checks. It adds personal PayPal support buttons, without experimental R6 game changes. The original [R5 Windows ZIP](https://github.com/EliHagage/dayz-server-manager/releases/download/datapro-r5-beta/server-manager-windows-candidate.zip) remains available for rollback.

[Release notes and all downloads](https://github.com/EliHagage/dayz-server-manager/releases/tag/datapro-r5-beta) · [SHA-256 checksum](https://github.com/EliHagage/dayz-server-manager/releases/download/datapro-r5-beta/server-manager-windows-candidate.zip.sha256) · [Beta feedback](https://github.com/EliHagage/dayz-server-manager/pull/1) · [Bug tracker and fix status](BUG_TRACKER.md)

> **Public beta — December 1, 2026.** The Windows build, all 217 automated backend tests and clean executable smoke tests passed. Live DayZ installation, Workshop updates, DayZ 1.29 compatibility, Expansion reporting and Linux runtime testing are not yet fully verified. Test in a separate installation before using this build on a production server.

The default branch (`master`) now contains the R5 beta source. The published binary was built from [the R5 release tag](https://github.com/EliHagage/dayz-server-manager/tree/datapro-r5-beta). See the [development branch](https://github.com/EliHagage/dayz-server-manager/tree/datapro/r5-release-prep) and [merged R5 pull request](https://github.com/EliHagage/dayz-server-manager/pull/1) for ongoing work.

## Support development

DataPro DayZ Server Manager is free and open source. If you find it useful and would like to support continued development, bug fixes and testing, voluntary contributions are appreciated.

**[Support via PayPal.Me](https://www.paypal.com/paypalme/LionOfIsrael880?country.x=CA&locale.x=en_US)**

Alternatively, [send money through PayPal](https://www.paypal.com/ca/digital-wallet/send-receive-money/send-money) using the email below.

Sign in to PayPal, choose Send & Request, enter **elibond@hotmail.com** as the recipient, verify the recipient and choose the amount. Select the appropriate payment type under PayPal's terms. Contributions are optional and are never required to download or use the software.

## Contents

- [Support development](#support-development)
- [What's new in R5](#whats-new-in-r5)
- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Updating and rollback](#updating-and-rollback)
- [Configuration](#configuration)
- [SteamCMD](#steamcmd)
- [Linux and Docker](#linux-and-docker)
- [Security](#security)
- [Known limitations](#known-limitations)
- [Bug tracker and fix status](BUG_TRACKER.md)
- [Development](#development)
- [Contributors and Credits](#contributors-and-credits)
- [Support and license](#support-and-license)

## What's new in R5

- Windows process detection falls back to PowerShell CIM when WMIC is missing or unusable.
- Failed process queries are not treated as a confirmed stopped server.
- Improved restart and shutdown handling, update failure handling and configuration reload behavior.
- SteamCMD batch validation and progress handling improvements.
- RCon command timeouts, multi-byte text handling and multipart response safeguards.
- Multiword Discord global messages, CPU reserved-core settings and CPU metric fixes.
- Improved in-game report retry handling and dashboard metric collection.
- Case-insensitive mission filename resolution on Linux, Types XML editor load safeguards and backups enabled by default in the editor.
- Legacy Expansion reporting is explicitly opt-in to reduce compatibility problems.

### Verification

| Check | R5 result |
| --- | --- |
| Windows dependency installation and TypeScript compilation | Passed |
| Automated backend suite | 217/217 passed |
| Web UI compilation and PBO packaging | Passed |
| Windows EXE and ZIP generation | Passed |
| SHA-256 verification | Passed |
| Packaged EXE help and first-run configuration | Passed |
| Live DayZ, SteamCMD and Workshop acceptance tests | Pending |
| Expansion and Linux runtime acceptance tests | Pending |

[Windows build log](https://github.com/EliHagage/dayz-server-manager/actions/runs/46682310622) · [Packaged EXE smoke test](https://github.com/EliHagage/dayz-server-manager/actions/runs/46683499180)

## Features

The following capabilities are inherited from the original project; their live operation is still subject to the beta limitations above.

- Automated SteamCMD and DayZ server installation, updates and Workshop mod management.
- Support for local mods, server-only mods and custom server launch parameters.
- Watchdog with automatic restart, restart lock and scheduled tasks.
- Browser-based administration, role-based access, RCon commands and REST API.
- Player lists, system metrics, game logs, map reporting and Types XML editing.
- Discord bot integration, global messages, player moderation, scheduled backups and hooks.
- Multiple instances using separate configurations, directories and ports.

### Web interface

The following screenshots are from the original project and may differ from R5.

![Original dashboard](resources/webui_dashboard_screen.png)
![Original Types XML editor](resources/webui_types_editor_screen.png)

<details>
<summary>More original interface screenshots</summary>

![System metrics](resources/webui_system_screen.png)
![Server logs](resources/webui_logs_screen.png)
![Map](resources/webui_map_screen.png)
![Settings](resources/webui_settings_screen.png)

</details>

## Requirements

- Windows x64 computer or server with permission to run applications and install DayZ server prerequisites.
- Sufficient disk space and network access for the game server, Workshop mods and backups.
- Steam credentials as required for SteamCMD; a Steam account that owns DayZ is needed for Workshop content requiring ownership.
- No separate Node.js installation is needed for the packaged Windows executable.
- Hosted game servers that do not permit running arbitrary applications are not supported.

The R5 build was verified on a Windows Server 2022 CI runner. Other Windows versions require testing.

## Installation

1. Download the R5 ZIP and its checksum from the release page above.
2. Verify the ZIP in PowerShell, then compare the displayed hash with the downloaded checksum file:

   ```powershell
   Get-FileHash .\server-manager-windows-candidate.zip -Algorithm SHA256
   Get-Content .\server-manager-windows-candidate.zip.sha256
   ```

3. Extract into a dedicated test folder, for example `C:\DayZ-Manager-R5-Test`. Do not overwrite an existing installation.
4. Open a terminal in that folder. Run `.\dayz-server-manager.exe --help` to check the supported options.
5. Run the executable once to generate `server-manager.json`. It exits after creating the initial configuration.
6. Review the generated file, set your server paths, credentials, ports and administrator settings. Keep the test instance separate from production.
7. Start the manager from the directory containing that configuration. For initial testing use `--start-locked --skip-events` to suppress automatic server starts and scheduled events. Note that these flags do not suppress initial SteamCMD/setup activity; use `--skip-init` as well if you intend to skip the initial requirements and installation checks.
8. Once you have reviewed the configuration and are ready for a live test, restart with the desired options. The local web UI is normally at `http://127.0.0.1:2313` for game port 2302, unless `webPort` is set explicitly.

The executable is unsigned. A checksum verifies file integrity, not publisher identity. Download only from this repository and do not disable antivirus or operating-system protections to run it.

## Updating and rollback

- Stop the relevant manager and game server safely before replacing files.
- Back up the executable, `server-manager.json`, databases, profiles, missions, keys, mods and persistence/storage data.
- Extract the beta to a separate directory. Compare the new configuration template with your existing settings instead of blindly overwriting it.
- Test with separate paths and ports; do not point the beta at production data.
- If testing fails, stop the test instance and return to the unchanged original installation.

See the [release candidate installation and acceptance checklist](https://github.com/EliHagage/dayz-server-manager/blob/datapro-r5-beta/RELEASE-CANDIDATE.md).

## Configuration

The manager reads `server-manager.json` from its working directory. Use the generated file as the authoritative configuration template. Examples below are partial settings to merge into that file, not complete configurations.

| Setting | Purpose |
| --- | --- |
| `instanceId` | Unique instance name |
| `admins` | Web UI user IDs, passwords and roles |
| `serverExe`, `serverCfgPath` | Server executable and configuration filename |
| `serverPort`, `webPort`, `rconPort` | Separate game, web and RCon ports |
| `publishWebServer` | Enable binding to non-loopback interfaces; keep false for local testing |
| `rconPassword` | Unique RCon password |
| `steamUsername`, `steamPassword` | SteamCMD credentials |
| `steamWsMods`, `steamWsServerMods` | Workshop mod IDs and server-only Workshop mods |
| `localMods` | Manually installed mods |
| `events`, `hooks` | Scheduled events and external programs |
| `discordBotToken`, `discordChannels` | Discord integration |
| `ingameReportEnabled` | Enable the bundled reporting mod |
| `ingameReportExpansionCompat` | Legacy Expansion reporting adapter; false by default in R5 |

### Server configuration and users

Set `serverCfg.hostname`, `serverCfg.password` and `serverCfg.passwordAdmin` as needed. Set `serverCfg` to `null` if you manage your existing server CFG manually; otherwise the manager can rewrite it.

Example user configuration:

```json
{
  "admins": [
    {
      "userId": "server-admin",
      "userLevel": "admin",
      "password": "REPLACE_WITH_A_UNIQUE_STRONG_PASSWORD"
    },
    {
      "userId": "viewer",
      "userLevel": "view",
      "password": "REPLACE_WITH_ANOTHER_UNIQUE_PASSWORD"
    }
  ]
}
```

Roles are `admin`, `manage`, `moderate` and `view`. Assign only the access each user needs. For multiple instances, use distinct game, query, RCon and web ports and separate directories.

### Mods

```json
{
  "localMods": ["@MyLocalMod"],
  "steamWsMods": [
    "1559212036",
    {
      "workshopId": "1565871491",
      "name": "BuilderItems"
    }
  ],
  "steamWsServerMods": []
}
```

Verify Workshop IDs, mod dependencies, licensing and load order for your chosen DayZ version. Local mods are maintained manually. Server and mod update checks can be controlled using the generated configuration.

### Scheduled events and hooks

```json
{
  "events": [
    {
      "name": "Restart every four hours",
      "type": "restart",
      "cron": "0 */4 * * *"
    },
    {
      "name": "Welcome message",
      "type": "message",
      "cron": "*/15 * * * *",
      "params": ["Welcome to our DayZ server!"]
    }
  ],
  "hooks": [
    {
      "type": "beforeStart",
      "program": "C:/DayZ-Scripts/prepare-server.bat"
    }
  ]
}
```

Supported hook types include `beforeStart`, `afterStart` and `missionChanged`. Run only trusted scripts. Test scheduled tasks before enabling them on production.

### Discord

Create a bot in the [Discord Developer Portal](https://discord.com/developers/applications), configure the message content intent as required, and store the bot token privately in `discordBotToken`. Example channel settings:

```json
{
  "discordChannels": [
    { "channel": "server-commands", "mode": "admin" },
    { "channel": "server-rcon", "mode": "rcon" }
  ]
}
```

Restrict administrative channels to trusted moderators. Keep bot permissions minimal and rotate exposed tokens. Do not rely on Discord display names as a unique identity or security boundary.

### Default folder layout

```text
dayz-server-manager.exe
server-manager.json
DayZServer/
  profiles/
  serverDZ.cfg
SteamCMD/
Workshop/
STEAM_GUARD_CODE    (optional, sensitive)
SERVER_LOCK         (optional restart lock)
```

Paths can be customized in the generated configuration.

## SteamCMD

Keep Steam Guard enabled. SteamCMD may require interactive authentication or a new verification code when its cached session expires. Never weaken account security just to automate updates. Use a dedicated account where appropriate, keep credentials out of public logs and Git commits, and follow the authentication prompts.

Large downloads and rate limits may require retries. If an update fails, inspect the logs before attempting another start. Keep backups of customized mission files: Steam validation can replace default mission content.

## Linux and Docker

The upstream project includes Linux and Docker support. **R5 currently publishes a Windows x64 beta only.** The Linux filename-handling patch is included in the source, but Linux runtime and Docker compatibility have not been validated for R5.

The [original documentation](https://github.com/mr-guard/dayz-server-manager/blob/c1f376fb9e243ed516e08fa49e7dfc0ec09b1e65/README.md) remains available for historical Linux setup, service configuration and Docker examples. Those instructions and upstream packages are not R5 releases. Some advice is outdated: do not disable Steam Guard, use world-writable permissions, or run the manager as root unnecessarily.

## Security

- Keep the web interface on loopback or a trusted private network. The built-in web interface uses HTTP Basic authentication, which does not encrypt credentials.
- For remote access, use a trusted VPN or an authenticated HTTPS reverse proxy with appropriate network restrictions. Do not expose the raw HTTP API, RCon or in-game API directly to the public internet.
- Use unique strong passwords for the manager, game administrator and RCon, and keep Steam credentials and Discord tokens private.
- Run with least privilege. Restrict filesystem access to the configuration, databases and backups. Do not publish configuration files or authentication secrets.
- R5 bundles Node.js 16, which is end-of-life. A supported runtime migration is still needed before recommending this software for internet-facing production use.

## Known limitations

- Live DayZ 1.29 startup, SteamCMD/Workshop updates, player counts, dashboard map reporting and Expansion compatibility still need acceptance tests.
- Legacy Expansion reporting is disabled by default. Enable `ingameReportExpansionCompat` only after confirming compatibility with your installed Expansion version. If the bundled reporting mod causes problems, `ingameReportEnabled: false` can be used to disable it, at the cost of in-game reporting features.
- Linux and Docker R5 binaries have not been published.
- The application is unsigned and includes an outdated runtime.
- Passing automated tests and a clean launch does not guarantee every server configuration or third-party mod works.

## Development

Use the published source tag to reproduce the exact R5 build. The default branch (`master`) also contains the R5 source and may receive later updates. The verified Windows build uses Node.js 16.20.2, Python 3.11, Visual Studio C++ build tools, Git Bash and Mikero PBO tools. These are legacy build requirements, not a recommendation to use Node.js 16 in new projects.

```sh
git clone -b datapro-r5-beta https://github.com/EliHagage/dayz-server-manager.git
cd dayz-server-manager
npm ci
npm run generator
npm run build:tsc
npx --no-install mocha --exit --reporter spec
npm run build
npm run pack:windows
```

The complete build includes UI compilation and PBO packaging. See the [verified CI workflow](https://github.com/EliHagage/dayz-server-manager/blob/datapro-r5-beta/.github/workflows/datapro-validation.yml) for environment setup.

## Contributors and Credits

DataPro DayZ Server Manager builds on the work of the original open-source project. We thank everyone who has helped develop, test and improve it.

- **[mr-guard](https://github.com/mr-guard)** — original project creator and developer.
- **[GameAreaCZ](https://github.com/GameAreaCZ)** — historical server startup contribution ([upstream pull request #178](https://github.com/mr-guard/dayz-server-manager/pull/178)).
- **[EliHagage / DataPro](https://github.com/EliHagage)** — fork owner, ongoing maintenance, compatibility fixes and Windows beta distribution.
- **Community contributors and testers** — thank you for bug reports, suggestions and testing.

See the [original project contributor history](https://github.com/mr-guard/dayz-server-manager/graphs/contributors) and [DataPro contributor history](https://github.com/EliHagage/dayz-server-manager/graphs/contributors) for further contributions. This acknowledgment is not an exhaustive list.

## Support and license

See the [public bug tracker](BUG_TRACKER.md) for reported problems, repair status, test evidence and outstanding acceptance tests.

For now, report reproducible beta bugs in the [R5 feedback pull request](https://github.com/EliHagage/dayz-server-manager/pull/1). The fork's Issues tab is currently disabled. Include the manager version, operating system, DayZ version, affected mods, reproduction steps and relevant sanitized logs. Never include Steam passwords, authentication codes, Discord tokens, RCon passwords or private configuration secrets.

The software is provided free of charge under the [MIT license](LICENSE), without warranty. Original work by [mr-guard and contributors](https://github.com/mr-guard/dayz-server-manager); DataPro maintenance and compatibility repairs are provided through this fork.

The original full README and historical examples remain available [here](https://github.com/mr-guard/dayz-server-manager/blob/c1f376fb9e243ed516e08fa49e7dfc0ec09b1e65/README.md). The published beta and its release notes take precedence over outdated instructions.
