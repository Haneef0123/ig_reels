# voicegen — script in, voice out

Makes a voice take and nothing else. No Remotion, no theme, no video: one script in, one usable take out, with its
word timings and a word-level check. It is the reel skill's voice step, unchanged, wrapped so it can be used alone.

```bash
bash voicegen/run.sh script.txt
```

→ `voicegen/out/script/` with `voice.wav`, `voice.mp3`, `words.json`, `check.txt`, `voice.json`.

## One run, step by step

1. **Spoken text** — `script.txt` stays exactly as written (on-screen spelling); `tts.txt` is what the engine hears:
   ALL-CAPS lowercased (the engine swallows them: "AGENCY" → "gency"), numbers/money/percent/times written as spoken,
   known acronyms spelled out ("AI" → "A I"), brand spellings fixed from `brands.json`, em dashes → commas.
   Every change is listed (`normalize.txt`) — nothing changes silently.
2. **Three takes** — VoiceStudio profile `4aacc994` (the owner's own voice), seeds 7 / 21 / 42, one take each.
   About 1 min per line of script on this Mac.
3. **Pick** — each take is transcribed by Whisper with **no prompt** (a prompt would hide exactly the defects this
   looks for), diffed against the spoken text, and ranked by words heard cleanly, then fewest uncertain words, then
   length against 2.9 words/s. All three stay in `takes/`, `check.txt` shows why the winner won.
4. **Align** — `align_words.py` gives `words.json` (`w`, `start`, `end`, `phrase` per word, on-screen spellings).
5. **Manifest** — `voice.json`: profile, seed, duration, coverage, missing words, file paths.

## Options

| Option | Default | Meaning |
|---|---|---|
| `--name slug` | script file name | job folder; a repeat run gets `_v2`, `_v3` |
| `--profile id` | `4aacc994` | VoiceStudio profile (`curl -s 127.0.0.1:3900/profiles`) |
| `--seeds 7,21,42` | `7,21,42` | candidate takes; more seeds = better odds, 1 min each |
| `--speed 1.0` | `1.0` | engine speed (the Claude Ultra reel used 1.04) |
| `--engine` | engine default | `cosyvoice` / `omnivoice` |
| `--text file` | — | speak this file instead of normalising (hand-edited `tts.txt`) |
| `--raw` | off | speak the script verbatim, no normalisation |
| `--tighten 1.1` | off | trim pauses and speed up before alignment (`tighten_voice.sh`) |
| `--no-align` | off | skip `words.json` (audio only) |
| `--dry-run` | off | write `tts.txt` and stop — read it before spending minutes |

The one flow worth using: `--dry-run`, fix `tts.txt`, then rerun with `--text <job>/tts.txt --name <same name>`.

## `brands.json`

```json
"words":    { "Ootto": "auto" }        // spelling the voice gets wrong → how it should say it
"acronyms": { "AI": "A I", "MCP": "M C P" }   // letters to spell out instead of reading as a word
```
Add a line whenever the check hears a name wrong. Keep the keyword lowercase here too (`AGENT` → `agent`); caps are
the one thing the engine reliably drops. The acronym list is a default, not a rule: the approved Claude Ultra take
spoke "AI" unchanged and was heard cleanly, so if "A I" sounds worse to you, delete that line.

## What each output is for

| File | Use |
|---|---|
| `voice.wav` | the master take — 48 kHz mono, what VoiceStudio wrote (no loudness processing) |
| `voice.mp3` | 192 kbps, for hand-off or a Remotion `public/` folder |
| `words.json` | word timing for anything that syncs to the voice |
| `check.txt` | every seed: what was heard, what went missing, what it was unsure of |
| `voice.json` | what made this take: profile, seed, speed, duration, coverage |

Loudness is deliberately untouched: a reel's master is normalised at export (−14 LUFS), so normalising here would be
done twice and drift.

## It uses the reel skill's own TTS steps

`run.sh` calls `.claude/skills/haneefbuilds-reel/scripts/voicestudio_generate.sh` (same request the skill sends),
`align_words.py` and `tighten_voice.sh` as they are. The reel skill and its workflow are untouched, so the two can
never disagree about how a take is made. If you move or rename that skill, update the `SKILL=` line in `run.sh`.

## Timing, and what to expect

~1 min per take for a short script; a 90-word script is ~3.5 min per take, so 3 seeds ≈ 10 min. The pick is
Whisper's judgment, not ears — listen to `voice.wav` before building anything on it. If two seeds are equally
heard-clean, `check.txt` shows both; take the one that sounds better and the run's duration stays valid for either.

## Troubleshooting

- **"VoiceStudio is not answering"** — `run.sh` opens the app and waits 60 s; if it still fails, open VoiceStudio once
  by hand.
- **HTTP 403 `model_licence_required`** — that engine's licence was never accepted in the app; accept it, or use the
  default engine.
- **A word is missing in every seed** — usually caps, a number, or a punctuated symbol; fix `tts.txt` (or `brands.json`)
  and rerun with `--text`.
- **Take runs long** — `--tighten 1.05` (also check `--speed 1.04` on the next run) rather than cutting later.
