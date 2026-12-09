# DataPro DayZ Server Manager — Bug tracker

Last reviewed: 2026-12-01 · Current public release: [R5 Public Beta](https://github.com/EliHagage/dayz-server-manager/releases/tag/datapro-r5-beta)

This tracker covers the known upstream reports investigated for R5 and new beta reports as they arrive. It is not a complete inventory of every upstream issue. Status applies to the DataPro fork, not the original repository; all nine linked upstream reports were open at the time of review.

**Report a bug:** use the [R5 beta feedback pull request](https://github.com/EliHagage/dayz-server-manager/pull/1) until the fork's Issues tab is enabled.

## Status definitions

- **Regression test passed:** a specific automated test confirms the targeted behavior; live DayZ acceptance may still be outstanding.
- **Code fixed:** a targeted source change is included; dedicated reproduction or acceptance testing remains.
- **Partially addressed:** safeguards or related improvements are included; root cause or live reproduction is unresolved.
- **Workaround:** an optional feature is disabled or bypassed; full functionality has not been repaired.
- **Open:** further diagnosis or a fix is required.
- **Resolved:** reproduced, corrected and verified against the affected environment, with a regression test where practical. Do not use this status just because compilation or the overall test suite passed.

## Known upstream reports

| ID / original report | Priority | R5 status | R5 change and evidence | Remaining acceptance test |
| --- | --- | --- | --- | --- |
| [#189 — Server manager unable to find started server](https://github.com/mr-guard/dayz-server-manager/issues/189) | High | Regression test passed | WMIC fallback to PowerShell CIM; failed process queries do not return a false stopped state. Tests cover missing WMIC and query failure. | Run DayZ on Windows 11 24H2 without WMIC; confirm watchdog sees the correct executable and does not start a duplicate. |
| [#182 — dayzsettings.xml parameters overwrite failed](https://github.com/mr-guard/dayz-server-manager/issues/182) | Medium | Code fixed | Preserve an explicit reserved-core value of zero with nullish fallback in server starter. | Set maxcores=8 and reservedcores=0, inspect generated dayzsetting.xml after startup and restart. Add dedicated regression coverage if absent. |
| [#121 — !global command issue](https://github.com/mr-guard/dayz-server-manager/issues/121) | Medium | Regression test passed | Multiword Discord global message is passed to the interface without truncation; specific regression test passed. | Send a multiword global command from an authorized Discord channel and verify full text in the game. |
| [#186 — Failed to load types files](https://github.com/mr-guard/dayz-server-manager/issues/186) | High | Regression test passed | Case-insensitive mission filename resolution, lowercase read/write regression and editor safeguards. | Test actual case-sensitive Linux mission directory and browser editor; verify original filename, backup, validation and no duplicate file. |
| [#193 — EBUSY when accessing scripts.pbo](https://github.com/mr-guard/dayz-server-manager/issues/193) | High | Partially addressed | Process detection fallback, monitor backoff, failed shutdown recovery and internal mod update failure handling. Monitor tests passed; no live locked-file reproduction. | Reproduce locked watcher PBO on Windows 11 24H2, verify no restart/update loop or overwritten live files, then verify normal recovery. |
| [#199 — Steam cmd not working](https://github.com/mr-guard/dayz-server-manager/issues/199) | High | Partially addressed | SteamCMD output, retry, validation and batch handling improvements; stop startup after failed server update. The original report's root cause is not confirmed. | Clean SteamCMD install, authenticate with Steam Guard enabled, download/update app 223350 and Workshop mods, validate logs and exit status. |
| [#197 — Player count and dashbord are broken](https://github.com/mr-guard/dayz-server-manager/issues/197) | High | Partially addressed | RCon request/timeout handling, metric collection and in-game report retry improvements. The original DayZ 1.29 dashboard problem has not been reproduced. | Compare live player counts and dashboard/map data with actual players connecting and disconnecting; verify reconnect behavior. |
| [#200 — New Error](https://github.com/mr-guard/dayz-server-manager/issues/200), [#201 — Error](https://github.com/mr-guard/dayz-server-manager/issues/201) | High | Workaround | Both report unknown type ExpansionVehicleBase. Legacy Expansion reporting is disabled by default, with explicit opt-in covered by tests. This is not a full compatibility repair. | Confirm exact installed Expansion version, update the adapter for its supported vehicle API, compile scripts in DayZ and test player/vehicle reports. |

Nine upstream reports, grouped into eight problem areas. Priority is a preliminary maintenance assessment, not an upstream severity rating. No report has been marked fully resolved without live acceptance evidence.

## Release verification

- [R5 source tag](https://github.com/EliHagage/dayz-server-manager/tree/datapro-r5-beta), commit `75e5465c1ee3ba377961cb721c4e43797d761b31`.
- [Windows CI build](https://github.com/EliHagage/dayz-server-manager/actions/runs/46682310622): 217/217 backend tests passed, TypeScript/UI/PBO compilation and Windows package generation passed.
- [Exact packaged EXE smoke test](https://github.com/EliHagage/dayz-server-manager/actions/runs/46683499180): SHA-256 verification, launch/help and first-run configuration passed.
- Outstanding: live DayZ/SteamCMD/Workshop acceptance, Expansion and Linux runtime tests.
- Node.js 16 is end-of-life; runtime modernization remains a security and maintenance priority. The unsigned beta is not recommended for internet-facing production use.

## New beta reports

[frankkovac, December 9](https://github.com/EliHagage/dayz-server-manager/pull/1#issuecomment-7542814564): R5.1 still produces the unknown ExpansionVehicleBase World compile error. R5.2 candidate retires the legacy adapter, replaces its packaged PBO with an inert stub and filters legacy references from manager launch lists. Official Expansion mods remain enabled; Expansion-specific vehicle tracking is temporarily unavailable. Awaiting live tester confirmation.

Include: manager release, OS/build, DayZ version, installed mods, expected and observed behavior, steps to reproduce, and sanitized logs. Remove passwords, tokens, authentication codes and private configuration details.

## Fix and release workflow

1. Review feedback and record the issue, environment, reproduction and impact.
2. Reproduce in an isolated test environment; preserve the working release and user data.
3. Repair on a development branch and add a regression test where practical.
4. Run automated tests, compile/package, verify checksums and smoke-test the actual executable.
5. Perform issue-specific live acceptance testing; update this tracker with evidence and remaining limitations.
6. Publish a new version and changelog only after appropriate verification. Retain earlier releases for rollback.

The [R5 feedback pull request](https://github.com/EliHagage/dayz-server-manager/pull/1) has been merged into master for source-based beta testing. Live acceptance remains outstanding; the release is still a beta. Upstream issues are linked for reference and are not closed or modified by this tracker.
