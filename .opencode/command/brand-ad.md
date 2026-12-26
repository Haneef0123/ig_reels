---
description: Make a reference-matched brand ad / spec ad (McDonald's-style) — deconstruct, research, voice, motion, sound, export
---

Make one finished, **reference-matched** brand ad / spec ad reel — the `brand-spec-ad-reel` style (real brand marks,
music, tagline end card, no comment-keyword CTA). This is *not* the haneefbuilds house look; for that use `/reel`.

Arguments: `$ARGUMENTS` — path or link to the reference video, the brand name, optionally a market and format.

## Where this runs

- **Skill**: `~/Documents/video_production_2/.claude/skills/brand-spec-ad-reel/` (call it `$BAS`). It is in a
  separate workspace, so it may not appear in the skill tool's catalog — read `$BAS/SKILL.md` and the department
  files under `$BAS/references/` **directly by absolute path**, in this order of need, not all at once.
- **Work happens in** `~/Documents/video_production_2/`: `reels/<name>/`, `remotion_reels/` (its own Remotion
  project), `style_frames/`. Use absolute paths from here.
- **Shared tools still live in** `~/Documents/Video_production/`: `.venv/bin/python` (`$PY`), `tools/earshot/`, the
  Mixkit library `work/mixkit/dl/`, the house `voiceover` CLI, `reel_playbook/tools/new_reel.sh`.
  A command written as `reels/…` or `remotion_reels/…` in the skill means relative to `~/Documents/Video_production/`.
- Read `$BAS/examples/mcdonalds_india.md` once — the approved case study with real numbers.

## How to run this

1. **Ask questions before starting.** Nothing runs until one question call has answered: the reference video path (if
   `$ARGUMENTS` has none), the **brand**, the **market** (menus/prices/taglines differ by country), the **format**
   (9:16 default vs 16:9 like the reference), and the **art source** (drawn vector art — free and what we used — vs
   AI photos vs brand photos). Remotion is the renderer we used last time. Never re-ask what is already in
   `reels/<name>/reel.json`.
2. **Delegate to subagents, heavily and in parallel** (`$BAS/references/12_agents_and_delegation.md`). You keep the
   taste work — reference study, script, art direction, scenes, motion — and send out the slow independent jobs with
   the ready briefs in `$BAS/assets/briefs/`: brand research, the SFX palette, the music analysis + bed cut. One owner
   per file; never let two agents edit the same file.
3. **Respect the approval gate.** Build still style frames of the key shots and show the board **before** scene code.

## Pipeline

| # | Step | Read |
|---|---|---|
| 0 | Scaffold `reels/<name>/` + the Remotion reel; record decisions in `reel.json` | `SKILL.md` §Setup |
| 1 | Deconstruct the reference: shot list, pacing (words/s, shot length), every transition | `references/01_reference_analysis.md` |
| 2 | Research the brand — facts with a source and a date, region stated for prices | `references/02_research_and_facts.md` |
| 3 | Script to the reference's **beats**, not its words; voice-first, ~3 words/s, 20–25 s | `references/03_script_and_copy.md` |
| 4 | Voice: generate or clone (only voices the owner has rights to), tighten, align words | `references/04_voice.md` |
| 5 | Art direction: palette, type, vector food/product art | `references/05_art_direction.md` |
| 6 | Motion: `at("word")` timing, a new shot every 1–1.5 s, no hard cuts, 16-sample motion blur | `references/06_motion_and_transitions.md` |
| 7 | Build and render in Remotion | `references/07_remotion_build.md` |
| 8 | Sound design: cue sheet keyed to the same words | `references/08_sound_design.md` |
| 9 | Music: generated bed, Mixkit match, or the owner's own song split with demucs | `references/09_music.md` |
| 10 | QA, export −14 LUFS, deliver versions | `references/10_qa_export_delivery.md` |
| — | Broken tools, installs, env failures | `references/11_tooling_and_troubleshooting.md` |

Steps 1 and 2 run in parallel. Steps 5–9 iterate: draft render → contact sheet → fix → re-render (2–3 passes, ~70 s
each for a 24 s reel).

## Non-negotiables

- Every price, count and claim on screen comes from `facts.md` with a source and a date; the region/city is stated.
  Ad copy ("made for India") is framing, never shown as a statistic.
- End card credit: `@haneefbuilds.ai · spec ad · not affiliated with <brand>`.
- Real brand marks are allowed here (unlike the house look); draw them accurately or use supplied assets.
- No copyrighted music or voices pulled from the web. Owner-supplied files are their call; otherwise generate, use
  the licensed Mixkit library, or ship a no-music cut for Instagram's library. Original melodies only — never the
  brand's jingle.
- Verify before claiming done: frame count, −14 ± 0.5 LUFS, true peak ≤ −1 dBFS, a Whisper word check on the export
  with no prompt, and a contact sheet you actually looked at. Say plainly what nobody listened to.

## Deliver

`reels/<name>/reel_<id>_v<N>[_variant].mp4` (1080×1920, 30 fps, H.264 High, AAC 192k 44.1 kHz), `contact_sheet_v<N>.png`,
`research.md`, `facts.md`, `script.txt`, `caption.txt`, one composition per variant so any version re-renders with a
single command, and a short hand-off: what each version is, checks run, what is unverified.
