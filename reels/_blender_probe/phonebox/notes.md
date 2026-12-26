# PhoneBox × Blender — three reel frames rebuilt with a real 3D phone

Three beats of `reels/phonebox` (the `a_desk` variant), rebuilt so the phone is a rendered object instead of a CSS mock.
Stills, not a reel. Nothing registered as a skill. Made 2026-11-23.

## The three frames

| frame | reel time | original beat | what changed |
|---|---|---|---|
| `hook` | 1 s | old phone on a card, cracked screen, battery 12%, recycle bin | the phone is a 3D object lying at −54° / 24°, screen is the 2016 Android home with crack lines in the texture |
| `buzz` | 13 s | dark beat, phone upright, rings, "Needs your input" | 3D phone with the notification card as an **emissive screen**, rings kept in code behind it |
| `widgets` | 9 s | a *card* showing the desk panel | **not a rebuild** — the panel became a phone screen (CPU 23%, Night Shift, 24°, sessions, disk/gpu/ram/uptime) |

## How it is made
1. `remotion/src/reels/phonebox_blender/Screens.tsx` — the three screen faces drawn with the kit at **900 × 1950**
   (the screen quad's aspect), exported as stills via the `ScreenStill` composition.
2. `blender_skills_lab/probe/phone_prop.py` — one body (cube + bevel 0.065 + weighted normals), a screen quad with an
   **Emission** shader so the UI keeps its exact kit colours, punch-hole, two side buttons, ortho camera per pose,
   1080×1920 RGBA, `Standard` view transform (AgX desaturates the salmon).
3. `remotion/src/reels/phonebox_blender/Stills.tsx` — `PhoneProbe` puts that PNG on the real `Stage` with the real
   `Headline` / `Chrome`, plus a code-drawn contact shadow. Placement lives in `SHOT` (scale / y / shadow).

## Numbers
| | |
|---|---|
| Screen textures | 3 stills, ~450 KB each |
| Phone renders | 3 poses in **8.3 s total** (2.8 s each, 1080×1920 EEVEE) |
| Stills | 3 in ~15 s |
| Assets | 3 phone PNGs, 4.5 MB total — vs 52 MB for the 90-frame turntable |

## What this proves, honestly
- **A rendered phone with a live UI texture holds the house frame.** This is the case where 3D beats CSS: the reel's
  CSS phone is a flat rectangle with a fake tilt, while the render has real perspective, a real bezel, a real
  punch-hole, and the screen foreshortens correctly.
- **The 3.4 MB-per-still cost is fine; the 590 KB-per-frame of an animated turntable is not.** If 3D goes in a reel, it
  should be 1–3 stills with camera drift in Remotion (a still + `Stage`'s own camera), not a rendered animation.
- **Emissive textures are the trick.** Lighting the screen with a normal shader would have wrecked the palette; an
  Emission shader keeps the kit's colours exact and still lets the body be lit.
- **The widgets frame is a reinterpretation, not a rebuild** — the original showed a white card, and a 16:9-ish panel
  does not survive being squeezed onto a 9:19.5 phone. It needed a re-layout (tiles resized, extra disk/gpu/ram row).
  Any 3D version of a card beat costs design work, not just render time.

## Reproduce
```bash
cd ~/Documents/haneef_build_ig_video_production/remotion
for k in hook buzz widgets; do npx remotion still src/index.ts ScreenStill out/screen_$k.png --props="{\"kind\":\"$k\"}" --port=3417; done
cd ~/Documents/blender_skills_lab/probe && blender -b --factory-startup -P phone_prop.py
cd ~/Documents/haneef_build_ig_video_production/remotion
for v in hook buzz widgets; do npx remotion still src/index.ts PhoneProbe out/pb_$v.png --props="{\"variant\":\"$v\"}" --port=3417; done
```
