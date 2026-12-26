# Facts — "20 free repos" (a motion studio for Claude)

Checked 2026-11-21 from primary sources (GitHub API, raw README/LICENSE, gsap.com/licensing). Full detail in
`research.md`; independent verification in `verify.md`. Owner said the reference script is the script — the only edits
are a true replacement for its "this whole reel was made with it" line and the star form.

## The four picks (on screen / in the voice)

| Claim | Status | Source |
|---|---|---|
| HyperFrames — **heygen-com/hyperframes** — **87,594 stars** — Apache-2.0 | verified; the reference's 85,000 is true but stale → we say **85K+** | GitHub API, 2026-11-21 |
| HyperFrames writes animation as plain HTML and renders it to video | verified | README |
| HyperFrames is fully free | **condition**: core free; **HyperFrames Pro $25/mo**, 2 of 9 skills marked Pro | README / pricing |
| GSAP skills — **greensock/gsap-skills** — 18,840 stars — MIT — **official** (verified GreenSock org) | verified | GitHub API, README |
| GSAP itself is open source | **false**: free under Webflow's custom "No Charge" licence, with prohibited uses (competing visual builders) | gsap.com/licensing |
| GSAP skills actively maintained | **not claimed** — last commit 2026-04-21 | GitHub API |
| Blender MCP — **ahujasid/mcp-for-blender** (renamed from blender-mcp) — 35,200 stars — MIT | verified | GitHub API |
| Blender MCP is official Blender | **false** — README says not affiliated with the Blender Foundation | README |
| Video Shotcraft — **Vincentwei1021/video-shotcraft** — 21,874 stars — Apache-2.0 | verified | GitHub API |
| Shotcraft output is editable | verified — returns the Remotion project, a CapCut-style browser editor and a JianYing draft | README |
| "20 free repos" | true for 19; **Remotion** (used by several skills) is source-available, free only ≤ 3 employees | Remotion licence |

## The 20 (DM asset)

Heroes first: HyperFrames, GSAP skills, Blender MCP, Video Shotcraft. Then OpenMontage, brag, Figma-Context-MCP,
html-video, blender-skills, claude-animated-shorts, mg-styles-15, figma-console-mcp, iart-ai/motion-skills,
motionmaxxing, motion-video-kit, claude-remotion-skill, motion2code, three.js, manim, Remotion. Total **602,002 stars
≈ 600K+**. Full URLs, licences and one-liners in `research.md`.

## Script edits vs the reference (owner: same script)
- Line 5: the reference's "This whole reel was made with it." is **false here** — this reel is Remotion, not
  HyperFrames. Replaced with **"No timeline. No keyframes."** (true of HyperFrames, no claim about this reel).
- "85,000 stars" → **"85K+ stars"** (true now and stays true). Voice: "eighty-five thousand plus".
- Never say "open source" for GSAP or Remotion. Say "free" with the caveat where a paid tier exists.
- "Official" only for GSAP skills. Blender MCP must never be called official.
