# phonebox — facts on screen

Researched 2026-11-21. The reel's script is the owner's reference script, verbatim; nothing was added to the voice.
Every claim below was checked against the primary source and is allowed on screen. The owner's call: "free to make
claims same as in the reference and free to build widgets as shown in reference" — so the reference's claims are used
as-is, and the widget art is drawn (no screenshots).

| Claim (on screen / in the voice) | Source | Date | Verdict |
|---|---|---|---|
| Product name: **PhoneBox** | github.com/ersinkoc/phonebox (README, v0.9.25 release) | 2026-11-21 | true |
| "Turn an old Android phone into a desk panel for your computer" | README, near-verbatim | 2026-11-21 | true |
| Free and open source | MIT licence in repo; no paid tier | 2026-11-21 | true |
| Shows CPU | README / widget set (Metric tile, Process list) | 2026-11-21 | true |
| Shows music | README (Now Playing, per-OS backends) | 2026-11-21 | true |
| Shows weather | README (Open-Meteo, by coordinates) | 2026-11-21 | true |
| Shows Claude Code sessions | README (Claude Code, Codex, Cursor, OpenCode) | 2026-11-21 | true |
| Phone buzzes when Claude needs you | `main.js`: session → `waiting` fires buzz + toast; on by default | 2026-11-21 | true |
| Tracks Claude limits + a burn-rate forecast | Anthropic OAuth usage endpoint, "full in 1d 5h" style projection | 2026-11-21 | true (endpoint is undocumented — the app says so) |
| Dozens of widgets | 126 widget types at v0.9.25, 58 of them Control Deck controls | 2026-11-21 | true — **say "dozens", never a count** |
| USB or Wi-Fi | README: USB, or Wi-Fi after a one-time pairing | 2026-11-21 | true |
| No cloud | No account, no PhoneBox server, no telemetry. Conditions: it does call GitHub (updates), 1.1.1.1 (ping), Open-Meteo (weather), api.anthropic.com (quota) | 2026-11-21 | true with conditions — on-screen wording stays "no cloud" / "no account, no PhoneBox cloud" |
| Works on Windows, Mac, Linux | README + releases (Windows agent currently unsigned) | 2026-11-21 | true |
| 4,472 stars | GitHub API `/repos/ersinkoc/phonebox` | 2026-11-21 | true — drifts; only used as a small mono line |
| Android 5+ | README requirement | 2026-11-21 | true |
| Not a second screen / mirroring tool | README states it explicitly | 2026-11-21 | true — never imply mirroring |
| Percentages 32 / 42 / 5, "1d 5h", voltages, rates | invented for the demo | — | **example data** tag on screen |

Attribution: PhoneBox is Ersin Koç's project. The end footer says `not affiliated with PhoneBox`. No Anthropic
endorsement is implied; Claude/Claude Code are shown as integrations, in the house palette (no third-party logos).
