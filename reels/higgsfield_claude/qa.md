# higgsfield_claude — QA (v2, 2026-11-23)

**Reel:** reel_higgsfield_claude_v2.mp4 — 9:16, 65.6 s, haneefbuilds look, Remotion. Reference reel's script verbatim
(owner's call), only change: "comment Black Friday" → "comment HIGGSFIELD". Keyword HIGGSFIELD.

## Voice
- VoiceStudio, owner profile 4aacc994, 3 seeds (7: 57.4 s, 21: 63.3 s, 42). Picked **seed 21** (fewest Whisper diffs, reference pace).
- Aligned with align_words.py; fixed by hand: "two" (20.38) and "three" (34.02) shared a start with "Number".
- 20 ms fade-in on the voice (it started on sample 0).
- In the take: "want to" is spoken as **"wanna"** (38.7 s) and **"adds"** (29.2 s) is weak. Listen to both.

## Picture
- 14 scenes built in parallel by 4 agents on shared anchors. One salmon beat (credits), one dark beat (film).
- v1 → v2 fixes, from 2 independent visual-QA passes:
  - "with Higgsfield Short Studio." ran off both edges → chip narrowed to "Short Studio".
  - The Connect headline went to 3 lines and into the header → split at "to Claude".
  - Fly-up exits printed the old card over the next headline → outgoing cards fade during the fly.
  - Film frame clipped the edges → 960 wide. Dark → paper had a static grey wash → darkW now fades with the fly-up.
  - GTA collage touched the frame edges → pulled in.
  - Black Friday card was an empty skeleton for 1.7 s → ghost-outline BLACK FRIDAY that fills in on its words.
  - Website page sat empty for 1 s → it builds as the whip lands. List rows 2–4 arrive on "top four things".
- Known and accepted: tag-row switches lead the headline by ~0.25 s (kit default). The footer draws over cards passing y≈1650 during moves (kit z-order). The four list items preview before they are spoken.

## Sound
- Bed: Kraft Twerk (reused claude_wifi family) cut by music/make_bed.py. Break 60.54–61.56, beat return within a frame of the keyword (61.60). Vol 0.55 with speech ducking.
- Audio QA (measured): no clipping, no dead air, the keyword is clearly heard (p≈0.9), sync median 0.000 s.
- v2: lowered the impact under "Black" (0.24), the film impact (0.32) and the wipe whoosh (0.38) so the music break reads.
- One duplicate hand-off whoosh removed (at "Number one").

## Export (v2)
- 1080×1920, 30/1, **1968 frames**, H.264 High, AAC 44.1 kHz stereo.
- **−14.0 LUFS**, true peak **−1.1 dBFS**.
- Whisper small.en, no prompt, on the export: every word heard. Diffs are only spoken forms (4K, 2026, GTA, MCP, "Sea dance 2.5") and "wanna".

## Facts on screen (see facts.md)
Owner chose fully verbatim after being told these are unsourced or contested:
- the "3 days before it goes paid" window (really a per-user trial that needs a card and auto-renews)
- `/shortstudio` and the `/…-hf` commands (not official)
- Seedance 2.5 "4K" (Higgsfield's model page says up to 1080p)
- "GTA inspired" (Rockstar IP; our art uses no Rockstar logos or fonts)

The trial and the Black Friday sale have no published end dates. Re-check higgsfield.ai/mcp before posting.

## Not verified
- Nobody has listened to the mix. All audio checks are measurements.
- Not watched on a phone.
- The trial and the sale may already have ended.
