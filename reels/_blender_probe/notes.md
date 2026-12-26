# Blender probe — does a rendered 3D object belong in the haneefbuilds frame?

Not a reel. A 3 s style test, made 2026-11-23. Nothing here is registered as a skill.

## What was built
- `blender_skills_lab/probe/probe_prop.py` — Blender 5.3 EEVEE scene: three rounded slabs (paper / salmon / white card),
  matte Principled (roughness 1, specular 0), inverted-hull ink outline (solidify, flipped normals, backface-culled ink
  material, 0.008), orthographic 3/4 camera, 30° eased sweep, transparent RGBA.
- `remotion/public/blender_probe/obj_0001..0090.png` — 90 frames, 1080×1920. **52 MB** (0.59 MB/frame).
- `remotion/src/reels/blender_probe/Probe.tsx` + `BlenderProbe` in `Root.tsx` — the real `Stage`, `Headline`, `Chrome`
  over that sequence, plus a code-drawn contact shadow.
- `reels/_blender_probe/` — `blender_probe_v2.mp4`, `probe_cover.png`, `probe_f44.png`, `probe_f89.png`,
  `compare_phonebox_vs_probe.png`.

## Numbers
| | |
|---|---|
| Blender frames | 90 in 55 s (0.61 s/frame at 1080×1920, EEVEE, M-series Metal) |
| Remotion render | 11 s for 90 frames → 1.7 MB mp4 |
| Asset weight | 52 MB of PNGs for 3 s of screen time |
| Iteration loop | edit bpy → 55 s → edit Remotion → 11 s. Usable, not fun |

## What the test actually proved
1. **Palette lock works.** Constrained to paper/salmon/ink, matte, no specular drift, thin ink outline, composited on
   the real Stage — it does not read as a foreign object. `compare_phonebox_vs_probe.png` is the evidence.
2. **It reads better on Stage than on flat paper.** On `#E9E7E3` the paper-coloured base slab nearly vanishes; the
   warm radial glow and gradient in `Stage` give it separation for free.
3. **The honest problem:** to make it fit we had to flatten it until Blender was doing what CSS already does —
   rounded rectangles in slight 3/4 perspective. The kit draws those crisper, at 1/50th the file size, and can
   re-time them to a word. That trade is bad for a stack of slabs.
4. **The only things code can't do here** are the ones this prop didn't exercise: a genuinely changing silhouette
   (the layers separating on a word), real occlusion/contact shadow between parts, and a camera move that reveals
   a different face rather than a rotated flat plane.

## Verdict
Not for the current format as a standing ingredient. Keep it as an option for **one beat** in a reel where the
subject is physically an object and the motion is the point — a stack that explodes into its layers, a device that
opens. For type-and-card beats, CSS still wins.

The 28 skills were not needed for any of this: a ~150-line bpy script we control did the whole job. They would matter
for rigging, animation, texturing and export — not for one prop.

## Reproduce
```bash
cd ~/Documents/blender_skills_lab/probe && blender -b --factory-startup -P probe_prop.py
cd ~/Documents/haneef_build_ig_video_production/remotion && npx remotion render src/index.ts BlenderProbe out/blender_probe_v2.mp4 --port=3417
```
Remove: `rm -r remotion/public/blender_probe remotion/src/reels/blender_probe` and the `BlenderProbe` line in `Root.tsx`.
