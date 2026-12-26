---
name: voicegen
description: Make a voice take from a script with the local VoiceStudio app and the owner's own voice (profile 4aacc994) — audio only, no video. Use when the user wants a voiceover, VO, narration, TTS, or "read this script" / "voice this" / "make the voice for this" / "regenerate the voice", or a new voice take with word timings and a word-level check, including outside a reel.
---

# voicegen

Script in, voice out. One command; the reel skill's TTS steps, unchanged, without any video.

```bash
bash voicegen/run.sh script.txt          # one sentence per line, ~3 words/second, 20–30 s is a reel
bash voicegen/run.sh script.txt --dry-run   # first: see tts.txt before spending ~10 min
```

Output: `voicegen/out/<slug>/` → `voice.wav`, `voice.mp3`, `words.json`, `check.txt`, `voice.json`.
Full option list, the text rules and troubleshooting: `voicegen/README.md`.

## How to run it

1. **Job name** — default is the script's file name; pass `--name <slug>` to keep it stable across re-takes.
2. **Read `tts.txt` before generating** (`--dry-run`). It is the script with caps lowered, numbers written as spoken,
   acronyms spelled out, brand spellings from `voicegen/brands.json`. It is the thing the engine hears — a swallowed
   word is almost always fixed here, not by another seed.
3. **Let it run** — 3 seeds (7/21/42) at profile `4aacc994`, ~1 min per line per seed, in the background if long.
   VoiceStudio must be running; `run.sh` opens it if it isn't.
4. **Report the pick** — say which seed won and why (coverage, missing words, length) from `check.txt`. Say plainly
   that the pick is Whisper's check, not ears, and that the owner should listen.
5. **Hand off** — `voice.wav` + `words.json`; for a reel, the reel skill's step 4 copies these into
   `remotion/src/reels/<name>/words.json` and `remotion/public/<name>/voiceover.mp3` (mp3 at 192 k, as the skill does).

## Rules that are not optional

- **The owner's voice only.** Profile `4aacc994`; never clone anyone else, never pick a demo profile.
- Keywords go in lowercase in `tts.txt` (the engine swallows caps); the on-screen `script.txt` keeps them caps.
- Never speed up, trim or re-take a take the owner approved unless they ask.
- `--dry-run` before a long script: 3 seeds of a 90-word script is ~10 minutes.
- Don't claim the audio is verified beyond what was checked: `check.txt` is a no-prompt Whisper check, not a listen.
