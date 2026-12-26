# Facts — claude_wifi

Every number and claim that appears on screen or in the voice, with a source and a date. Checked 2026-11-23.

| # | Claim (voice and/or screen) | Verdict | Source | Date |
|---|---|---|---|---|
| 1 | "Claude can now fix your slow Wi-Fi… for absolutely free" | **FALSE as a product claim.** There is no Anthropic Wi-Fi/router feature, launch or demo. No Anthropic product is free for this: Claude Code and Claude in Chrome are paid-plan only. | Anthropic release notes https://support.claude.com/en/articles/12138966-release-notes · pricing https://claude.com/pricing | 2026-11-20 |
| 2 | A Claude desktop app with a **Code** area that can drive a browser and run local commands | TRUE — Claude Code desktop has a Code tab, project folder, terminal and Browser pane; paid plans (Pro/Max/Ultra/Team/Enterprise), not Free. | https://code.claude.com/docs/en/desktop · https://claude.com/pricing | 2026-11-20 |
| 3 | "Connect to my router and find everything slowing my Wi-Fi down" (worked as an agent task) | TRUE with conditions — generic agent behaviour, not a router integration: open the gateway admin page in the browser pane, read settings, run a CLI speed test. Requires the machine on the same network + Local Network permission (macOS) and Chrome's Local Network Access prompt for page-level requests. | https://code.claude.com/docs/en/security · https://developer.chrome.com/blog/local-network-access · https://support.apple.com/guide/mac-help/mchla4f49138/mac | 2026-11-20 |
| 4 | "All you have to do is type your router's admin password" | TRUE — and it must be the human. Claude is prohibited from "inputting sensitive information into websites". The reel's line is correct. | https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely | 2026-11-20 |
| 5 | "It runs a speed test" | TRUE — a CLI speed test (e.g. `networkQuality`, `curl`) measures the internet path, not the Wi-Fi link; the device radio can cap it. | https://speedtest.net/help/guides/assessing-test-results | 2026-11-23 |
| 6 | "catches every app secretly eating your internet" | TRUE with conditions — local processes/sockets are visible; per-app bandwidth attribution is coarse. No per-app numbers are shown on screen. | Claude Code desktop docs (terminal) | 2026-11-20 |
| 7 | "checks if your neighbor's Wi-Fi is crowding the same channel" | WEAK on macOS — `airport` was removed in Sonoma 14.4; `wdutil` needs sudo. Router-side channel scan or a phone app is the realistic path. Screen shows a recreated chart, tagged `example data`. | https://intuitibits.com/2024/03/14/goodbye-airport | 2024-03-14 |
| 8 | "Mine found 23 fixes" | Reference's personal-run claim, **no source**. Owner decision 2026-11-23: keep the reference's exact wording, no qualifier tag. Shown on screen with `my run` mono tag. | owner decision, `reel.json` | 2026-11-23 |
| 9 | "Then it asked before touching anything" | TRUE — manual/approve-per-action modes exist and are the default in Code; approve-all is a choice. | https://support.claude.com/en/articles/12902446-claude-for-chrome-permissions-guide | 2026-11-20 |
| 10 | "my Wi-Fi speed literally doubled" / "10 times faster" | Reference's personal-run claim, **no source**. The only documented case: 90 → 292 Mbps on a 300 Mbps plan, capped by the plan; the reporting itself warns it is one-off. Owner decision: keep exact wording. | https://tech.yahoo.com/ai/claude/articles/claude-turns-2-wi-fi-150108371.html | 2026-08-25 |
| 11 | "It found two devices that weren't mine / Someone's been using my Wi-Fi for free" | Reference's personal-run claim, **no source**. In practice an "unknown device" is very often your own phone: iOS/Android randomise MAC addresses per network. Screen device names are illustrative (`example data`). | https://support.apple.com/en-us/102509 | 2026-11-23 |
| 12 | Blocking devices via the router | TRUE with conditions — MAC-based blocking on routers that expose a client table; eero/Nest/Deco/Starlink app-only gateways often cannot. Not shown as universal. | practitioner guide https://mavgpt.ai/resources/claude-make-wifi-faster-see-who-is-on-it | 2026-11-23 |
| 13 | Footer `● recreated demo` | House rule: every figure is recreated UI, not a screen recording. | skill 01_theme.md §3 | — |

## Do not claim (recorded, not used)
- "Claude can now fix your Wi-Fi" as an Anthropic feature or launch.
- "Free" for Claude Code / Claude in Chrome.
- "10x" or "doubled" as a typical or promised result.
- "Claude types your router password" — it is prohibited from that; the reel says *you* type it.
- "Blocks them and secures your network for good."

## Owner decisions (2026-11-23)
1. Reference verbatim, ~55–60 s, all 17 beats.
2. Keep the reference's exact wording of the numbers ("10 times faster", "23 fixes", "literally doubled").
3. Kraft Twerk bed.
4. Keyword WIFI → "step-by-step guide · sent to DMs".
5. Exact reference wording on the hook and "for absolutely free"; **no extra qualifier tags** beyond the standard `● recreated demo` footer. The caveat above is on the record here only.

## Ad framing (not shown as a statistic)
"Fixes your Wi-Fi", "full detective", "someone's been using it for free" are narrative framing, not measurements.
