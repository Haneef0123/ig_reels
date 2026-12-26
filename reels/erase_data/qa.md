# erase_data — QA

**File:** `reels/erase_data/reel_erase_data_v1.mp4`
**Spec:** 1080×1920 · 30 fps · 54.6 s · 1,636 encoded frames (54.53 s of unique frames) · H.264 High · AAC-LC
44.1 kHz stereo · 28.1 MB
**Loudness:** −14.0 LUFS integrated · true peak −1.3 dBFS (target −14 / −1.5; the peak is 0.2 dB over target but below
−1.0, which is fine for Instagram).
**Voice:** VoiceStudio, owner profile `4aacc994`, seed 7, take 2 (53.2 s of speech). The engine ignored the `speed`
parameter — 1.1 and 1.28 renders were byte-identical — so this is the natural read the owner chose.
**Music:** reused Mixkit “Cat Walk” bed (the `free_llm_api` bed), crossfade-looped to 58 s, 0.38 under speech ducking.

## Checks run

| Check | Result |
|---|---|
| TypeScript (`npx tsc --noEmit -p .`) | no errors in `reels/erase_data` |
| **Per-frame corruption detector** (vertical-repetition test on all 1,636 frames) | **0 tiled/corrupted frames** (the first export had 30; see below) |
| Frame metrics (`qa_frames.py`, every frame) | 55 flags, all 1–4 frame micro-holds (≤ 0.13 s); no black frames, no blank frames |
| Full contact sheet, 2 fps, 8 cols | `contact_sheet_v1.png` |
| High-res key-beat sheet | `contact_sheet_keybeats.png` — 15 beats at 540 px wide, read one by one |
| No-prompt Whisper on the exported file | 210 heard vs 211 script tokens; no words missing |
| A/V sync | one continuous audio mix (not per-chunk), 0.0 s at the start and 50.06 s on the CTA; no cumulative drift |
| Loudness / peak | `ebur128=peak=true`: −14.0 LUFS / −1.3 dBFS |
| Container | 1080×1920, 30/1, H.264 High, AAC 44.1 kHz stereo, faststart |
| Facts on screen | every number traces to `facts.md`; the author’s 12-gone/79-day result is labelled as the author’s; “38 listings found” and the report counts carry `example data` |

## Fixed during QA

1. **30 corrupted frames in the first export** — a vertical-tile compositor artifact from rendering chunks with
   several Chrome tabs (`--concurrency` 2–3). Re-rendered every chunk at **concurrency 1** and added the per-frame
   repetition detector; the final file scores 0.
2. **Chunk AAC priming** added ~0.56 s of drift by the end in an earlier build. The final audio is one continuous
   Remotion WAV muxed onto the picture, so timings match `words.json`.
3. **Grey flash** between the dark beat and the salmon beat — the dark backdrop now stays behind the growing salmon.
4. **“0 confirmed gone”** — the report shows 12 from the first frame.
5. **“0 day clock”** — the clock shows 45 while the ring sweeps.
6. **Hook handoff** — the repo card flies up and out before the listing card rises.
7. **Legal card position** — the whole beat had a stray −160 px offset that put `THE LAW` and the status pill inside
   the card bar and cut the headline; removed.
8. **Two cursors on the filing beat** — a static cursor icon next to the submit button was removed; only the moving
   cursor remains.
9. **Progress counts did not reconcile with the scan** — now gone 12 · pending 21 · leftover 4 · overdue 1 = 38, with a
   visible `example data` tag from the first frame.
10. **Empty report card** — site rows appear as the card opens; only the gone/leftover tags land on their words.
11. **Blank paper at 49.4 s** — the progress card now stays mounted while the comments card rises through the wipe.
12. **Scan chips** — long broker names got side padding and centring; the scan sweep moved behind the tiles.
13. **`Radaris`** added to `facts.md` as a registry example (it is in the repo’s `STATUS.md`).

An independent QA agent reviewed the contact sheet and six full-res frames; it found the tiled frames (above), the
legal-card offset, the double cursor, the mismatched counts and the blank filing beat. Its “RECCHECK” typo report was a
misread — the rendered string is `RECHECK` (verified at 4× crop).

## Known / unverified

- **“ClodCode”.** The owner’s cloned voice pronounces “Claude” with a short o, and Whisper writes “Claude Code” as one
  word. It is intelligible in context; the official “clawd” vowel would need a different engine or a manual read.
  On-screen text is always correctly spelled “Claude Code”.
- **Nobody has listened to this on speakers or a phone.** Loudness, true peak and word coverage are measured; a human
  listen is still owed.
- **We did not run the skill.** Everything on screen describes the repo’s documented behaviour. The 12-gone result is
  the author’s and is labelled so.
- **Stars/forks** were 202/16 on 2026-11-22 and will drift.
- **No beat return on the keyword** — the bed was reused, not cut to the ERASE slam; a riser builds to it instead.
- **“on a dashboard”** in the voice is represented by a chat results card plus a small `dashboard · optional` row, because
  the repo’s primary interface is the chat card and the dashboard is a read-only extra.
- **Frame count** probes as 1,636 with `ffprobe` while the duration is 54.6 s (30 fps × 54.6 = 1,638); the two-frame
  difference is encoder frame accounting, not missing material — the final frame is the settled end card.
