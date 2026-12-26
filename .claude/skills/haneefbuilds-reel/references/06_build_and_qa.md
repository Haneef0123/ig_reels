# 06 — Build, render, QA, export, hand-off

All commands from the workspace root unless they `cd remotion`. Always pass `--port=3417`: another app on this Mac
took port 3000 and renders then 404 on `public/` assets (`Cannot GET /public/sfx/sting.wav`).

## 1. Type-check, stills, render

```bash
cd remotion
npx tsc --noEmit -p .                                   # before every render; no output = clean
npx remotion still <Name> /tmp/f.png --frame=300 --scale=0.4 --port=3417     # one frame, fast
npx remotion render <Name> out/<name>_v<N>.mp4 --codec=h264 --crf=16 --concurrency=8 --port=3417 > /tmp/render.log 2>&1; echo exit=$?
```

A 30 s reel renders in ~100 s — run it in the background. The "package version mismatch" banner is harmless.
Remotion uses the installed Google Chrome (`remotion.config.ts`); the headless-shell download is blocked here.

## 2. Look at it (every pass)

```bash
bash $SKILL/scripts/contact_sheet.sh remotion/out/<name>_v<N>.mp4 /tmp/sheet.png 2 10      # 2 fps overview
for t in 3.25 4.95 9.9 12.3 …; do ffmpeg -v error -y -ss $t -i remotion/out/<name>_v<N>.mp4 -frames:v 1 -vf scale=432:-1 /tmp/f_$t.png; done
# hstack/xstack 4–8 stills into one board and Read it
```

Pull full-res stills at **every transition peak** and every beat's settled frame. Check the fixes table in
`04_motion.md`. Expect 2–3 passes. Note what you fixed for `qa.md`.

## 3. Export for Instagram

```bash
$PY $SKILL/scripts/export_ig.py remotion/out/<name>_v<N>.mp4 reels/<name>/reel_<name>_v<N>[_variant].mp4
bash $SKILL/scripts/contact_sheet.sh reels/<name>/reel_<name>_v<N>.mp4 reels/<name>/contact_sheet_v<N>.png 2 10
```

Acceptance: 1080×1920, `30/1`, frame count = composition frames, H.264 High, AAC 44.1 kHz stereo, **−14 ± 0.5 LUFS**,
true peak ≤ −1 dBFS.

## 4. Final-mix word check (on the exported file, Whisper with NO prompt)

Transcribe the export with `faster_whisper` small.en (decode with ffmpeg → numpy; never pass a path) and diff the
words against `script.txt`. A prompt hides problems. Expected, harmless: spoken forms of symbols ("50+" → "50
plus"), brand names heard as words ("Ootto" → "auto", "Claude" → "Clod"), and a low-confidence trailing "Bye." on
the sting (Whisper filler — check its probability; ~0.25 on the approved reel). Anything else — a swallowed keyword,
a phantom word at a splice — is a defect: fix the voice, not the transcript.

## 5. Hand-off

`reels/<name>/qa.md`: what the reel is, voice decisions, picture (transitions, fixes per pass), export numbers, the
word check, and **Not verified** (always: nobody listened to the mix; not watched on a phone; numbers that drift).
Update `reel.json` → `outputs` with the file, master, frames, LUFS, peak and the exact render command. Send the
reel to the owner with a one-line caption; keep the message short: what it is, checks, what to listen for.
