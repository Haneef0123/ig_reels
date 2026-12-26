---
description: Build a haneefbuilds reel from a reference video — analyse, verify facts, style-frame approval, voice, scenes, QA, export
---

Build one finished 9:16 haneefbuilds reel from a reference video, in this workspace's format, and **stop at the
style-frame gate** before writing scene code.

Arguments: `$ARGUMENTS` — path or link to the reference video, optionally a reel name and/or topic.

Load the `haneefbuilds-reel` skill and follow its references. Skill folder (`$SKILL`):
`.claude/skills/haneefbuilds-reel`. Shared python: `$PY = ~/Documents/Video_production/.venv/bin/python`.

## How to run this

1. **Ask questions before starting.** Nothing runs until the questions in step 0 are answered — the reference video
   path, the topic, the script route and the music. One question call, then work from the answers.
2. **Delegate to subagents, heavily and in parallel.** You are the orchestrator, not the typist: reference reading,
   fact-checking, research, each scene, contact-sheet review and the QA sweep all go to subagents running at the same
   time. Give each one a complete brief (files to read, facts to use, word indices, what to return), never a bare
   one-liner, and keep each agent to files nobody else touches. Do the small serial work (script.tsx, Reel.tsx,
   Root.tsx, assembly) yourself.
3. **Respect the approval gate.** No scene code until the owner has seen the style-frame board.

## 0 — Ask first, in one question call, then work

Ask only what you cannot infer from `$ARGUMENTS`, the reference, or `reels/<name>/reel.json` → `decisions`:

- the **reference video path**, if `$ARGUMENTS` has none (never guess; ask);
- the **topic / link** if the reference doesn't make it obvious;
- **script**: the owner's verbatim, or one you write from research;
- **music**: owner-supplied song file / no music (Instagram library) / reuse an existing bed.

Defaults that need no asking: 9:16 1080×1920, this look, the owner's VoiceStudio voice (`4aacc994`), a keyword CTA.
Record the answers in `reel.json` → `decisions` and never re-ask them.

## 1 — Analyse the reference (background subagent) while you scaffold

```bash
bash $SKILL/scripts/reference_breakdown.sh "<video>" reels/_reference_analysis/<name>
```

Read `probe.txt`, `transcript.txt`, `sheet_4fps.png` and **every** `seg_*.png` (12 fps — that is where whips, morphs
and motion blur live). Write `reels/<name>/reference.md`: a beat sheet with time in/out, what is on screen, the move
that carried us into it, the type treatment, the spoken line; plus hook mechanics (first 2 s), pace (words/s), and a
**keep / change for our format** list. Analyse, never copy: the reference's claims are unverified input data.

## 2 — Verify the facts (subagent, in parallel with 1)

Read the primary sources (repo README + LICENSE + GitHub API, the product's own site, the store listing). Correct the
reference's wrong names — references routinely show a product name that doesn't exist. Write `research.md` and
`facts.md` (`claim | source | date`, one row per thing on screen or in the voice), each claim marked **true / true
with conditions / misleading**, illustrative numbers tagged `example data`, paid parts tagged `paid add-on`.
Nothing goes on screen or in the voice that isn't in `facts.md`.

## 3 — Script

Owner's script verbatim if given (flag a false claim once, let them decide). Otherwise: hook → what it is → 3–5
proof/feature beats → payoff → `Comment KEYWORD and I'll send you the link.` ~3 words/s, 20–30 s, one sentence per
line, phrases ≤ ~45 characters (they become headline blocks). `script.txt` = as shown; `voice/tts.txt` = as spoken
(keyword lowercase, brands spelled as pronounced).

## 4 — Style frames → **GATE**

`references/02_style_frames.md`: 6–8 real 1080×1920 frames, one per beat, plus one mid-transition frame with motion
blur → `reels/<name>/style_frames/board.png`. Read the board yourself and fix headline wraps, collisions, empty
halves, text off the edge. Then **show the board in chat** with one line per frame and ask for the go-ahead.
No scene code before the owner approves. Record the approval in `reel.json`.

## 5 — Voice (while the owner looks at the board)

2–3 seeds in the background through VoiceStudio, pick by Whisper + length, align with `align_words.py`, install
`words.json` into `remotion/src/reels/<name>/` and `voiceover.mp3` into `remotion/public/<name>/`. Keyword and brand
spellings come from `tts.txt`. Never touch a take the owner approved without asking.

## 6 — Build the scenes (subagents, one owner per file)

- You (orchestrator) own `script.tsx`, `Reel.tsx`, `Root.tsx`. Never let two agents edit the same file.
- Split `scenes/*.tsx` across parallel subagents, each handed: its beat's word indices, its anchors from `script.tsx`,
  the theme tokens, the transition recipe from `references/04_motion.md`, and the settled style frame to match.
- Give every subagent the non-negotiables: pure functions of `t`, `ws(i)` timing only, no hard cuts, no crossfades,
  one hero card, paint order, camera never settles, ≤ 120 px/frame peak motion.
- Assemble, then `cd remotion && npx tsc --noEmit -p .` and fix before rendering.

## 7 — Sound

`cues()` keyed to the same anchors (whoosh on every move, pop on every landing, riser **to** the keyword slam, impact
low under the spoken word, sting after the last word). Music bed per `reel.json` → `decisions`.

## 8 — QA, export, hand-off

Render (`--port=3417`, background), pull a contact sheet at 2 fps **and** full-res stills at every transition peak and
every settled beat; read them and fix against the tables in `04_motion.md` / `06_build_and_qa.md`. Expect 2–3 passes.
Export −14 LUFS via `export_ig.py`, run the final-mix Whisper word check with no prompt, and write `qa.md`
(what it is, voice, picture, export numbers, word check, **Not verified**).

Deliver: `reels/<name>/reel_<name>_v<N>.mp4`, `contact_sheet_v<N>.png`, `caption.txt`, `facts.md`, `research.md`,
`qa.md`, `reel.json`. Hand off in a few lines: what it is, checks run, what nobody listened to.
