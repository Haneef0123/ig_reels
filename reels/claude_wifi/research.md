# Research — Claude, routers and the Wi-Fi story (2026-11-23)

The reference reel (see `reference_notes.md`) tells a strong story that is **one part real workflow, one part
invented scoreboard**. This file is the full finding behind `facts.md`.

## 1. No Anthropic Wi-Fi feature exists
Anthropic's release notes through 2026-11-20 contain no router, network or Wi-Fi feature, no "connect to my router"
capability, and no official demo. The reel's "Claude can now fix your slow Wi-Fi" is therefore a *scenario*, not a
launch. `https://support.claude.com/en/articles/12138966-release-notes`

## 2. What the story actually uses
- **Claude Code desktop** (GA 2025-05-22): Code tab with a project folder, terminal and a **Browser pane** — an agent
  that can run commands and click a local admin page. Paid plans only. `https://code.claude.com/docs/en/desktop`
- **Claude in Chrome** (pilot 2025-08-25 → GA all paid plans 2026-08-26): browser control with an approval policy
  (Manually approve / Automatically approve / Skip). Not on Free. `https://www.anthropic.com/news/claude-for-chrome`
- **Computer use** (Pro/Max research preview in Cowork + Code 2026-03-23). `https://support.claude.com/en/articles/12138966-release-notes`
- **Pricing** Free $0 (no Code, no Chrome), Pro $20, Max $100, Ultra $200. `https://claude.com/pricing`

So the honest sentence is: *Claude Code can be talked through your router's admin page — you approve each step and
type the password yourself.*

## 3. The five real blockers (and why the demo cheats them)
1. **Sensitive-data entry** — Claude is prohibited from typing passwords/card data into websites; the human does it.
   `https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely`
2. **Chrome Local Network Access** (Chrome 142) — page-level `fetch()` to `192.168.x.x` needs a permission prompt;
   direct navigation still works. `https://developer.chrome.com/blog/local-network-access`
3. **macOS Local Network permission** — the app must be allowed in Privacy & Security.
   `https://support.apple.com/guide/mac-help/mchla4f49138/mac`
4. **No reliable channel scan on macOS** — `airport` removed in Sonoma 14.4; `wdutil` needs sudo.
   `https://intuitibits.com/2024/03/14/goodbye-airport`
5. **App-only routers** — eero, Nest Wifi, Deco, many ISP gateways and Starlink expose no admin page, so the whole
   workflow is impossible there.

## 4. The one documented result
Benzinga/Yahoo (2026-08-25) reported a user going **90 → 292 Mbps on a 300 Mbps plan** with Claude Code, typing the
router password himself, after finding a crowded channel, WMM disabled and a laptop on the slower band. The article
explicitly warns it is one person's experience, capped by the plan.
`https://tech.yahoo.com/ai/claude/articles/claude-turns-2-wi-fi-150108371.html`

## 5. Other boundaries
- A CLI speed test measures the **internet path**, not the Wi-Fi link; the device radio can cap the number.
  `https://speedtest.net/help/guides/assessing-test-results`
- Blocking is MAC-based and spoofable; iOS/Android randomise MACs per network, so an "unknown device" is often your
  own phone. `https://support.apple.com/en-us/102509`
- Channel changes can knock older devices off (WPA3 transition, DFS radar); a channel move is not a guaranteed win.

## 6. What we did with it
Owner decision (2026-11-23): keep the reference's script and numbers verbatim, no extra qualifier tags; the standard
`● recreated demo` footer stays. Every screen is a recreated UI, not a capture. Numbers that read as data carry a
small `my run` / `example data` mono tag. The caveat lives here and in `facts.md`, on the record.
