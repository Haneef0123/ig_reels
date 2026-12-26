# QA — rea-video reel (v5, 2026-11-22)

**What it is.** A 25.2 s / 755-frame 9:16 reel adapting a reference reel about `JuneYaooo/rea-video` (an open-source
agent skill that reverse-engineers a video shot by shot) into the haneefbuilds motion-graphics format. 92 words,
owner's VoiceStudio voice (seed 21), reused music bed, no talking head, no screen recordings.

Deliverable: `reels/rea_video/reel_rea_video_v5.mp4` · contact sheet: `contact_sheet_v5.png` · frames:
`style_frames/board.png` (approved before the build).

## Export numbers (measured on the exported file)

| check | result |
|---|---|
| resolution / fps | 1080×1920, 30/1 |
| frames | 755 (= composition 755) |
| duration | 25.20 s |
| video codec | H.264 High, CRF 16 master |
| audio | AAC LC, 44.1 kHz, stereo |
| loudness | **−14.0 LUFS**, true peak **−1.5 dBFS** (two-pass loudnorm) |

## Word check (Whisper small.en, no prompt, on the export)

92 script words, 93 heard, all in order. Two diffs, both spelling only:
`REA` → "ria" (0.65), `AI-generated` → "AI generated". The keyword **reverse** is heard but scored 0.04 — that is the
leading-silence artifact, not a clipped word: the take has a 140 ms lead-in (added after v2, where the "R" started at
sample 0 with a 0.39 peak) and the mix measures 0.20 RMS at 0.16–0.55 s. Nothing is swallowed.

## Picture — three passes

1. **Still pass** (before render): hook thumbs were invisible for the first 2 s; the Plan beat rendered an empty paper
   frame for 1.6 s because its cards were keyed to their spoken words; the name beat shrank into the browser bar 0.5 s
   too early; the dark beat was empty until the slam; phone timecode badges escaped their frames (missing
   `position: relative`).
2. **Render pass 1 (v1)**: caught the take starting mid-consonant, a 0.5 s empty classifier gap, and the classifier /
   timeline cards colliding during the handoff (replaced with a push into the shot frame).
3. **Render pass 2 (v4)** — the plan beat showed an empty summary bar and an empty GENERATE card for ~1.5 s (both were keyed to spoken words instead of the scene). Both now arrive with the cards.
4. **Audit pass (v3/v4)**: an independent audit of every on-screen claim against `facts.md` removed four unsupported
   items — "give it a link" (the CLI takes a local file: voice re-cut to "clip", card now shows a file path),
   "4 cuts/s" (contradicted its own 8 shots / 37.7 s), "cadence 30 fps" as detection evidence (→ "frame cadence"),
   "for veo / sora / seedance" (→ "for any video model"). Added: `paid model calls` on the GENERATE card, `example
   shot` on the classifier, `repo holdout · 99.6%`, `runs locally` (not "offline"), the documented install line, and a
   readable "separate project" note under the remake beat. The salmon beat no longer prints "It's called" twice.

## Transitions (each exits into the next)

push into the title → salmon frame becomes the browser bar → whip → push into the shot frame → timeline fades under it
→ slide → cards fan → lights out → salmon diagonal wipe → slam. No hard cuts, no plain crossfades.

## Facts on screen (all dated 2026-11-22)

12,123★ (re-pulled at render), 1,788 forks, Apache-2.0, created 2026-10-29, `install github.com/JuneYaooo/rea-video`,
ffmpeg + Python 3.10+, report.html + VIDEO.md, 11 shot labels, SRT/ASS, ±0.1 s caption timing, ±0.2 s SFX placement,
99.6% shot-duration-weighted holdout accuracy (tools only), MiniMax H3 as the default remake model, capsule-cinema as
a separate companion project. Numbers that are illustrative carry `example data` / `example shot` / `counts vary`.

## Not verified

- **Nobody has listened to the mix.** I can measure it, not hear it: the bed sits at 0.34 and ducks to ~0.13 while the
  voice speaks; worth one listen on phone speakers before posting.
- Not watched on a phone (checked at 1080×1920 and in a 2 fps contact sheet only).
- Stars/forks drift hourly; the card says `snapshot · 22 nov 2026`.
- "Completely free" refers to the analysis (tools-only); generation costs money, which the plan card now says.
