# Research — "20 free GitHub repos that turn Claude into a motion-design studio"

**Checked:** 2026-11-21 (IST). Primary sources only: GitHub REST API via `gh api`, each repo's own
`README.md` / `LICENSE` file, plus `gsap.com/pricing` for the GSAP "free" claim.
**Stars move hourly.** Every number below is stamped with its check date; on-screen, prefer the
"safe on-screen" column, which stays true for weeks. Before render, re-check the 4 heroes only.

Reference reel claim: *"HyperFrames — 85,000 stars."* → **true but understated** (87,594 today).
See §2.

---

## 1. The 20

**Ranking basis:** the 4 heroes the reel names (positions 1–4) come first, then the rest ordered by
*how directly it upgrades Claude's motion output* — not by stars. That's why three.js (119K) and
manim (96K) sit low: they are general engines an agent writes code for, not Claude-specific kits.

Stars are exact from the GitHub API on **2026-11-21**. "Free commercial" = can you use it to make
paid work without paying anyone.

| # | Repo | URL | What it does | Stars (2026-11-21) | SPDX | Free for commercial? | Last commit | Safe on-screen | Why it belongs |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **heygen-com/hyperframes** | https://github.com/heygen-com/hyperframes | HTML+CSS+GSAP → deterministic MP4; ships 9 agent skills and ~450 catalog blocks | **87,594** | Apache-2.0 | **Yes** (core Apache-2.0, "no per-render fees, no commercial-use thresholds"); Pro plan optional | 2026-11-21 | **87K+** | The cleanest agent-native render target: agent writes HTML, CLI seeks headless Chrome + FFmpeg |
| 2 | **greensock/gsap-skills** | https://github.com/greensock/gsap-skills | 8 official GSAP skills (core, timeline, ScrollTrigger, plugins, utils, React, performance, frameworks) | **18,840** | MIT | **Yes** | 2026-04-21 | **18K+** | GreenSock's own org — stops Claude inventing GSAP APIs; every HTML-video stack uses GSAP under it |
| 3 | **ahujasid/mcp-for-blender** | https://github.com/ahujasid/mcp-for-blender | MCP server + Blender addon: prompt-assisted modelling, scene ops, code execution in Blender | **35,200** | MIT | **Yes** (MIT core; 3D-generation is an optional paid "Premium") | 2026-11-18 | **35K+** | The only entry that puts a real 3D DCC app under Claude's control, not just code generation |
| 4 | **Vincentwei1021/video-shotcraft** | https://github.com/Vincentwei1021/video-shotcraft | Claude Code/Codex skill: 124 shot-recipe cards → storyboard → Remotion film, beat-synced, frame-QA'd | **21,874** | Apache-2.0 | **Yes** (sponsors only, no paid tier) | 2026-11-19 | **21K+** | Turns "make a promo" into a repeatable shot library, and hands back an editable Remotion project |
| 5 | **OpenMontageInc/OpenMontage** | https://github.com/OpenMontageInc/OpenMontage | Agentic video production system: research → script → assets → edit → composition | **82,006** | AGPL-3.0 | **Yes, with conditions** — AGPL: use freely, but a modified version you distribute must stay AGPL | 2026-11-16 | **82K+** | The whole pipeline, not one step; the biggest star count in the genre after HyperFrames |
| 6 | **latent-spaces/brag** | https://github.com/latent-spaces/brag | `/brag` skill: your repo/site → ~20 s launch video with music, motion and share copy | **22,115** | MIT | **Yes** (hosted letsbrag.app is a separate product) | 2026-11-15 | **22K+** | Fastest "I built a thing, now I need a video" path; powered by HyperFrames |
| 7 | **GLips/Figma-Context-MCP** | https://github.com/GLips/Figma-Context-MCP | MCP server giving coding agents Figma layout/token context | **16,270** | MIT | **Yes** | 2026-06-24 | **16K+** | Design → code is the front half of motion design; feeds real layouts into the video skill |
| 8 | **nexu-io/html-video** | https://github.com/nexu-io/html-video | Engine-agnostic HTML→MP4 meta-layer, 21 live templates, HyperFrames wired as default engine | **4,890** | Apache-2.0 | **Yes** ("no per-render fees") | 2026-11-17 | **4.8K** | Swaps render engines behind one adapter; good if you don't want to commit to one DSL |
| 9 | **arjun988/blender-skills** | https://github.com/arjun988/blender-skills | 94 specialist Blender skills, executed through Blender MCP | **4,519** | MIT | **Yes** | 2026-11-06 | **4.5K** | Turns raw Blender MCP access into actual modelling/texturing/shading know-how |
| 10 | **mromidev/claude-animated-shorts** | https://github.com/mromidev/claude-animated-shorts | Skill + full template for 55–70 s vertical 2D-in-3D story shorts (three.js inside Remotion) | **4,406** | MIT | **Yes** (code+docs MIT; reference frames are style-study only) | 2026-11-01 | **4.4K** | The only pick aimed squarely at vertical shorts with a measured style bible and QA frames |
| 11 | **Vincentwei1021/mg-styles-15** | https://github.com/Vincentwei1021/mg-styles-15 | 15 × 10 s motion-design films, each with prompt, style notes and full source | **3,770** | MIT | **Yes** | 2026-11-19 | **3.7K** | Not a tool but a reference library — copy a style's prompt to escape "AI slop" motion |
| 12 | **southleft/figma-console-mcp** | https://github.com/southleft/figma-console-mcp | Design system as an API: tokens, variants, shaders, Figma Motion + video export | **3,380** | MIT | **Yes** | 2026-10-29 | **3.3K** | Reads *and writes* Figma; the Motion/video-export path is newer than most Figma MCPs |
| 13 | **iart-ai/motion-skills** | https://github.com/iart-ai/motion-skills | 56 skills across 19 packs (kinetic type, data-viz, Reels, WebGL, Manim, lower thirds) | **1,977** | MIT | **Yes** | 2026-11-18 | **1.9K** | Broadest skill coverage; every skill ships a render-frame → screenshot → check loop |
| 14 | **Tejashmakwana/motionmaxxing** | https://github.com/Tejashmakwana/motionmaxxing | Agent skill that upgrades "AI slop" videos into motion-designer-looking films | **1,729** | Apache-2.0 | **Yes** | 2026-10-06 | **1.7K** | A taste/polish layer, not a generator — useful after the first render |
| 15 | **echris6/motion-video-kit** | https://github.com/echris6/motion-video-kit | Claude Code skill kit for business videos: critic loop, principles from 28 launch films, sound design | **1,435** | MIT | **Yes** | 2026-10-14 | **1.4K** | Adds an independent critic pass — the step most one-prompt videos skip |
| 16 | **haidrrrry/claude-remotion-skill** | https://github.com/haidrrrry/claude-remotion-skill | Skill teaching Claude to build/edit Remotion motion graphics, B-roll, captions, sound | **1,202** | MIT | **Yes** | 2026-08-12 | **1.2K** | Plainest Remotion on-ramp if you already work in React |
| 17 | **lovisdotio/motion2code** | https://github.com/lovisdotio/motion2code | Reverse-engineers a motion-design video into looping SVG + GSAP, checked frame by frame | **359** | MIT | **Yes** | 2026-10-20 | **350+** | The "steal a style from a video you love" tool — different job from the rest |
| 18 | **mrdoob/three.js** | https://github.com/mrdoob/three.js | WebGL 3D engine; the 3D layer inside Remotion/HyperFrames compositions | **119,051** | MIT | **Yes** | 2026-11-20 | **119K** | When a brief needs real 3D, this is what Claude writes; not Claude-specific |
| 19 | **3b1b/manim** | https://github.com/3b1b/manim | Python engine for programmatic/mathematical animation (3Blue1Brown) | **96,746** | MIT | **Yes** | 2026-09-09 | **96K+** | The explainer/math genre Claude is unusually good at writing; not Claude-specific |
| 20 | **remotion-dev/remotion** | https://github.com/remotion-dev/remotion | React-based programmatic video; the render engine most video skills target | **74,639** | NOASSERTION (Remotion License, source-available) | **Conditions** — free for individuals, non-profits, and for-profit orgs **up to 3 employees**; larger orgs need a paid company licence | 2026-11-20 | **74K+** | Included because half this list generates Remotion code — read the licence before you sell the output |

**Combined:** 602,002 stars ≈ **"600K+ stars across 20 repos"** (safe phrasing).
**Licence spread:** 16 MIT, 3 Apache-2.0, 1 AGPL-3.0 (OpenMontage), 1 source-available (Remotion).
Nobody charges for the *repos*. Two charge for optional services: HyperFrames Pro, Blender-MCP Premium.

---

## 2. Hero detail

### 1. HyperFrames — `heygen-com/hyperframes`

- **Canonical URL:** https://github.com/heygen-com/hyperframes · site: https://hyperframes.heygen.com · studio: https://hyperframes.studio
- **Stars today (2026-11-21):** **87,594** · forks 8,144
- **Licence:** **Apache-2.0** (`LICENSE`), stated in README: *"Apache 2.0 license, with no per-render fees or commercial-use thresholds."*
- **Install, exactly as documented:**
  ```bash
  claude plugin marketplace add heygen-com/hyperframes
  claude plugin install hyperframes@hyperframes
  ```
  Then `/hyperframes:hyperframes`. Standalone (incl. OpenCode) alternative:
  ```bash
  npx skills add heygen-com/hyperframes
  ```
  CLI-only: `npx hyperframes init my-video` → `npx hyperframes preview` → `npx hyperframes render`. Needs **Node.js 22+ and FFmpeg**.
- **What it actually does:** you author a video as HTML — `<div data-composition-id data-start data-width data-height>` plus clips with `data-start` / `data-duration` / `data-track-index`, animated with GSAP, CSS, Lottie, Three.js, Anime.js or WAAPI by registering `window.__timelines`. The engine seeks each frame in headless Chrome and encodes with FFmpeg, so output is deterministic. Ships **9 skills** (6 core: `/hyperframes`, `/hyperframes-cli`, `/hyperframes-registry`, `/media-use`, `/reverse-any-video`, `/style-sampling`; 3 on-demand: `/figma`, `/slideshow`, `/remotion-to-hyperframes`) and a catalog of **"about 450 ready-made blocks and components"** as editable source.
- **Reference claim "85,000 stars": TRUE but understated.** 87,594 today — the reference is ~2.6K behind. Say **"87K+"** on screen, or "almost 88,000" if you want a spoken number, and don't say "85,000" (it invites a fact-check comment that's easy to win).
- **Conditions to state if you show a paid angle:** the framework is Apache-2.0 and free. Two of the nine skills (`/reverse-any-video`, `/style-sampling`) are marked **HyperFrames Pro**, and the Studio Pro plan adds HeyGen video/image/voice/music models. The *repo* is free; some *conveniences* are not.

### 2. GSAP skills — `greensock/gsap-skills`

- **Canonical URL:** https://github.com/greensock/gsap-skills
- **Stars today:** **18,840** · forks 1,206
- **Licence:** **MIT** (the skills repo). GSAP the library is free but *not* MIT — see conditions.
- **Install, exactly as documented:**
  ```bash
  npx skills add https://github.com/greensock/gsap-skills
  ```
  Claude Code marketplace: `/plugin marketplace add greensock/gsap-skills`
- **What it actually does:** 8 Agent-Skills-format skill folders — `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-utils`, `gsap-react`, `gsap-performance`, `gsap-frameworks` — that teach an agent correct GSAP usage (easing, stagger, the position parameter, ScrollTrigger cleanup, `useGSAP`/`gsap.context()`, transform-vs-layout performance). So your agent stops hallucinating GSAP APIs and writes timelines that actually scrub.
- **Reference claim "official skills from GreenSock": TRUE.** Owner is the **greensock** organisation (GreenSock, gsap.com, org created 2012), README says *"Official AI skills for GSAP (GreenSock Animation Platform)"*, and GSAP's own docs/site point at gsap.com. Not a fan project.
- **Conditions:** GSAP itself is **100% free including commercial use** — confirmed on https://gsap.com/pricing/ ("GSAP is now free for everyone, thanks to Webflow's support"), with formerly-Club plugins like SplitText and MorphSVG now in the public `gsap` npm package. But that is GreenSock's **own licence**, not an OSI one — don't call GSAP "open source" or "MIT".
- **Honesty flag:** last commit on `main` is **2026-04-21** — 7 months. The skills still work and the library ships constantly (`greensock/GSAP` pushed 2026-11-04), but do **not** call this repo "actively maintained".

### 3. Blender MCP — `ahujasid/mcp-for-blender`

- **Canonical URL:** https://github.com/ahujasid/mcp-for-blender · site: https://www.mcp-for-blender.com
- **Stars today:** **35,200** · forks 3,219
- **Licence:** **MIT**
- **Install, exactly as documented** (one command sets up the client configs *and* the Blender addon):
  ```bash
  # macOS / Linux
  curl -LsSf https://www.mcp-for-blender.com/install.sh | sh
  ```
  ```powershell
  # Windows PowerShell
  irm https://www.mcp-for-blender.com/install.ps1 | iex
  ```
  If you already have `uv`: `uvx mcp-for-blender setup`. Manual path: `uvx mcp-for-blender` as the MCP command + install the addon, then fully quit and reopen the AI app and open Blender.
- **What it actually does:** a Blender addon runs a socket server; the MCP server exposes tools — `get_scene_info`, `get_addon_status`, `execute_blender_code`, `generate_3d`, `generate_gaussian_world`, `search_assets`, `look`, `disable_telemetry` — so Claude can build and change a real scene, run `bpy` code, and pull in assets. You watch it happen in the viewport.
- **Reference claim "Claude drives Blender": TRUE, with two conditions.**
  1. It is **third-party** — README disclaimer: *"This is a third-party integration and not made by Blender"*. Not Blender Foundation, not an official Blender project.
  2. **The repo was renamed.** It was `ahujasid/blender-mcp`; it is now **`mcp-for-blender`** (PyPI package too). Old configs still work — `uvx blender-mcp` still runs — but link `mcp-for-blender` so people land on the live page.
- **Conditions:** MIT core is free for commercial work. There is an optional **Premium** tier for keyless AI 3D-model generation (Meshy, Hunyuan3D, Tripo, Hyper3D Rodin, World Labs). Telemetry: content collection is **opt-in and off by default**, but a *minimal anonymous usage record* is on unless you set `DISABLE_TELEMETRY=true` — mention it if you're pitching this to a skeptical audience.

### 4. Video Shotcraft — `Vincentwei1021/video-shotcraft`

- **Canonical URL:** https://github.com/Vincentwei1021/video-shotcraft · gallery: https://vincentwei1021.github.io/video-shotcraft/
- **Stars today:** **21,874** · forks 2,022
- **Licence:** **Apache-2.0**
- **Install, exactly as documented:**
  ```bash
  npx skills add Vincentwei1021/video-shotcraft
  ```
  Or hand the agent the link: `Install this skill for me: https://github.com/Vincentwei1021/video-shotcraft`. Or by hand: clone, then `ln -s "$(pwd)" ~/.claude/skills/video-shotcraft` (and the `~/.codex/skills/` equivalent).
- **What it actually does:** tell Claude Code or Codex *"make a promo for my product"*; the agent captures your real pages with Puppeteer, picks shots from a library of tuned motion recipes, storyboards, animates in **Remotion**, cuts to the beat, adds SFX/BGM, checks every frame, and delivers an MP4. README is explicit: *"It is not a video generator. Every frame is drawn by code from your own screenshots and copy."* Output: MP4 **1920×1080, 30 fps, h264**, plus the full Remotion project, an optional CapCut-CN (**JianYing**) draft with per-shot clips and native caption tracks, and a **Motion Workbench** — a CapCut-style browser editor that opens after delivery so you can retime, swap shots and re-export.
- **Reference claim "cinematic product promos from Claude Code/Codex, still editable": TRUE.** All three parts check out, and "editable" is stronger than it sounds — you get source components, not just an MP4.
- **Exact numbers if you show them:** **124 recipe cards in 10 categories, 150 shots total** (README "What's new", 2026-10 refresh). Do **not** use 152 or 157 — those belong to forks/near-clones, not this repo.
- **Net:** Output defaults to landscape 1080p. Nothing says it can't do 9:16, but don't claim vertical is a supported default without testing it.

---

## 3. Facts table

| Claim the reel will show / say | Source URL | Date checked | Status |
|---|---|---|---|
| HyperFrames has 85,000 stars | https://api.github.com/repos/heygen-com/hyperframes | 2026-11-21 | **TRUE but understated** — 87,594. Say "87K+" |
| HyperFrames is Apache-2.0 / free, no per-render fees | https://github.com/heygen-com/hyperframes (README + LICENSE) | 2026-11-21 | **VERIFIED** (API spdx Apache-2.0) |
| HyperFrames ships 9 skills | https://github.com/heygen-com/hyperframes#skills | 2026-11-21 | **VERIFIED** — 6 core + 3 on demand |
| HyperFrames has "about 450" catalog blocks | https://github.com/heygen-com/hyperframes (skill table) | 2026-11-21 | **VERIFIED as the repo's own wording** — quote "about 450", never "450 exactly" |
| HyperFrames install = `claude plugin marketplace add heygen-com/hyperframes` | https://github.com/heygen-com/hyperframes#quick-start | 2026-11-21 | **VERIFIED** (exact text) |
| GSAP skills are official, from GreenSock | https://github.com/greensock/gsap-skills + https://api.github.com/orgs/greensock | 2026-11-21 | **VERIFIED** — owner org `greensock`, gsap.com, org since 2012 |
| GSAP skills = 8 skills, MIT | https://github.com/greensock/gsap-skills/tree/main/skills | 2026-11-21 | **VERIFIED** — 8 folders + llms.txt |
| GSAP skills have 18,840 stars | https://api.github.com/repos/greensock/gsap-skills | 2026-11-21 | **VERIFIED** — say "18K+" |
| GSAP is 100% free, including commercial | https://gsap.com/pricing/ | 2026-11-21 | **VERIFIED** — "GSAP is now 100% free for all users, thanks to Webflow's support" |
| GSAP is open source | — | 2026-11-21 | **FALSE** — custom GreenSock licence, not OSI. Don't say it |
| Blender MCP has 35,200 stars | https://api.github.com/repos/ahujasid/mcp-for-blender | 2026-11-21 | **VERIFIED** — say "35K+" |
| The repo is called blender-mcp | https://github.com/ahujasid/mcp-for-blender | 2026-11-21 | **OUTDATED** — renamed to `mcp-for-blender`; `uvx blender-mcp` still works |
| Blender MCP is official / by Blender | https://github.com/ahujasid/mcp-for-blender (disclaimer) | 2026-11-21 | **FALSE** — third-party, MIT, explicitly not made by Blender |
| Blender MCP install is one command | https://github.com/ahujasid/mcp-for-blender#quickstart | 2026-11-21 | **VERIFIED** — `curl -LsSf https://www.mcp-for-blender.com/install.sh \| sh` |
| Video Shotcraft exists under that name | https://github.com/Vincentwei1021/video-shotcraft | 2026-11-21 | **VERIFIED** — repo `video-shotcraft`, Apache-2.0 |
| Video Shotcraft has 21,874 stars | https://api.github.com/repos/Vincentwei1021/video-shotcraft | 2026-11-21 | **VERIFIED** — say "21K+" |
| Video Shotcraft = 124 cards / 150 shots | https://github.com/Vincentwei1021/video-shotcraft#whats-new | 2026-11-21 | **VERIFIED** (Oct 2026 refresh). Forks say 152/157 — ignore |
| Video Shotcraft output is "still editable" | https://github.com/Vincentwei1021/video-shotcraft#what-you-get | 2026-11-21 | **VERIFIED** — Remotion project + Motion Workbench + JianYing draft |
| Video Shotcraft install = `npx skills add Vincentwei1021/video-shotcraft` | https://github.com/Vincentwei1021/video-shotcraft#install | 2026-11-21 | **VERIFIED** (exact text) |
| OpenMontage has 82,006 stars, AGPL-3.0 | https://api.github.com/repos/OpenMontageInc/OpenMontage | 2026-11-21 | **VERIFIED** — say "82K+"; AGPL, not MIT |
| Remotion is free for commercial use | https://github.com/remotion-dev/remotion/blob/main/LICENSE.md | 2026-11-21 | **CONDITIONS** — free ≤3 employees, non-profits, individuals |
| Remotion is open source | https://api.github.com/repos/remotion-dev/remotion | 2026-11-21 | **FALSE** — API spdx NOASSERTION, "Remotion License", source-available |
| three.js / manim are MIT | https://api.github.com/repos/mrdoob/three.js · /3b1b/manim | 2026-11-21 | **VERIFIED** — 119,051 / 96,746 stars |
| "20 free repos" | all of the above | 2026-11-21 | **TRUE with one asterisk** — 19 are unconditionally free for commercial work; Remotion is free only ≤3 employees. Say "20 free repos" only if you add "one has a small-team licence" or drop Remotion to 19 + a bonus |
| Combined ~602,000 stars | sum of the 20 API counts | 2026-11-21 | **VERIFIED** — say "600K+" |

---

## 4. Do-not-say list

**Numbers**
- Don't say "85,000 stars" for HyperFrames — it's 87,594. "87K+" only.
- Don't say a bare star count without "K+"; they drift daily. Never say "exactly 602,000".
- Don't quote Video Shotcraft as 152 or 157 cards. This repo is **124 cards / 150 shots**.
- Don't say "450 blocks" as a hard fact — the repo says "about 450".

**Licence traps**
- **Remotion** — source-available, **not** OSI. Free for individuals, non-profits and companies of **up to 3 employees**; bigger orgs need a paid company licence, and you may not resell a derivative. If the reel says "all 20 are free and open source", it is wrong.
- **GSAP** — free including commercial, but under GreenSock's own licence, not MIT/OSI. Don't call it open source.
- **OpenMontage** — AGPL-3.0. Free to use and sell work made with it; but if you modify and *distribute* it, your version must be AGPL. Don't call it MIT.
- **Blender MCP** — MIT core, but a **Premium** paid tier exists for keyless 3D generation. Don't say "everything is free".
- **HyperFrames** — Apache-2.0 core, but `/reverse-any-video` and `/style-sampling` are **Pro** skills, and Studio Pro is paid. Don't say "all 9 skills are free".
- **brag** — the skill is MIT; `letsbrag.app` is a paid/hosted product. Don't conflate them.

**"Official" claims**
- Only **GSAP skills** may be called official (GreenSock's own org). HyperFrames is official *for HyperFrames* (it's HeyGen's repo) but is not an Anthropic or Adobe product.
- **Blender MCP is explicitly not official** — README: "not made by Blender". Never imply Blender Foundation involvement.
- No Anthropic-endorsed "official Claude motion skill" exists; every skill here is third-party or first-party-to-its-own-tool. Don't say "Anthropic's official…".

**Stale / dead — do not recommend even if they rank high in search**
- `penpot/penpot-mcp` — **archived** (API `archived: true`, last push 2026-03-19). MPL-2.0, official Penpot, but dead.
- `abhiemj/manim-mcp-server` — last commit **2025-05-19** (18 months). Popular but abandoned.
- `airbnb/lottie-web` — last push **2025-09-01**. Don't pitch it as current.
- `grab/cursor-talk-to-figma-mcp` — last commit 2026-07-26 (4 months) and named for Cursor; fine as an also-ran, don't feature it.
- **GSAP skills `main` last commit 2026-04-21 (7 months).** Still correct and still installable — but never say "actively maintained" or "just updated". If you need a freshness line, use the GSAP *library* (2026-11-04) instead.

**Unverified — keep out of the script**
- I did **not** verify the claim that `mg-styles-15` films were made by "Claude Opus 5.5". That's the repo's own wording; attribute it ("the repo says…") or omit the model name.
- I did **not** verify HyperFrames Pro pricing, Blender-MCP Premium pricing, or any letsbrag.app price. Show no prices.
- I did **not** verify Video Shotcraft renders vertical 9:16. Its documented default is 1920×1080. Don't claim vertical support.
- The "20 repos" frame is editorial, not a ranking published anywhere. Don't imply a listicle source, award, or benchmark.
- No independent benchmark shows any of these produce "better" motion than another. Quality claims are opinion — mark them as yours.
- Star counts for `iart-ai/motion-skills` moved 1,976 → 1,977 between two calls 20 minutes apart. Treat every number as ±a few hundred.
