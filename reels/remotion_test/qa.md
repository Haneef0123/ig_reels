# QA — remotion_test v1 (2026-11-21)

**What:** 13.5 s test reel about Remotion (remotion-dev/remotion), keyword VIDEO. 4 beats: repo card hook (code
types, stars tick 70.0K→74.6K) → push into the title → full-salmon "Remotion" + "70K+ stars on GitHub" → whip-pan →
LICENSE.md card (Free vs paid Company licence) → fly-up under the salmon wipe → kit `KeywordCta`. No dark beat
(short test reel). No music (RemotionTestNoMusic); SFX kept.

**Voice:** VoiceStudio profile 4aacc994, one take (seed 7), 12.0 s, untrimmed. Aligned with `align_words.py`; hand
fixes: `70K+` end → start of "stars" (Whisper split "70K"+"plus"); "Comment" 10.06–10.44 and "VIDEO" 10.48–10.84
(aligner had 10.20/10.34 — confirmed by the take's silence gaps and Whisper on each slice).

**Picture, per pass**
1. Pass 1: "and it has 70K+ stars on GitHub." wrapped to 3 lines on the salmon beat → split HB at "70K+".
   Licence card arrived blank for ~0.3 s → Free row shows dimmed before its word (like the Company row).
   End card's top half empty ~0.7 s before the slam (Comment→VIDEO gap is long in this take) → wipe, fly-up and
   card rise keyed to the keyword (`A.slam`) instead of "Comment"; empty moment now ~0.3 s.
2. Pass 2: checked full-res stills at 4.5 / 5.6 / 6.15 / 6.5 / 9.9 / 10.1 / 10.3 / 10.6 s and the contact sheet —
   no further fixes.

**Export:** `reel_remotion_test_v1.mp4` — 1080×1920, 30/1, 405 frames (= composition), H.264 High, AAC LC 44.1 kHz
stereo, −14.0 LUFS, true peak −1.5 dBFS.

**Word check (exported file, Whisper small.en, no prompt):** all 39 words heard in order. Expected differences only:
"70K+" → "70k plus", "licence" → "license". No phantom words, no trailing filler.

**Not verified**
- Nobody has listened to the mix (voice + SFX levels, the impact under "VIDEO").
- Not watched on a phone.
- Stars (74,619 → "70K+"/74.6K), forks (6,334) and v4.0.545 dated 2026-11-21 — re-check before posting.
- Licence terms per LICENSE.md 2026-11-21; it says terms change slightly in Remotion 5.0.
- Take ends exactly at 12.000 s with "link" still decaying — may be a slightly clipped tail (Whisper hears it, p=1.00).
