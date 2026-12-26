---
name: haneefbuilds-reel
description: Make a 9:16 Instagram reel in the haneefbuilds look (warm paper grid, one salmon accent, white UI cards, mono labels, two-tone headline with salmon chips) animated the Remotion way (camera that never settles, 16-sample motion blur, every scene flowing into the next, word-timed to the owner's own voice, music + SFX, "Comment KEYWORD" ending). Use whenever the user wants a new reel, short, Instagram video or explainer about an AI tool, GitHub repo, Claude skill/plugin, app or product in this workspace — "make a reel about X", "new reel", "do the next one", "make a video for this repo" — or wants to change, re-voice, re-time or re-export one of the reels here, even if they don't say "haneefbuilds" or "Remotion".
---

# haneefbuilds reel

One finished reel = `reels/<name>/reel_<name>_v<N>.mp4` (1080×1920, 30 fps, H.264 High, AAC 44.1 kHz, −14 LUFS), built
from code in `remotion/src/reels/<name>/` on top of the shared theme kit `remotion/src/theme/`. The approved worked
example is the Content Skills reel: `remotion/src/reels/content_skills/` and `examples/content_skills.md`. Read the
example once before your first reel — it shows every decision with real numbers.

## The look and the motion (non-negotiable together)

- **Look** — the haneefbuilds house theme: paper `#E9E7E3` with a 64 px grid, salmon `#F4A884` as the *only* accent,
  ink `#1A1A1E`, white cards with a soft shadow, Plus Jakarta Sans + Geist Mono, `HANEEFBUILDS.AI` header, mono scene
  tag + status pill, `● recreated demo` footer. Green only for ✓ / done. Details: `references/01_theme.md`.
- **Motion** — big and moving, not calm: headline 64–98 px (2 lines max), one hero card per beat pushed to fill the
  frame, a camera that never stops, a new beat every 1–2 s, one full-salmon beat and one dark beat for pop, and **no
  hard cuts or plain crossfades** — each scene exits with a move that becomes the next. Details: `references/04_motion.md`.

## Workspace

```
haneef_build_ig_video_production/
  reels/<name>/                 script.txt, facts.md, research.md, caption.txt, reel.json, voice/, words.json, outputs
  remotion/                     standalone Remotion 4 project (own node_modules); render from here
    src/theme/                  lib.ts (tokens, easing), timing.ts, ui.tsx (cards, pills, icons), kit.tsx (Headline,
                                Chrome, Stage+camera, DarkBg, Wipe, KeywordCta, ReelAudio)
    src/reels/<name>/           script.tsx (anchors, marks, chrome, cues), Reel.tsx (scenes), words.json
    public/                     fonts/, sfx/ (earshot pack), <name>/voiceover.mp3, <name>/music/bed.wav
  .claude/skills/haneefbuilds-reel/   this skill: references/, scripts/, assets/
```

Shared tools outside the workspace: Python venv `~/Documents/Video_production/.venv` (faster-whisper, librosa,
demucs) — call it `PY`; VoiceStudio app (API `127.0.0.1:3900`, owner's profile `4aacc994` "Haneef Shaik"); Google
Chrome (Remotion's browser and the style-frame renderer). `SKILL` = this skill's folder.

## Pipeline — do the steps in order

| # | Step | Read | Output |
|---|---|---|---|
| 0 | Scaffold + setup questions | this file §Setup | `reels/<name>/`, `src/reels/<name>/` |
| 1 | Research the tool, write facts | `references/03_script_and_voice.md` §1 | `research.md`, `facts.md` |
| 2 | Script (or the owner's script verbatim) | `03_script_and_voice.md` §2 | `script.txt` |
| 3 | **Style frames → owner approval** | `references/02_style_frames.md` | `style_frames/board.png` |
| 4 | Voice: VoiceStudio take, align words | `03_script_and_voice.md` §3–5 | `voiceover.mp3`, `words.json` |
| 5 | Build scenes on the kit | `01_theme.md`, `04_motion.md` | `Reel.tsx`, `script.tsx` |
| 6 | Sound + music | `references/05_sound_and_music.md` | `cues()`, `music/bed.wav` |
| 7 | Render → contact sheet → fix → re-render | `references/06_build_and_qa.md` | `remotion/out/*.mp4` |
| 8 | Export −14 LUFS, final-mix word check, hand-off | `06_build_and_qa.md` | `reels/<name>/reel_*.mp4`, `qa.md` |

Step 3 is a gate: show the board, wait for the owner's pick or changes, then build. Expect 2–3 render passes in
step 7 (~100 s each for a 30 s reel).

## Setup (step 0)

1. `bash $SKILL/scripts/new_reel.sh <name> <KEYWORD> [script.txt]` — creates the reel folder, the starter scene,
   placeholder word timing (renders immediately) and registers `<Name>` / `<Name>NoMusic` in `Root.tsx`.
2. Ask only what you can't infer, in **one** question call: the topic/link if not given; the script (owner's verbatim
   or you write it); music (owner-supplied song / no music for Instagram's library / reuse an existing bed).
   Defaults that don't need asking: 9:16, this look, the owner's VoiceStudio voice, keyword CTA.
3. Record answers in `reels/<name>/reel.json` → `decisions`, and never re-ask them for this reel.

## Non-negotiables

- **Facts on screen come from `facts.md`** with a source and a date (stars, counts, prices change — re-check before
  posting). Ad framing ("a whole team") is fine but never shown as a statistic. Mark illustrative numbers
  `example data`. Paid add-ons get a visible "paid add-on" tag.
- Footer says `● recreated demo`; the end beat adds "not affiliated with <project>" when it's someone else's product.
- Don't fetch copyrighted music or clone anyone's voice but the owner's. Owner-supplied songs are fine (their call).
- Keywords go to the TTS in lowercase (all caps gets swallowed); brand names spelled as pronounced ("Ootto" → "auto").
- Every picture and sound event keys off a word index (`ws(i)`) — never a hard-coded second.
- **Verify before claiming done**: frame count, −14 LUFS, true peak, Whisper (no prompt) on the exported file,
  a contact sheet you actually looked at. Say plainly what nobody listened to.

## Deliverables

`reels/<name>/`: `reel_<name>_v<N>[_variant].mp4`, `contact_sheet_v<N>.png`, `caption.txt`, `facts.md`,
`research.md`, `qa.md`, `reel.json` (decisions + render command). Plus a short hand-off: what changed, checks run,
what is unverified.

## Bundled resources

- `scripts/` — `new_reel.sh` (scaffold), `voicestudio_generate.sh`, `align_words.py`, `tighten_voice.sh`,
  `analyze_song.py` + `cut_song_bed.py` (owner song → bed with a beat return on the keyword), `contact_sheet.sh`,
  `export_ig.py` (two-pass loudnorm), `reference_breakdown.sh` (when the owner gives a reference video).
- `assets/starter/` — what `new_reel.sh` copies: a one-scene `Reel.tsx` + `script.tsx` wired to the kit.
- `assets/style_frames/example_frames.html` — the approved Content Skills style frames as an HTML template.
- `examples/content_skills.md` + `content_skills_style_frames.png` — the worked example.
