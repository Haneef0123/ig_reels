# QA — "Twelve video effects Claude can create"

Reel: `reels/video_effects/reel_video_effects_v1.mp4` · 1080×1920 · 30 fps · **886 frames · 29.53 s**
Code: `remotion/src/reels/video_effects/` (`VideoEffects`, `VideoEffectsNoMusic`) · master `remotion/out/video_effects_v12.mp4`
Reference: a creator's "17 video effects" reel (talking head + checklist). Format recreated; nothing traced or reused.

## Voice

- VoiceStudio, owner's profile `4aacc994`, seed **42**. Every word heard in a no-prompt Whisper pass.
- **Re-cut for pacing** (`voice/take_paced.wav`): measured pauses spliced into the take's own room tone so every spoken
  number sits on an exact **1.80 s** grid. Nothing is time-stretched; the words are untouched. 22.40 s → 28.09 s.
- Consequence: each effect gets 1.80 s of screen instead of the read's uneven 0.76–1.70 s, **and** every picture event
  still lands on its spoken number. Those two used to fight each other; the re-cut is what resolves it.
- `words.json` shifted analytically with the splices (no re-alignment drift). Three words that shared a start time in
  the raw alignment were nudged by ≤ 40 ms.

## Picture — beats

All 12 beats are 1.80 s, and each one's card, name and filmstrip cell arrive together **on its spoken number**
(measured offset −20 ms, i.e. one frame early so the card is settled as the syllable lands).

| # | Effect | Beat starts | Spoken number | Offset |
|---|---|---|---|---|
| 1 | Orbit | 2.64 | 2.66 | −20 ms |
| 2 | Digital zoom | 4.44 | 4.46 | −20 ms |
| 3 | Phone mock-up | 6.24 | 6.26 | −20 ms |
| 4 | Headline wall | 8.04 | 8.06 | −20 ms |
| 5 | Zoom-through cut | 9.84 | 9.86 | −20 ms |
| 6 | Chart grow | 11.64 | 11.66 | −20 ms |
| 7 | Pull-back reveal | 13.44 | 13.46 | −20 ms |
| 8 | Paper cut | 15.24 | 15.26 | −20 ms |
| 9 | Doodle boil | 17.04 | 17.06 | −20 ms |
| 10 | Vertigo | 18.84 | 18.86 | −20 ms |
| 11 | Cover story | 20.64 | 20.66 | −20 ms |
| 12 | Glass type | 22.44 | 22.46 | −20 ms |
| — | payoff "just code" | 24.21 | 24.21 | 0 |
| — | CTA / EFFECTS slam | 25.89 / 26.03 | 25.89 / 26.03 | 0 |

## Picture — defects found and fixed

Six render passes, each audited frame by frame.

1. **Two names superimposed at every boundary** (e.g. frame 133: "orbit" stamped across "Digital"). The kit's
   Headline crossfades two blocks in one box. Replaced with a one-block-at-a-time title that snaps in — no overlap,
   no blank.
2. **A faint "EFFECTS" ghost 3–4 frames before the slam** (4% opacity at 1.8× scale, visible behind the list). The
   sticker's opacity ramp started fractionally early; it is now exactly 0 until the slam (R−G measured 0.0 → 5.5 before,
   2.9 → 2.9 after).
3. **Numbers glued onto the previous headline** ("Zoom-through cut Six") — number words are now blanked for display.
4. **Beats 0.34–0.51 s off the voice** (beat 2 started 0.51 s after "Two"; beat 8 started 0.37 s before "Eight") — the
   re-cut plus a 12-row sync table fixed all twelve.
5. **Salmon beat had no background of its own** — only the text changed colour; the scene now draws a full-bleed frame.
6. **Empty cards** — paper cut arrived as a bare mat, the hook's cards arrived blank, the end card began its climb at
   y=1560 (inside frame) and peeked over the dark beat. All scenes now start their internal motion 0.20 s before their
   beat, and the end card starts at 1990.
7. **Text collisions** — pull-back's `9:16` chip sat on the "SHOT 07" label; the "typed EFFECTS" row crowded the footer.
8. **Frame 0 was a bare paper screen** — the hook now starts 0.26 s before zero.

## Torn frames (found by the owner at 11 and 12)

Frames **619–724 (20.63–24.13 s)** rendered *tiled*: the whole frame — chrome, title, footer — repeated four times
vertically, with the demo card missing. It started on the "Cover story" beat and ran through "Glass type".

- Not a layout bug: rendering those exact frames as stills came out clean, so it was a browser compositor glitch during
  the batched render.
- Two changes: the glass panel no longer uses `backdrop-filter` (rebuilt as a duplicate of its own backdrop with a CSS
  blur — same look, no compositor-only path), and the render is now three muted chunks (0–299, 300–599, 600–885) with
  fresh tabs each, concatenated, with the audio muxed back from the full master.
- Re-scanned all 886 frames: **0 tiled frames**.
- `scripts/check_frames.py` now does this scan on any render (tiling, blank card, missing text, missing title) so it
  gates future reels.

## Per-frame audit

Every one of the 886 frames measured (270×480): card-white fraction, luminance variance, ink fraction in the content
zone, ink fraction in the headline zone.

- **0 frames** with an empty card, a card without text, two cards fully exposed, or a torn/tiled frame.
- **10 single frames** where the incoming title is still at <2% ink because it is mid blur-in (33 ms each, at 4.37,
  6.17, 7.97, 9.77, 11.57, 13.37, 15.17, 16.97, 20.57, 22.37) — checked at full res, the word is visible, just soft.
  Not blank, not overlapping.
- No element outside y 190–1680 on any settled frame.

## Sound (earshot)

`earshot critique` on the delivered file: **launch-grade — 22 of 23 scored metrics in range (97%), 0 critical, 0 major.**

| | value | ref |
|---|---|---|
| loudness | −14.0 LUFS, true peak −1.2 dBTP | ok |
| sync: onset on visual events ±100 ms | **89%** | 81% |
| stereo width (side vs mid) | −9.5 dB (was −17.7) | −8.5 |
| music presence | 100% | 100% |
| realness | 0.97 | ≥ 0.77 |

- Bed rebuilt from the song's **instrumental stem**: two bar-aligned sections (19.97 s + 10.68 s) joined at a beat with
  5 ms fades, no level step at the seam; a downbeat lands on the spoken keyword at 26.03 s (measured 1 ms on the earlier
  grid, re-verified after the join).
- A 0.22 s stop-down at 25.68–25.90 returns into the slam.
- One minor open note: the closing 3 s sits **1.4 LU louder** than the body (refs tend to fall away at the end). Left as
  is — the CTA is the point of the reel.

## Export

`1080×1920`, `30/1`, 886 frames, H.264 High, AAC LC 44.1 kHz stereo, **−14.0 LUFS**, true peak **−1.2 dBFS**.

Word check on the delivered file, Whisper `small.en`, no prompt: all 56 words in order. Differences are digits
("twelve" → "12") and split compounds ("zoom-through" → "zoom through").

Two readings in the full-file pass looked like defects — "wall" → "walled" and "comment effects" → "common defects".
Both cross-checked on the isolated regions with `small.en` **and** `medium.en`, against the original take and the
re-cut: all four say "comment effects, and I'll send you all 12 prompts." and "headline wall". The full-file reading is
an artefact of the bed and the impact sitting under that word, not the audio.

## Covers

Three, same lockup, different ground — all house palette. Upload the **4:5**; the 9:16 is kept in case of a feed crop.

| | ground | file (4:5) |
|---|---|---|
| v1 | paper, the number on a salmon slab with selection ticks | `cover/cover_v1_4x5.png` |
| v2 | dark, cream type, salmon rule | `cover/cover_v2_4x5.png` |
| v3 | full salmon | `cover/cover_v3_4x5.png` |

Shared lockup: 360 px **12**, "video effects", `NO FOOTAGE · ALL IN CODE`, then a 4×3 mosaic of **twelve real frames**
from the finished reel (one per effect, cropped below each card's title bar). Compare: `cover/board_3up.png`, and at
profile-grid size `cover/thumbs_row.png`.

```bash
cd reels/video_effects
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for v in 1 2 3; do
  "$CH" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --window-size=1080,1920 --virtual-time-budget=9000 \
    --screenshot="$PWD/cover/cover_v$v.png" "file://$PWD/cover/covers.html?v=$v"
  ffmpeg -y -i cover/cover_v$v.png -vf crop=1080:1350:0:285 cover/cover_v${v}_4x5.png
done
```

## Not verified

- **Nobody has listened to it.** Levels, sync and structure are measured (earshot + loudnorm + RMS), not heard.
- Not watched on a phone. 1.80 s a beat is deliberate; if it drags, drop to 1.6 s by shortening the inserted pauses.
- The voice take was picked by transcription, not by ear.
