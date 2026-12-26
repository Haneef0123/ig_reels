# Skill feedback — first test of `haneefbuilds-reel` (remotion_test, 2026-11-21)

Overall: the skill worked end to end on its own. `new_reel.sh` scaffolded and registered both compositions first
time, the kit covered every scene (Stage, Chrome, Headline, Wipe, KeywordCta, ReelAudio), and the content_skills
example was enough to copy the push-into-title → salmon and smear patterns. The list below is what was wrong,
missing or slow, most useful first.

## Bugs / wrong
1. **`align_words.py` mis-timed the keyword and didn't flag it.** It put "Comment" at 10.20–10.34 s and "VIDEO" at
   10.34–10.70; the take's silence gaps (−52 dB at 10.02, −59 dB at 10.86) and Whisper on each slice showed
   "Comment" 10.06–10.44 and "VIDEO" 10.48–10.84. `filled: none` and no shared start times, so the only warning in
   the docs (§5 "words sharing a start time") never fired. The slam would have landed ~0.14 s early. Suggest: a
   sanity check in the script (word < 0.2 s for 2+ syllables, or a word straddling a < −45 dB gap) and a
   documented "slice + re-Whisper the keyword" step.
2. **"70K+" split.** Whisper hears "70K" + "plus"; the aligner gave `70K+` end = 4.74 (end of "70K") and dropped
   "plus" (4.74–4.96). §4.5 mentions this for re-takes only; the aligner itself should merge `N+` tokens.
3. **No-prompt Whisper word check has no script.** 06 §4 describes it ("decode with ffmpeg → numpy; never pass a
   path") but nothing in `scripts/` does it, and the obvious `model.transcribe(path)` crashes in the shared venv
   (`av.open() … metadata_errors`). I wrote a 10-line `wcheck.py` (kept at `reels/remotion_test/voice/wcheck.py`). Ship it as
   `scripts/word_check.py <file> --script script.txt` that prints words + probabilities and diffs against the script.

4a. **Headline size formula ignores mark padding.** `blockSize = clamp(3240/len, 64, 98)` promises two lines, but
   "and it has 70K+ stars on GitHub." (32 chars → 98 px) wrapped to **three** lines because the chip adds padding
   and column gaps. Fixed per reel by splitting `HB`; the kit could measure or use a lower constant (~2900).
4b. **`KeywordCta` / starter key the end transition to "Comment", not the keyword.** With this take "Comment" →
   "VIDEO" is 0.42 s, so the comments card sat under an empty top half for ~0.7 s before the slam. Keying the wipe,
   fly-up and card rise to `A.slam − 0.5` fixed it. The starter should anchor them to the keyword.

## Missing / unclear
4. **Style-frame board command is hard-coded to 8 frames** (`xstack=inputs=8` with an 8-slot layout). With 5 frames
   it has to be rewritten by hand (I used `hstack=inputs=5`). Make it a loop over however many `frame_*.png` exist.
5. **No guidance for non-OSI / source-available licences.** The example and the theme spec only show green
   `MIT · free`. Remotion's licence is custom (GitHub API says "Other"): free for individuals / ≤ 3 employees /
   non-profits, paid Company License above that. I used a grey `Remotion License` tag, avoided "open source"
   entirely, and showed the tiers on a card with a salmon `paid` tag. A line in 01_theme §6 / 03 §1 would help
   ("never say open source unless the licence is OSI; show paid tiers").
6. **VoiceStudio tail.** The take came back exactly 12.000 s with speech still at −27…−34 dB in the last 150 ms
   (falls to −50 at 11.95). Looks like the app trims/caps at the length it estimated. Whisper still heard "link"
   (p = 1.00) so I kept it, but the skill should say: check the last 200 ms of a take isn't clipped mid-word.
7. **Order of steps costs time.** Voice is step 4 (after the style-frame gate) but it is independent of the frames
   and slow. Starting the take in the background right after the script is written (as I did) saved the wait.
   Say so in the pipeline table.
8. **`remotion still` re-bundles every call** (~15–25 s each), so the "8 stills" loop in 06 §2 is slow. Faster:
   one `npx remotion render … --sequence --frames=a-b` or a single render + ffmpeg extract.
9. **Starter `script.tsx` `salmonW`/`darkW`** are `0 * t` with no `ramp` import; the first real edit needs the import
   added. Trivial, but the starter could import `ramp` and show the content_skills formula commented out.
10. **03 §3 `voicestudio_generate.sh` uses `curl -F "text=…"`** — a script line starting with `@` or `<` would be
    read as a file. `--form-string` for text fields is safer.
11. **Research step**: 03 §1 says "run research as a background subagent". For one repo, three `gh api` calls
    (repo, releases/latest, raw LICENSE.md/README) took < 1 min — worth listing those commands directly.

## Worked fine (no change needed)
- `new_reel.sh` (scaffold, Root.tsx registration, placeholder words that render immediately).
- `--port=3417` note in CLAUDE.md and 06 — no 404s.
- Kit `KeywordCta` + `Wipe` + `endFooter` — end card needed zero custom code.
