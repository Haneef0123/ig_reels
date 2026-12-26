# ig_reels

Code behind the @haneefbuilds.ai Instagram reels: 1080×1920, 30 fps, built with Remotion, timed word by word to a
cloned voice (the owner's own).

## What is where

| Path | What |
|---|---|
| `.claude/skills/haneefbuilds-reel/` | The full reel process: `SKILL.md`, `references/01`–`06`, `scripts/` |
| `.claude/skills/voicegen/`, `voicegen/` | Voice only: script in, take out (`voicegen/README.md`) |
| `remotion/` | Remotion project: shared theme in `src/theme/`, one folder per reel in `src/reels/` |
| `reels/<name>/` | Script, facts, caption, word timings and QA notes per reel |

**Not in the repo:** videos, voice takes, music, images and reference material. Old reels therefore do not render from
a clone. New ones do.

## Set up a new machine

Written for macOS (the scripts use `open -a`, and Chrome is looked up in `/Applications`).

1. Tools: [Node](https://nodejs.org) (`^20.19`, `^22.13` or `>=24`), [Bun](https://bun.sh), Python 3.12,
   [Google Chrome](https://www.google.com/chrome/) and ffmpeg.

   ```bash
   brew install node oven-sh/bun/bun python@3.12 ffmpeg
   ```

2. Clone and install the Remotion project.

   ```bash
   git clone https://github.com/Haneef0123/ig_reels.git && cd ig_reels
   ```

   ```bash
   (cd remotion && bun install)
   ```

3. Python environment (word timing, song analysis, export). Scripts call it `PY`.

   ```bash
   python3.12 -m venv .venv && .venv/bin/pip install -r requirements.txt
   ```

   ```bash
   export PY="$PWD/.venv/bin/python"
   ```

   The docs mention `~/Documents/Video_production/.venv`; that is the author's copy. Use your own `$PY` instead.

4. Voice: install [VoiceStudio](https://github.com/debpalash/VoiceStudio), open it, accept the engine licence, and save a
   profile from a recording of **your own** voice. It serves `127.0.0.1:3900`. The profile id `4aacc994` in the docs is
   the author's; list yours and pass it with `--profile`.

   ```bash
   curl -s http://127.0.0.1:3900/profiles
   ```

5. Optional: [Claude Code](https://claude.com/claude-code). Open it in the repo and ask for "a reel about X"; it
   follows the skill. Everything below also works by hand.

## Make a reel

Set once per terminal:

```bash
SKILL=.claude/skills/haneefbuilds-reel
```

| Step | Do | Details |
|---|---|---|
| 1. Scaffold | `bash $SKILL/scripts/new_reel.sh my_reel KEYWORD` | creates `reels/my_reel/` and the scene code |
| 2. Research | fill `reels/my_reel/facts.md`, one source and date per claim | `references/03_script_and_voice.md` |
| 3. Script | edit `reels/my_reel/script.txt`, one sentence per line, 20–30 s | same file |
| 4. Style frames | mock the key beats and approve them **before** building | `references/02_style_frames.md` |
| 5. Voice | `bash voicegen/run.sh reels/my_reel/script.txt --name my_reel --profile <id>` | `voicegen/README.md` |
| 6. Install the voice | copy `words.json` and `voice.mp3` (below) | |
| 7. Build scenes | edit `remotion/src/reels/my_reel/` | `references/01_theme.md`, `04_motion.md` |
| 8. Sound and music | `cues()` in `script.tsx`; effects are in `remotion/public/sfx/` | `references/05_sound_and_music.md` |
| 9. Render and check | below | `references/06_build_and_qa.md` |
| 10. Export for Instagram | below (−14 LUFS) | same file |

Step 6:

```bash
cp voicegen/out/my_reel/words.json remotion/src/reels/my_reel/words.json
cp voicegen/out/my_reel/voice.mp3 remotion/public/my_reel/voiceover.mp3
```

Then set `VOICE = "my_reel/voiceover.mp3"` in `remotion/src/reels/my_reel/script.tsx`.

Step 9 (`MyReel` is the composition name the scaffold prints):

```bash
(cd remotion && npx remotion render MyReel out/my_reel_v1.mp4 --codec=h264 --crf=16 --port=3417)
```

`npx tsc --noEmit -p .` type-checks. It currently reports unused variables in a few older reels; those do not stop a render.

Step 10:

```bash
$PY $SKILL/scripts/export_ig.py remotion/out/my_reel_v1.mp4 reels/my_reel/reel_my_reel_v1.mp4
```

## Sound effects

`remotion/public/sfx/*.wav` were rendered from the code-made sound bank in
[earshot](https://github.com/Leonxlnx/earshot) (MIT, © 2026 Leon Lin; see `remotion/public/sfx/LICENSE`).
Music is not included: bring a track you have the rights to, or render the `…NoMusic` composition.
