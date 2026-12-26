# Fact-check — "20 free GitHub repos that turn Claude into a motion studio"

Checked: **Sat 21 Nov 2026**. Every number below came from the GitHub REST API (`gh api`, account
`Haneef0123`) or the project's own README/LICENSE on that date. Nothing here is taken from the
reference/script.

## Verdict table

| # | Claim | Verdict | The number / date I saw | Primary evidence |
|---|-------|---------|--------------------------|------------------|
| 1 | "HyperFrames has 85,000 stars" | **TRUE WITH CONDITIONS** — right repo, real project, but the count is stale (+~2.6k) | **87,594** stars, Apache-2.0, created 2026-03-10, last commit **2026-11-21T08:23Z** | https://github.com/heygen-com/hyperframes |
| 2 | "GSAP skills are the official skills from GreenSock" | **TRUE** | Real, under the **greensock** org, MIT, **18,840** stars, last commit **2026-04-21** | https://github.com/greensock/gsap-skills |
| 3 | "Blender MCP — Claude drives Blender" | **TRUE WITH CONDITIONS** — it works, but the repo/PyPI name changed and it is not Blender-official | Repo is now **ahujasid/mcp-for-blender** (`blender-mcp` redirects), MIT, **35,200** stars, last commit **2026-11-18** | https://github.com/ahujasid/mcp-for-blender |
| 4 | "Video Shotcraft — cinematic product promos from Claude Code or Codex, edit every shot" | **TRUE** — exists under that exact name and does exactly this | **21,874** stars, Apache-2.0, last commit **2026-11-19** | https://github.com/Vincentwei1021/video-shotcraft |
| 5 | "20 free repos" (free = license + no paid tier for the four) | **TRUE WITH CONDITIONS** — all four are free to use, but three carry pay-tier or licence caveats worth one line of honesty | see below | — |

---

## 1. HyperFrames

**Canonical repo:** `heygen-com/hyperframes` — https://github.com/heygen-com/hyperframes
(site: https://hyperframes.heygen.com, app: https://hyperframes.studio)

- **Stars: 87,594** on 21 Nov 2026 (forks 8,144). So "85,000" was true recently but is already low by
  ~3%. Say **"85,000+"** or **"~87k today"**; the hard number dates the reel.
- **License: Apache-2.0** (`LICENSE`, 10,763 bytes, standard Apache 2.0 text). README line: *"Open
  source: Apache 2.0 license, with no per-render fees or commercial-use thresholds."*
- **What it is:** HTML/CSS/seekable-animation → deterministic MP4. Node ≥22, headless Chrome + FFmpeg.
  Ships 9 agent skills (`/hyperframes`, `/hyperframes-cli`, `/hyperframes-registry`, `/media-use`,
  `/reverse-any-video`, `/style-sampling`, `/slideshow`, `/figma`, `/remotion-to-hyperframes`).
  Install: `npx skills add heygen-com/hyperframes` or `claude plugin marketplace add heygen-com/hyperframes`.
- **Alive:** last commit 2026-11-21T08:23Z ("fix(cli): show control characters as text…"), 301 open
  issues, repo created 2026-03-10.
- **Condition / trap:** it is a **HeyGen product**, not a neutral community repo. The repo is fully free,
  but there is a paid tier: **HyperFrames Pro, $25/month, 25,000 credits** (https://hyperframes.studio/pricing),
  and the Studio app's Free plan caps cloud exports at 5/month. Two of the skills are marked
  **"HyperFrames Pro"** in the README (`/reverse-any-video`, `/style-sampling`). So: repo free ✓, every
  skill free ✗.

## 2. GSAP skills

**Repo:** `greensock/gsap-skills` — https://github.com/greensock/gsap-skills

- **Genuinely official.** It sits in the **greensock** GitHub org (same org as `greensock/GSAP`, 31,010
  stars), and the README opens: *"Official AI skills for GSAP (GreenSock Animation Platform)."* The
  "official" word is earned here — this is the one place in the four where it is safe to say on screen.
- **License: MIT** (`LICENSE`, 1,066 bytes). Stars **18,840**. Agent Skills format.
- **What it installs:** 8 skills — `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`,
  `gsap-utils`, `gsap-react`, `gsap-performance`, `gsap-frameworks`. No binaries, no runtime: markdown
  instructions plus a few example demos. `npx skills add https://github.com/greensock/gsap-skills`, or
  `/plugin marketplace add greensock/gsap-skills`.
- **Condition:** last commit **2026-04-21** — ~7 months quiet. Not abandoned (content is reference
  material and the API it documents is stable), but do not call it "actively updated".
- **Trap (important):** the *skills repo* is MIT, but **GSAP itself is not open source and not MIT**. It
  is under Webflow's **"Standard 'No Charge' GSAP License"** (effective 2025-04-30), free for commercial
  use — including formerly Club plugins SplitText/MorphSVG — but with a **Prohibited Uses** clause: you
  may not use GSAP "in tools that allow users to build visual animations without code" that compete with
  Webflow. https://gsap.com/licensing/. Calling GSAP "open source" on screen would be wrong; "free,
  including commercial use" is right.

## 3. Blender MCP

**Canonical repo:** `ahujasid/mcp-for-blender` — https://github.com/ahujasid/mcp-for-blender
(`github.com/ahujasid/blender-mcp` now redirects here; PyPI `blender-mcp` → `mcp-for-blender`, old
`uvx blender-mcp` still runs).

- **License: MIT.** **35,200 stars.** Last commit 2026-11-18 ("hygiene: vendor 2.3.1 wheel in the Claude
  plugin"). Owner: `ahujasid` (Siddharth Ahuja), not a company org.
- **What it needs:** **Blender 3.0 or newer**, **Python 3.10+**, **uv** (installed via its own installer,
  not `pip`), plus the **Blender addon** (`addon.py`, enable in Preferences, starts a socket server; tab
  in the 3D viewport `N` panel). One-liner: `curl -LsSf https://www.mcp-for-blender.com/install.sh | sh`
  (or `uvx mcp-for-blender setup`).
- **Clients:** auto-detected and configured — **Claude Desktop, Claude Code, Codex, Cursor, VS Code,
  Windsurf/Devin, OpenCode, Antigravity**. So "Claude drives Blender" is accurate; it is not
  Claude-exclusive. Runs **one** MCP server instance at a time.
- **"Claude drives Blender" is literally true:** the AI writes and executes Blender Python in your live
  session (`execute_blender_code`), and can see the result (`look` → viewport/camera/angles/frames).
- **Conditions / traps:**
  - Description on GitHub says plainly: *"Community plugin… **Not affiliated with the official Blender
    Foundation**."* Never imply Blender-endorsed.
  - Optional generators (`generate_3d`: Tripo, Hunyuan3D, Hyper3D Rodin, Meshy; `generate_gaussian_world`:
    World Labs, needs **Blender 5.3+**) are **paid third-party APIs** you bring keys for. Core
    modelling/rendering needs nothing paid.
  - Minimal **anonymous telemetry is on by default** (install ID, tool name, versions, OS, timestamp);
    content/prompts/screenshots are opt-in only. `disable_telemetry` exists. Worth knowing, not worth
    saying on screen.

## 4. Video Shotcraft

**It exists, under that exact name.** `Vincentwei1021/video-shotcraft` —
https://github.com/Vincentwei1021/video-shotcraft (gallery: https://vincentwei1021.github.io/video-shotcraft/)

- **License: Apache-2.0** (code and docs). **21,874 stars.** Last commit 2026-11-19. Owner: `Vincentwei1021`
  ("Yihao"), individual, 1,016 followers. Actively developed (PR #152 merged 2026-11-19).
- **What it does:** the README's own words — *"Tell Claude Code or Codex 'make a promo for my product'…
  picks shots from a library of tuned motion recipes, storyboards the film, animates it with **Remotion**,
  cuts it to the beat, adds sound design, checks every frame and hands you a finished MP4 you can keep
  editing."* 124 shot cards / 150 shots, 150 gallery previews, page-capture scripts, Freesound SFX
  sourcing (CC0/CC BY filtered, no API key needed).
- **"You can still edit every shot" — true, and better than the claim:** you get the full Remotion
  project (every shot is a React component), plus **Motion Workbench**, a local CapCut-style browser
  editor with shot/transition/caption/SFX tracks (edit copy, fonts, colours, trim, speed-ramp, swap in
  any of the 150 shots), plus an optional **JianYing (CapCut CN) draft export** with per-shot clips.
- **Conditions / traps:**
  - It renders with **Remotion**, whose license is **not** permissive open source: free for individuals,
    non-profits and for-profit orgs **up to 3 employees**; larger for-profit companies need a **paid
    company license** (https://github.com/remotion-dev/remotion/blob/main/LICENSE.md). The repo says so
    itself in its License section.
  - The JianYing export was verified on **JianYing Pro 11.2** (a paid subscription app) — optional path
    only.
  - Both host agents (**Claude Code / Codex**) require a paid plan. The skill is free; the agents are not.
  - Not a video generator: every frame is drawn by code from your own screenshots and copy. Good — but
    don't sell it as "AI makes your promo out of nothing".

## 5. Is "free" fair for all four?

| Repo | Code licence | Cost to use the repo | Hidden cost |
|---|---|---|---|
| hyperframes | Apache-2.0 (OSI) | $0 | Pro tier $25/mo; 2 of 9 skills are Pro-only; Studio Free = 5 cloud exports/mo |
| gsap-skills | MIT (OSI) | $0 | GSAP itself: free incl. commercial, custom Webflow licence, not OSI |
| mcp-for-blender | MIT (OSI) | $0 | Optional paid 3D-gen APIs (Tripo/Hunyuan/Rodin/Meshy); World Labs needs Blender 5.3+ |
| video-shotcraft | Apache-2.0 (OSI) | $0 | Remotion company licence above 3 employees; JianYing Pro for that export path; Claude/Codex subscription |

**Verdict:** "free" is defensible for all four as *"free to install and run, no paywall on the repo"*. It
stops being defensible if the reel implies "free for a company of any size, forever, with every feature" —
HyperFrames Pro, Remotion's company tier and the optional 3D APIs all break that.

**On "20":** I verified these four; I did not audit the other sixteen. The "20 free repos" framing is only
as honest as the weakest of the sixteen, so the count should be checked before it goes on screen.

---

## Flag — do not say this on screen

1. **"85,000 stars"** — it is **87,594** today. Say "85k+" / "nearly 88k", or the reel is dated on arrival.
2. **"GSAP is open source"** — no. Free for commercial use under Webflow's own licence, with a
   no-competing-visual-builder clause. The *skills repo* is MIT; the *library* is not.
3. **"Official"** — only true for **GSAP skills** (greensock org). HyperFrames is **HeyGen's** own project
   (so "from HeyGen" is fair, "official HeyGen" is fair, "community" is not). Blender MCP explicitly says
   **not affiliated with the Blender Foundation** — never pair "Blender" with "official".
4. **"Blender MCP"** — repo and PyPI package are now **`mcp-for-blender`**; `blender-mcp` is the old name
   that redirects. Either name works for viewers, but link the new URL.
5. **"Free" without the caveat** — HyperFrames Pro ($25/mo) exists and two skills are Pro-only; Remotion
   needs a paid company licence above 3 employees. One clause is enough, but it has to be there.
6. **"Actively updated"** for GSAP skills — last commit April 2026. Say "official and stable" instead.
7. **Don't claim Video Shotcraft needs no setup** — Node, ffmpeg/ffprobe, uv (beat analysis), puppeteer
   (page capture), and Remotion's own Chrome download on first render.
