# QA — "20 free repos" (a motion studio for Claude) — three edits

**What:** three cuts of the reference reel (`reference.mov`, 1080×1920, 30 fps, 38.3 s, 110 words, 2.86 w/s, 0 hard cuts,
dark/orange) rebuilt in the house look. Same script and voice across all three.

**Script:** the reference script verbatim, with two truth fixes (owner approved the topic and script):
- "This whole reel was made with it." is **false here** — this reel is Remotion, not HyperFrames. Replaced with
  **"No timeline. No keyframes."** (true of HyperFrames; no claim about this reel).
- 85,000 → **85K+** (87,594 today; 85K+ stays true).

**Facts:** two independent primary-source passes (`research.md`, `verify.md`). HyperFrames `heygen-com/hyperframes`
87,594 ★ Apache-2.0 (Pro $25/mo, 2 of 9 skills Pro); GSAP skills `greensock/gsap-skills` 18,840 ★ MIT, official —
but GSAP itself is free under a custom licence, **not open source**; Blender MCP now `ahujasid/mcp-for-blender`,
35,200 ★ MIT, **not affiliated with Blender**; Video Shotcraft `Vincentwei1021/video-shotcraft` 21,874 ★ Apache-2.0.
"20 free" is true for 19 — Remotion (used by several of the 20) is source-available, free ≤ 3 employees.

**Voice:** VoiceStudio profile `4aacc994`, speed 1.04, three seeds: 7 = 36.07 s (picked), 21 = 34.50 s (rushed),
42 = 31.62 s (too fast). Aligned with `align_words.py`; hand-fixed the filled `85K+` (heard as "85,000 plus"),
`Video`/`Shotcraft`, and `and it renders`.

**The three edits**
| | Length | Music | What is different |
|---|---|---|---|
| v1 | 37.6 s · 1127 f | Mixkit Cat Walk | reference order: **marquee opener** (two drifting rows of 10 + a 20 → 4 card) → four picks → **full-salmon HyperFrames** → HTML→video → no-timeline → GSAP → easing → Blender → **dark 3D viewport** → Shotcraft → editable → CTA |
| v2 | 37.6 s · 1127 f | Tick Tick Boom | marquee opener, **salmon shortlist grid**, paper HyperFrames card, DM-sent end card |
| v3 | 29.4 s · 881 f | none (SFX) | short cut from the same take: drops "No timeline", the GSAP easing explanation and "edit every shot" |

**QA:** two independent reviewers (v1; v2+v3) on the first exports, ~60 full-res frames and 8–20 fps transition strips.
Fixed: the "renders straight to video" pill and the Shotcraft subtitle revealed seconds early; the counter at 0 under an
"85K+ stars" pill; Chrome "building" while the card said "built ✓"; the typed prompt rewinding; sub-22 px labels in the
shortlist, easing, timeline and 20-up grid; the v2 "four" chip invisible on salmon; empty shortlist/Shotcraft gaps; the
dark→paper grey crossover; the CTA card rising too early. Accepted as-is: footer contrast on the dark beat (shared kit),
the CTA sticker's corner bleed (deliberate sticker), green licence chips (the theme allows green for "MIT · free").

**Exports**
| file | frames | loudness | true peak |
|---|---|---|---|
| `reel_motion_repos_v1_bed.mp4` | 1127 / 37.6 s | −14.0 LUFS | −1.5 dBFS |
| `reel_motion_repos_v2_ttb.mp4` | 1127 / 37.6 s | −14.0 LUFS | −1.4 dBFS |
| `reel_motion_repos_v3_short.mp4` | 881 / 29.4 s | −14.0 LUFS | −1.3 dBFS |

All 1080×1920, 30 fps, H.264 High, AAC LC 44.1 kHz stereo.

**Word check (no prompt, on the exports):** v1 and v2 — all lines in order; v3 — all 80 words of the short script.
Only differences: "HyperFrames" → "hyper frames", "85K+" → "85,000 plus", "GSAP" → "GSA P", "Shotcraft" → "shot
craft", "Codex" → "codecs". No missing or phantom words.

**Not verified**
- Nobody has listened to any of the three mixes (bed levels, the impact under each pick, the riser into STUDIO).
- Not watched end to end on a phone.
- Star counts, licences and the 20-list move weekly — re-check before posting.

**Note:** a parallel session was editing `video_effects` in the shared `Root.tsx` during this build, so the three cuts
render from a private entry point: `npx remotion render src/index_motion_repos.ts MotionReposV<N> …`.
