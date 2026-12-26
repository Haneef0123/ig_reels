# 03 — Research, script and voice

## 1. Research and facts

Run research as a background subagent while you scaffold. Brief it to read the primary sources (the GitHub repo:
README, LICENSE, the GitHub API for stars/forks/licence, the file tree for counts; the product's own site for
prices/plans) and to return: what it really is, exact name/spelling and pronunciation, install command, what's free
vs paid, numbers with dates, and every claim in the script marked **true / true with conditions / misleading**.

Write `research.md` (the full findings) and `facts.md` (`claim | source | date`, one row per thing on screen or in
the voice). Rules learned the hard way:
- Counts drift: the script said "54", the repo had 55 → the owner chose "50+" (true now and as it grows). Prefer
  "50+"-style numbers to exact ones that go stale.
- Paid parts get a visible tag (`paid add-on`), even when the voice says "free".
- Ad framing ("a whole team", "boss of an agency") is fine; mark it as framing in `facts.md`, never as a statistic.

## 2. Script

- If the owner gives a script, use it **verbatim** (record that in `reel.json`); flag any false claim once, with
  the fix, and let them decide.
- Otherwise: hook line → what it is → 3–5 proof/feature beats → payoff → `Comment KEYWORD and I'll send you the link.`
- About **3 words/second**; 20–30 s total (the approved reel: 94 words, 29.7 s). One sentence per line in
  `script.txt`; lines become the headline blocks, so split long sentences into phrases ≤ ~45 characters in `HB`.
- Write numbers as they should be *shown* (`50+`), and send the TTS a spoken version ("fifty plus").

## 3. Voice — VoiceStudio, the owner's profile

```bash
curl -s http://127.0.0.1:3900/profiles | python3 -c "import json,sys;[print(p['id'],p['name']) for p in json.load(sys.stdin)]"
# 4aacc994 Haneef Shaik  ← the owner's own voice (their recording; cloning it is fine)
mkdir -p reels/<name>/voice && cd reels/<name>/voice
# tts.txt = the script as it should be SPOKEN: keyword lowercase ("comment agent"), brands as pronounced ("auto")
for s in 7 21 42; do bash $SKILL/scripts/voicestudio_generate.sh --text-file tts.txt --out take_s$s.wav --profile 4aacc994 --seed $s; done
```

- If the app isn't running: `open -a VoiceStudio`, then wait for `curl -s 127.0.0.1:3900/profiles` to answer.
- A full ~90-word take takes ~3.5 min on this Mac; one line ~1 min. Run in the background.
- Make 2–3 seeds; pick by Whisper (every word heard) and length; send the owner the options if they differ audibly.
- **All-caps words get swallowed** ("AGENCY" → "gency"): lowercase in `tts.txt`, caps only in `script.txt`.
- Don't speed up or trim a take the owner approved unless asked. `scripts/tighten_voice.sh` exists (silence cap +
  atempo ≤ 1.1) for generated takes that run long.

## 4. Re-taking one line inside an approved take (no re-timing)

When only one line changes (e.g. "54" → "50+"):
1. Generate the line alone (2–3 seeds). Measure its speech length and RMS against the original line.
2. Find the **digital-silence gaps** around the original line in the take (print a 20 ms dB envelope; look for
   < −60 dB runs). The approved take had 4.99–5.07 s and 8.10–8.22 s.
3. If the new speech fits the gap-to-gap slot, place it there **without time-stretching**, gain-matched to the
   original line, zero the old line, keep the take length identical — every later word and the music hit keep their
   times. If it doesn't fit, `atempo` within 0.95–1.05 or pick another seed.
4. Use a **40 ms squared fade-in** on the new line. An 8 ms fade on a take that starts loud made Whisper hear a
   phantom "a" before the first word.
5. Words: keep the old verified `words.json` times for everything outside the line; take the new line's from
   alignment and fix by hand any token Whisper splits ("50+" heard as "50" + "plus" → one token, start = splice
   start, end = next word start).

## 5. Align and install the take

```bash
$PY $SKILL/scripts/align_words.py --audio reels/<name>/voice/take.wav --script reels/<name>/script.txt --out reels/<name>/words.json
cp reels/<name>/words.json remotion/src/reels/<name>/words.json
ffmpeg -v error -y -i reels/<name>/voice/take.wav -c:a libmp3lame -b:a 192k remotion/public/<name>/voiceover.mp3
```

Then in `script.tsx` set `VOICE = "<name>/voiceover.mp3"`, write the word-index comment block, and name the anchors.
`filled: [...]` must be empty or tiny; it warns on words sharing a start time — fix those by hand from a Whisper pass
on that region (the keyword after "Comment" is the usual one).
