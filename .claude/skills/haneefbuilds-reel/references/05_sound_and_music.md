# 05 — Sound and music

## 1. SFX palette (`remotion/public/sfx/`, earshot pack, onset at t=0, peak −3 dBFS)

| Cue | Length | Use | Typical vol |
|---|---|---|---|
| whoosh_fast | 0.31 s | whips, push-ins, wipes, collapses (peak at 0.05 s → place 0.3–0.46 s before the landing) | .44–.50 |
| whoosh_soft | 0.56 s | rises, pans, slides | .30–.40 |
| swipe | 0.18 s | lines drawing, quick slides, morphs | .28–.38 |
| pop / pop_small | 0.19 / 0.15 s | elements landing, pills, rows | .2–.38 |
| click | 0.08 s | cursor press, enter, DM sent | .34–.56 |
| type_tick | 0.20 s | typing (one tick every 1–2 letters), counters | .14–.2 |
| ding | 0.80 s | success: installed, posted, link sent | .28–.36 |
| riser | 1.29 s | builds **to** the keyword slam: `t = slam − 1.3`, never on it | .2 |
| impact | 0.90 s | stamps, slams. Under the spoken keyword keep it **low (.28)** so the word stays clear | .28–.5 |
| sting | 1.47 s | after the last word (`we(last) + 0.06`) | .4 |

## 2. Cue sheet

`cues()` in `script.tsx`: one entry per picture event, from the same anchors as the picture — sound can never drift.
Every transition gets its whoosh; every pop its pop; no cue without a visible cause. Nobody has listened to most
mixes — say so at hand-off.

## 3. Music (pick in setup)

| Route | When | How |
|---|---|---|
| Owner-supplied song | owner gives a file (the favourite: *Tick Tick Boom*, `~/Downloads/SpotiDownloader.com - Tick Tick Boom (feat. BygTwo3) - Sage The Gemini.mp3`) | instrumental stem only, beat break under the line before the CTA, **beat return slams on the spoken keyword** |
| No music | Instagram's licensed library will be added in-app | render `<Name>NoMusic`; keep SFX |
| Reuse a bed | a bed already cut for the same voice timing | copy into `public/<name>/music/bed.wav` (the Content Skills bed only fits that reel's timing) |

Owner song, step by step:

```bash
$PY $SKILL/scripts/analyze_song.py "<song.mp3>" --hook "tick tick boom"   # demucs stems, tempo, breaks, beat returns
# choose a_end (end of a steady groove) and b_start (a beat return before a break) so the break sits under the line
# before the CTA and the return lands on ws(KEYWORD); write config.json (example in cut_song_bed.py's docstring)
$PY $SKILL/scripts/cut_song_bed.py config.json   # writes <out_dir>/bed_<name>.wav; set out_dir to remotion/public/<name>/music
```

Stems for Tick Tick Boom already exist at
`~/Documents/Video_production/reels/mcdonalds_india/music_src/stems/htdemucs/tick_tick_boom` (129.2 BPM) — point the
config there instead of re-splitting. Then `BED = { file: "<name>/music/bed.wav", vol: 0.38 }`; `ReelAudio` ducks it
to 0.38× under speech with 120 ms ramps and fades the last 0.8 s.

Verify the slam: measure the beat-return onset in the final mix and compare to the keyword's start (within a frame).
Don't fetch copyrighted music from the web; generated stings must be original.
