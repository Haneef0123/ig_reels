# phonebox — research notes (2026-11-21)

The owner supplied a reference reel (29.2 s, 720×1280, **no audio**) about PhoneBox and asked for the same script in our
format. This file records what was checked so nothing false goes on screen, and what was deliberately not used.

## What PhoneBox is

- **github.com/ersinkoc/phonebox** — "Turn an old Android phone into a desk panel for your computer." By Ersin Koç.
- MIT licence, free, no paid tier. First commit 2026-11-07, latest release v0.9.25 (2026-11-21). 4,472 stars / 560 forks
  on 2026-11-21.
- Architecture: an agent runs on the computer (Windows / macOS / Linux) and serves widgets; an Android app (Android 5+)
  on the phone displays them. Connection is USB, or Wi-Fi after a one-time pairing. No account, no PhoneBox cloud, no
  telemetry.
- It explicitly says it is **not** a second screen / screen-mirroring tool. The reel never implies mirroring.

## Widgets visible in the reference, and what they map to

| Reference widget | In the product | Used in the reel |
|---|---|---|
| CPU 23% + sparkline | Metric tile / Process list | yes |
| Now playing | Now Playing widget (per-OS media backends) | yes |
| 24° + 4-day strip | Weather (Open-Meteo, by coordinates) | yes |
| Claude sessions list | AI sessions widget (Claude Code, Codex, Cursor, OpenCode) | yes |
| 32% / 42% / 5% rings | AI quotas (Anthropic OAuth usage endpoint) | yes, marked `example data` |
| "burn rate forecast" | the quota widget's projection ("full in 1d 5h") | yes, marked `example data` |
| buzz when Claude needs you | `waiting` session state fires a buzz + toast; on by default | yes, the dark beat |
| dozens of widgets | 126 widget types at v0.9.25, 58 of them Control Deck controls | yes, "dozens", never a count |

## Claims checked and how they are phrased

| Script line | Verdict | On-screen handling |
|---|---|---|
| "Don't throw away your old Android phone." | framing | no claim |
| "Turn it into a desk panel for your computer." | true (README, near-verbatim) | used as spoken |
| "It's called Phone Box." | true | `PhoneBox` on screen |
| "Free, and open source." | true (MIT) | `MIT · free` / `open source` chips |
| "It shows your CPU, your music, your weather, and your Claude Code sessions." | true | four live widgets; Claude shown as an integration, in the house palette |
| "When Claude needs you, the phone buzzes." | true, default on | dark beat, `waiting → buzz` |
| "It even tracks your Claude limits, with a burn rate forecast." | true (endpoint undocumented — the app says so) | gauge card, `example data` tag |
| "Dozens of widgets." | true | contact sheet of widget types, no count |
| "USB or Wi-Fi." | true (Wi-Fi needs a one-time pairing) | `USB-C` / `WI-FI · one-time pairing` |
| "No cloud." | true with conditions: no account / no PhoneBox server; it does call GitHub (updates), 1.1.1.1 (ping), Open-Meteo (weather), api.anthropic.com (quota) | "no account. no PhoneBox cloud." + `local only` |
| "Works on Windows, Mac, and Linux." | true (Windows agent currently unsigned) | three OS cards + `Android 5+` |
| "Comment PHONE, and I'll send you the link." | CTA | `PHONE` sticker, `link sent ✓ · free · MIT` |

## Deliberately not used

- No star count in the voice, and only a small mono `4,472 ★` on the salmon name beat (it drifts; the DM has the link).
- No exact widget count anywhere ("dozens" only).
- No screenshots or logos from the project or from Anthropic: every widget is drawn in code in the house palette.
- PhoneBox is someone else's project: the end footer reads `not affiliated with PhoneBox`, and the DM says "not my
  project".
