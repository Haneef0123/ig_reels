# Facts (on screen or in the voice). Every number and claim gets a source and a date.

All checked live on **2026-11-22** (17:11–17:16 UTC). Stars/forks are a **dated snapshot** — re-pull immediately before render and update the card.

| claim | source | date |
|---|---|---|
| JuneYaooo/rea-video — "Reverse-engineer any video, shot by shot: filmed, AI-generated or coded, and how to remake it." 12,115 stars · 1,788 forks (snapshot, moves hourly) | api.github.com/repos/JuneYaooo/rea-video | 2026-11-22 17:11Z |
| Apache-2.0, created 2026-10-29, latest release v0.1.0 on 2026-11-11 (only tag); default branch main; site reavideo.ai | api.github.com/repos/JuneYaooo/rea-video + /releases | 2026-11-22 |
| Install = tell your agent: "Install https://github.com/JuneYaooo/rea-video, then break down this video: /path/to/video.mp4" — needs ffmpeg + Python 3.10+ | README.md, Quick start (line 40) | 2026-11-22 |
| Or as a plugin: `codex plugin marketplace add JuneYaooo/rea-video` + `codex plugin add rea-video@rea-video`; same two lines for `claude plugin …` | README.md (lines 47–55) | 2026-11-22 |
| Two outputs per video: report.html / PDF for you, VIDEO.md (+ video/ folder) for your AI — the open VIDEO.md format at videomd.github.io/videomd | README.md; docs/en/videomd.md | 2026-11-22 |
| 11 per-shot labels: live action, film footage, AI video, digital avatar, 3D render, 2D animation, stop-motion, code/template, screen recording, still pan-and-zoom, held frame | docs/en/what-it-detects.md | 2026-11-22 |
| Also reports: subtitles to SRT/ASS with ~0.1 s timing, cut points and whether they hit the beat, stickers/PiP placement, human vs AI voice, music BPM and key, each SFX placed within ±0.2 s | docs/en/what-it-detects.md | 2026-11-22 |
| Remake plan splits by method: shoot the live shots, generate the AI shots, write code (Remotion/HTML) for the rest | docs/en/replicate.md | 2026-11-22 |
| Accuracy, shot-duration weighted: 98.3% on the 15-clip tuning set; 99.6% (9 clips) / 98.9% (7 clips) holdout — tools only | README.md "Accuracy" | 2026-11-22 |
| Recompressed platform downloads: 88.6% tools-only → 99.6% with a vision model (Gemini) → 100% with agent review (10 clips, dev set) | README.md + eval/RESULTS.md §5 | 2026-11-22 |
| example data — one real case: 2:44 AI rap MV, 118 shots, 53% AI video + 32% AI avatar + 13% stills + 3% code, 33 generations, music 178 BPM | docs/cases/qing_mv/report_en.md | 2026-11-22 |
| Free, no API key: tools-only runs offline (after first-run model downloads ~67 MB + ~149 MB); a video model (Gemini/Doubao) is optional; only video generation costs money | README.md FAQ; pyproject.toml | 2026-11-22 |
| Inspired by REA (Reverse Engineer Anything), github.com/morluto/rea — "work back from what you see to how it was made, back every claim with evidence, and verify by measuring" | README.md "Credits" | 2026-11-22 |
| Closing line, verbatim: "Don't reuse other people's footage, music, characters or likeness." Follow platform rules and AI-labelling rules | README.md FAQ "Can I just repost someone else's video?" | 2026-11-22 |
| rea-video only *plans* the remake — "rea-video doesn't render a video." Generation is capsule-cinema, a separate Apache-2.0 repo (JuneYaooo/capsule-cinema) | README.md lines 227/239–241; api.github.com/repos/JuneYaooo/capsule-cinema | 2026-11-22 |

**Do not put on screen:** "copy the formula, not the footage" (our paraphrase, not in the repo), "10 visual types" (docs say 11), "pip install rea-video" (not on PyPI), "100% accurate" (one 10-clip dev set, agent review only), "fully offline" (first-run downloads), "it remakes the video for you".

## Corrections after the audit (2026-11-22, post-render)

| claim | source | date |
|---|---|---|
| **Input is a local file path**, not a URL: the CLI takes `decompose <video>`; a clone grep found no yt-dlp / URL ingest in the repo | `git clone JuneYaooo/rea-video` @ main; `rea_video/cli.py` `d.add_argument("video")` | 2026-11-22 |
| A reverse-engineered prompt per shot **needs a vision model configured** (optional; the report still works without one) | README.md, "hook up a video-capable model … adds a reverse-engineered prompt for every shot" | 2026-11-22 |
| Remake plans **default to the official MiniMax H3** and follow the model you name | README.md "Updates", 2026-11-21 entry | 2026-11-21 |
| "completely free" is true of the analysis (tools-only, no key); **video generation itself costs money**, so the plan beat carries `paid model calls` | README.md FAQ; pyproject.toml | 2026-11-22 |
| Not on screen and not claimed: URL ingest, per-second cut rates, "cadence 30 fps" as evidence, veo/sora/seedance as supported targets | audit.md §1 | 2026-11-22 |

## Cover (2026-11-23)

| claim | source | date |
|---|---|---|
| Cover line "FILMED, AI, OR CODE" names 3 of the repo's 11 shot labels — a hook, not an exhaustive list (the reel body says "11 labels") | docs/en/what-it-detects.md | 2026-11-22 |
| Cover line "free · open source" | facts rows 8 + 18 | 2026-11-22 |
