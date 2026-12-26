# QA — cv_ats (CV / ATS reel)

**What it is:** 9:16 reel, 53.6 s, haneefbuilds look, Remotion. Owner's script word for word, except the close:
"Comment CV and I'll send it to you" (it was "It's in my bio"). Keyword **CV**, link label "ATS checker".

## Voice
- VoiceStudio, owner's profile 4aacc994, seeds 7 / 21 / 42 via `voicegen/run.sh`. I picked **seed 7**: every word
  heard, 51.9 s, two low-confidence words. Seed 21 adds a "Well" at the start; seed 42 is faster, at 47.5 s.
- tts.txt spells out "C V", "A T S" and "A I". The take is not tightened or time-stretched.
- I set four word starts by hand from the waveform: Results-driven 8.04, Detail-oriented 11.20, Comment 49.92,
  CV 50.24.

## Picture: scene chain
your CV (pushes in slowly; "✓ looks fine" on "bad") → pull back to a pile of 6 CVs with the same first line → push
into that line → **salmon**: line 1 is typed, then three cliché cards slam in (one per cliché) → the salmon frame
collapses into lines 1–3 of a CV, the rest greys out, "recruiter stops here" → whip to the AI chat, cursor clicks on
"wrong" → **dark**: "✓ working", "write me a CV" is typed, the job ad slides in tagged "unused" → salmon wipe → 6 CVs
blend into "average", AVERAGE stamp, recruiter shortlist marks it "skipped" → fly-up to the ATS check (job ad ✓,
CV ✓, score counts to 62/100, "first scan") → whip to the gaps (5 keyword chips, 2 unreadable items) → fly-up to the
fix (bullet before/after, 5 fix tiles, 62 → 87, "5/5 fixed ✓") → whip to "10 min", CV + job ad snap together,
"ATS score 87", "built by @haneefbuilds.ai" → salmon wipe → Comment CV.

## Review passes
1. v1: the "looks fine" tag covered the CV's first line → moved lower. The close flew up into the end card →
   removed; it now hides under the wipe. "built it" popped only 0.2 s before the wipe → now pops on "I". About 0.3 s
   of blank paper during the wipe into the Average scene → the CVs now fly in during the wipe. The hook was static
   for 3.5 s → added a slow push and drift. The pile scroll put line 1 under the tag row → scroll reduced 260 → 160.
2. v2 word check: "Fix", "5" and "and" were less clear in the mix than in the dry voice → the whoosh before "Fix"
   was moved earlier and turned down, the five-tile pops and counter ticks now start after the spoken "five", and
   the whoosh under "and the parts" was turned down.

## Facts on screen
62 → 87 is the owner's real, observed score (no example tag). Keyword chips, the "can't read" items (status pills "5 missing" / "2 unreadable") and the before/after
bullet are tagged `example data`. The CVs, chat and recruiter shortlist are recreated mock-ups.

## Music
Kraft Twerk bed (Mixkit, same bed family as claude_wifi / higgsfield_claude) at 0.30, ducked under speech. It drops
out under "I built one" (49.14 s) and comes back on "CV" (50.24 s).

## Export
reel_cv_ats_v3.mp4: 1605 frames (53.6 s), 1080×1920, 30 fps, H.264 High, AAC 44.1 kHz stereo, −14.0 LUFS, true peak −1.4 dBFS. Word check (Whisper small.en, no prompt): all 173 words heard in order; the only differences are numbers as digits (3, 100, 5, 50, 10) and hyphen splits. Low confidence: Nobody 0.40, 100 0.40, 5 0.48 (the dry take already had Nobody and 100 low).

## Not verified
- Nobody has listened to the mix: the voice take, music level and SFX are checked by Whisper and loudness meters only.
- Not watched on a phone.
- The score is from one run of the owner's checker; the reel says "first scan" and "real run" but gives no date.
- The checker must be live, and the Comment-CV auto-DM set up, before posting.
