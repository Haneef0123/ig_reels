# QA — styles_ten (one rocket, ten art styles)

Three versions, one script, one voice take. 1080×1920, 30 fps, 939 frames, 31.4 s.

| | V1 · Gallery | V2 · Full bleed | V3 · Prompt → render |
|---|---|---|---|
| file | `reel_styles_ten_v1.mp4` | `reel_styles_ten_v2.mp4` | `reel_styles_ten_v3.mp4` |
| styles arrive | card flips on its Y axis | filmstrip pulls up | prompt types, art resolves |
| pop beats | salmon ten-up grid, dark code beat | same, edge to edge | contact sheet, code in the window |

## Voice
- One VoiceStudio take (profile `4aacc994`), 19.33 s raw, re-timed to **1.70 s per style name** by cutting at the take's own
  silences and filling the gaps with room tone tiled from the same take (`voice/pace_voice.py`). No retakes, no stitched
  breaths, no time-stretch.
- Word times are computed from the splice offsets, then installed as `words.json`; every picture event uses `ws(i)`.

## Picture QA
- **Frame scan (30 fps, all 939 frames, each version), two tests** (`check_frames.py`): a frame that differs from both
  its neighbours (a corrupted frame) and a frame that repeats a strip of itself (Chrome mis-tiling). Result:
  **no corrupted or repeated frames; the only "outlier" frames are the ten card flips, the grid push-in, the wipe and the
  keyword slam**, i.e. real fast motion.
  Two causes found and fixed: (a) ten live SVG thumbnails with blur/turbulence filters on screen at once made Chrome
  mis-tile — they are pre-rendered PNGs now (`public/styles_ten/thumbs/`); (b) at 16 motion-blur samples the renderer
  raced on ~2 frames per beat at concurrency 8 — **samples are now 8**, which removed it.
- **Stained-glass flicker (owner report):** the style used `mix-blend-mode: screen` on four full-frame layers; inside a
  motion-blur stack Chrome composited them against a stale backdrop and flashed warm for one frame. Blend modes removed.
  Measured on the stained beat: frame-to-frame difference **8.78 → 0.44 mean (max 137 → 0.86)**.
- **Contact sheets** at 2 fps reviewed for all three: headline never runs to three lines, nothing collides with the tag
  row or the footer, no blank paper between beats.
- Fixed across passes: "Stained glass." headline overflowed the frame (size heuristic now measures actual line width);
  the salmon grid and the dark code beat both sat at ~50 % for 8 frames (handoff tightened, code types from the word);
  V1's card was 24 px short so flames touched the bottom edge; sticker "LAUNCH" pill clipped by the film bar;
  isometric porthole re-cut as a thin brass ring; watercolour given a second pigment pass; blank opening now types the
  prompt.

## Export
- H.264 High, yuv420p, 1080×1920, 30/1, AAC 192k stereo 44.1 kHz, faststart.
- **−14.0 LUFS integrated, true peak −1.4 dBFS** (target −14 ± 0.5, TP ≤ −1).
- Frame count matches the composition (939) in all three.

## Final-mix word check (Whisper small.en, no prompt, on the exported file)
47 script words / 49 heard. Only expected deltas: `ten` → `10` (three times, digits), `cutout` → `cut out` (the hyphen)
and `ASCII` → `a SCII` (spelled letters). No swallowed words, no phantom words.

**"Glass" was cut short (owner report) and is fixed:** the re-timing splice between "Glass" and "Notebook" was placed at
the word timestamp (9.72 s) instead of the pause after it (9.80 s), so the final /s/ was trimmed by the splice fade. The
cut now searches 0.14 s past every name's end. Verified on the paced take: the word decays naturally to silence at
16.21 s. The pause filler was also an 80 ms room-tone loop — a 12.5 Hz buzz under every gap — and is now clean silence.

## Not verified
- **Nobody has listened to the mix.** Levels are measured, not heard: check the voice against the bed on a phone speaker.
- Not watched on a phone or in Instagram (safe zones are measured, not tested in-app).
- The "ten prompts" DM promise is text-ready (`prompts.md`) but nothing is automated.
- Claude/Anthropic claims are demo framing; the end footer carries `spec ad · not affiliated with Anthropic`.
