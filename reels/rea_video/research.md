# rea-video — research notes

**Subject:** `JuneYaooo/rea-video` ("Reverse Engineer Any Video")
**All live checks done:** 2026-11-22, 17:11–17:16 UTC (local date Sun 22 Nov 2026).
**Rule used:** every number below comes from the repo itself (GitHub API, raw README/docs, PyPI), not from blogs. Where the repo contradicts itself, both values are recorded.

---

## 1. Repo identity (verified)

Source: `https://api.github.com/repos/JuneYaooo/rea-video`, checked 2026-11-22T17:11Z and re-checked 17:13Z (identical).

| Field | Value |
|---|---|
| full_name | `JuneYaooo/rea-video` |
| description | "Reverse-engineer any video, shot by shot: filmed, AI-generated or coded, and how to remake it. Breakdowns in the open VIDEO.md format." + Chinese half ("逆向一切视频，逐个镜头看是拍的、AI 生成的还是代码做的，再告诉你怎么复刻；拆解结果按 VIDEO.md 格式输出。") |
| stars | **12,115** (snapshot 2026-11-22T17:11Z — moves hourly, re-check before render) |
| forks | **1,788** |
| watchers / subscribers | 23 |
| open issues | 7 (Discussions enabled) |
| contributors | ~22 (`contributors?per_page=1&anon=1` → last page 22) |
| licence | **Apache-2.0** (`LICENSE`; `NOTICE`: "rea-video / Copyright 2026 JuneYaooo") |
| created_at | **2026-10-29T16:15:01Z** (24 days old on 2026-11-22) |
| pushed_at | 2026-11-22T14:52:34Z |
| default branch | `main` |
| latest release | **v0.1.0**, published **2026-11-11T17:48:35Z** — the only tag in the repo |
| website | `https://www.reavideo.ai/` (homepage field). Site returned **HTTP 403** to non-browser clients on 2026-11-22, so nothing on the site was verified. |
| language | Python (~1.51 MB) + Shell |
| topics | agent-skills, ai-video, aigc-detection, claude-code, codex, ffmpeg, prompt-engineering, **remotion**, reverse-engineering, short-video, shot-detection, subtitles, video-analysis, video-breakdown, video-editing, video-generation, **videomd**, vlm |

The 12,115 / 1,788 the owner saw is **correct as of 17:11Z, 22 Nov 2026**. Both numbers will drift.

**Not on PyPI.** `https://pypi.org/simple/rea-video/` → 404 (also `rea_video`, `reavideo` → 404, checked 2026-11-22). `pyproject.toml` names the project `rea-video` v0.1.0 but it is installed from git. `videomd` *is* on PyPI (1.2.0).

---

## 2. Install path in the README (verbatim)

README (`https://raw.githubusercontent.com/JuneYaooo/rea-video/main/README.md`, lines 37–57):

> "rea-video is built for AI agents. In Claude Code, Codex or any agent that can run commands, say:"
>
> ```text
> Install https://github.com/JuneYaooo/rea-video, then break down this video: /path/to/video.mp4
> ```
>
> "The agent installs the CLI, learns the workflow and runs the whole thing. **You need ffmpeg and Python 3.10+.**"

Plugin marketplace commands, same section:

```bash
# Codex
codex plugin marketplace add JuneYaooo/rea-video
codex plugin add rea-video@rea-video

# Claude Code
claude plugin marketplace add JuneYaooo/rea-video
claude plugin install rea-video@rea-video
```

> "`.agents/plugins/marketplace.json` is the agent-agnostic marketplace entry. The agent still installs the CLI the first time it runs a breakdown."

Manual install (`docs/en/workflow.md`, `skills/rea-video/references/setup.md`):

```bash
pip install "rea-video[ocr] @ git+https://github.com/JuneYaooo/rea-video"
# or, from a clone:
bash scripts/install_skill.sh
```

`install_skill.sh` checks for `ffmpeg`/`ffprobe`, requires Python ≥ 3.10 (prefers 3.10–3.14 because `onnxruntime` wheels), falls back pip → pipx → local venv. `AGENTS.md` line 3: "运行 `bash scripts/install_skill.sh`（安装 CLI 并把 skill 链接到常见 agent 目录；需要 ffmpeg、Python ≥ 3.10）".

Note for the reel: it is **an agent workflow**, not a GUI app. The user talks to Claude Code / Codex; the agent installs and runs it.

---

## 3. What it outputs

`docs/en/cli.md` (`decompose`): writes `breakdown.json`, `report.html` / `report.md`, the video package (`VIDEO.md` + `video/`), `storyboard.jpg`, first/last frames per shot, `packaging/` (subtitle SRT, styled ASS, packaging timeline, sticker crops) and `sfx/`.

- **For people:** `report.html`, and `rea-video pdf out/ref` → `report.pdf` using local Chrome / Chromium / Edge (`REA_CHROME` overrides the path).
- **For models:** `VIDEO.md` + a `video/` folder — the **open VIDEO.md format**. Spec: `https://videomd.github.io/videomd/` (checked 2026-11-22, HTTP 200, "Open format · version 1"); source repo `https://github.com/videomd/videomd` (18 stars, created 2026-11-12). Validator: `pip install videomd` then `videomd check out/ref`.

Layering (`docs/en/videomd.md`): card (a few hundred tokens) → overview + map (~1–2k tokens) → `video/timeline.md` (one line per shot, inferred keys marked `~`) → per-shot files. "For a 3-minute talking-head video, reading through the overview takes about 2k tokens … The full data in `breakdown.json` is about **190k tokens**."

Package files: `video/content.md`, `cast.md`, `sound.md`, `rhythm.md`, `moments.md`, `look.md`, `packaging.md`, `remake.md`.

Report structure (v0.1.0 release notes, 2026-11-11): one-line verdict → what makes it work (with seconds) → picture / packaging / sound → narrative line → shot table → remake steps → reference detail. Each shot row separates "what is visible" from "how the tools infer it was made", and names who judged: tool / vision model / AI-assistant review / user correction.

---

## 4. Per-shot classification categories (exact list)

`docs/en/what-it-detects.md` (checked 2026-11-22):

> "Each shot gets one of the **11 labels** below."

1. Live action
2. AI-generated video
3. Digital avatar
4. 3D render
5. 2D animation
6. Stop-motion
7. Film footage (movie / TV / short-drama clips cut in)
8. Code / template (text animation, UI, charts, slide-style cards)
9. Screen recording / screenshot
10. Still with pan and zoom
11. Held frame

Same list in `skills/rea-video/SKILL.md` line 9 (Chinese): 实拍 / 影视片段 / AI 视频 / 数字人 / 3D 渲染 / 2D 动画 / 定格动画 / 代码模板渲染 / 录屏截图 / 静态图推拉 / 静帧. Live action also gets `ai_edits` (face swap, lip sync, restyling, outfit/background change).

**Inconsistency to avoid:** the README "Docs" bullet says "everything it detects (**10 visual types**, camera, lighting, grade, audio)", and `eval/RESULTS.md` §1 measures "**8 类**". The docs table and SKILL.md say 11. Use **11** on screen and cite the docs page, not the README bullet.

Grouping used in the README table (7 rows, marketing view): Live footage / AI video / Avatar / 3D-animation / Code-template / Screen recording / Mixed-edits.

---

## 5. What else it reports

`docs/en/what-it-detects.md` + README "Besides how the visuals were made":

- **Captions / styled text:** per-line start and end, aligned "to about 0.1 seconds"; exports **SRT** (`packaging/subtitles.srt`) and **ASS** (`packaging/overlays.ass`, burn in with `ffmpeg -vf ass=`), plus colour, outline, box, keyword highlight, entrance/exit animation.
- **Cuts / beat:** where cuts are, how fast, average seconds per cut, jump cuts, punch-ins, "whether cuts land on the beat"; `video/rhythm.md` has cuts per minute and key frames per shot.
- **Stickers / emoji / PiP:** time, position, crop (`packaging/sticker_XX.jpg`). **Limit:** "Measured recall is about half; vision fills in the rest."
- **Audio:** human vs AI voice + spoken script; music BPM, key, sections, AI-generated vs library; each SFX's time, type and the visual event it lands on, "within ±0.2 seconds". SFX detection with tools alone is weak (eval: "精度约 0.2，与随机相当") — the full SFX list needs a VLM.
- **Real assets you must supply:** screen recordings, screenshots, product photos, embedded clips, with crop boxes.
- **Remake plan, split by how each shot is made** (`docs/en/replicate.md` headings): "Live-action shots: **shoot them**" → "AI-generated shots: **use a video model**" → "Dance and action shots: drive them from the source" → "Code / UI motion: **write code**" (Remotion/HTML) → "Stills with pan and zoom: generate locally" → "Sound: three separate tracks". Per-shot "Remake" column in reports reads e.g. `reshoot · S1`, `code render · Part 1`.
- **Prompts:** with a vision model configured, "adds a reverse-engineered prompt for every shot" (README). The remake plan also writes generation-unit prompts (Chinese + English), first-frame / reference-image requirements, and which model.
- **Special moments:** magic reveals, twists, climaxes, continuity errors — frame-by-frame, with a slow-motion clip (added 2026-11-19).

---

## 6. Accuracy — exact README numbers, and what they mean

README "Accuracy" section, "Accuracy of the how-it-was-made call, **weighted by shot duration**":

| | Tuning set (15) | Holdout (16) | Re-encoded WeChat videos (10) |
|---|---|---|---|
| Tools only (offline, free) | 98.3% | 99.6% / 98.9% | 88.6% |
| + vision model (Gemini) | — | 99.6% / 99.8% | 99.6% |
| + agent visual review | — | 99.6% / 99.8% | 100% |

> "The Holdout column shows two numbers: holdout (9 videos) and holdout2 (7 videos)."
> "On original files, the tools alone are usually enough. Videos downloaded from platforms have been recompressed, which wipes out the noise evidence, so you need a visual check to get back above 99%."
> "Real-asset detection is 97–99%; on nine hand-labelled clips, shot boundaries reach 95% recall and 94% precision."

`eval/RESULTS.md` adds, and these are the honest limits:

- §5 "两者都开" (VLM **and** agent review) on the re-encoded set = **98.8%**, i.e. stacking both does *not* beat 100%; the 100% is agent-review-only.
- §5 and "已知局限" #4: the VLM/agent rows are **re-fused from cached features**, not re-decoded; "只开看图模型、不做 agent 复核时在留出集上曾低于只用工具" (VLM-only was once below tools-only on holdout).
- §1: holdout is not fully independent — 2 first-round errors were used to add rules.
- §8: a full re-decode of a 13-clip article set gives **97.2%** tools-only, vs the 88.6% figure from the 10-clip cached run in §5. So **88.6% is a dated snapshot of one 10-clip dev set**, and the repo itself has a higher re-decoded number for a slightly different set.
- §7: fixed camera is the main error source (91.6% on static shots vs 98.0% smooth moves); 1080p 90.5%.
- §8: `film.yaml` (film/TV clips) = **15.8% tools-only** — it cannot detect "film footage" without eyes.
- Music-source judgement: 2/5 → "普通视频里的 AI 生成 BGM 判断不出来".
- Sample sizes are tiny: 15 + 9 + 7 + 10 clips. Say "on 16 holdout clips", never "99.6% accurate in general".

---

## 7. Free vs paid

README FAQ "Do I need a video-capable model? What does it cost?":

> "No. Tools-only mode is offline and free, and already accurate on original files. For recompressed platform downloads, add a video-capable model (Gemini or Doubao both work) or use an agent that can see images; you pay whatever that service charges. Automatic video generation (capsule-cinema) does a free dry run first and only calls paid models after you confirm."

- **No API key required.** `rea-video decompose ref.mp4 -o out/ref` "runs offline" (`docs/en/workflow.md`).
- **Optional VLM:** any OpenAI-compatible multimodal model (`REA_VLM_BASE_URL` / `REA_VLM_API_KEY` / `REA_VLM_MODEL`, or `--env-file`).
- **Caveat on "offline":** first run downloads model weights — UVR MDX-Net ≈67 MB + BandIt v2 ≈149 MB (pyproject), SenseVoice ASR ≈160 MB if `[asr]`, OCR models ≈10–14 MB per language. So: offline *after* first-run downloads.
- **Paid only if you generate:** `remake-run` drives capsule-cinema's video model ("real calls (billed)"), always after a `--dry-run`.
- Code licence is Apache-2.0; the AI models it calls have their own terms.

---

## 8. Project lineage — REA

README "Credits" (verbatim, checked 2026-11-22):

> "Inspired by [REA (Reverse Engineer Anything)](https://github.com/morluto/rea): work back from what you see to how it was made, back every claim with evidence, and verify by measuring."

`AGENTS.md` has **no** REA credit — the only lineage statement is README "Credits".

The repo it points to: `morluto/rea` — "Reverse engineer anything with agents, from app behavior down to native binaries.", MIT, created 2026-04-14, homepage `https://rea.tools`. The API reports **473,766 stars / 115,539 forks** on 2026-11-22; that is implausibly high for a 7-month-old repo, so it is recorded but **not usable on screen**. Safe on-screen phrasing: "Built on the REA idea — Reverse Engineer Anything."

Also credited: UVR MDX-Net (voice/music) and BandIt v2 (SFX, weights CC BY-SA 4.0); both downloaded on first use, not in the repo.

---

## 9. Legal / ethics stance in the repo

README FAQ "Can I just repost someone else's video?" (verbatim):

> "No. rea-video is for learning a video's structure, pacing and techniques, then remaking it with material you have the rights to. Don't reuse other people's footage, music, characters or likeness. Follow platform rules and local AI-content labeling requirements when you publish."

Chinese README, same FAQ: "不可以。rea-video 用来学习视频的结构、节奏和做法，再用你有权使用的素材重新制作。请勿直接搬运他人的画面、音乐、角色或肖像。投放时请遵守平台规则和当地的 AI 生成内容标识要求。"

The "copy the formula, not the footage" line is **not in the repo** — it is our paraphrase. If used, present it as the reel's summary, not a quote. Closest repo language to quote instead: "learning a video's structure, pacing and techniques … with material you have the rights to."

Also in the README, top notice: "rea-video is an open-source project. I have not launched and will not launch any cryptocurrency token… Please be cautious of scams." (Not needed for the reel, but it is the repo's only other policy statement.)

---

## 10. Claims that would be FALSE or misleading

| Tempting claim | Reality | Evidence |
|---|---|---|
| "It remakes the video for you." | **No.** README FAQ: "rea-video **doesn't render a video**. It works out shot by shot whether something was filmed, AI-generated or built in code, then gives a shooting plan, prompts or a code approach for each." Automatic generation is **capsule-cinema**, a different repo. | README lines 227, 239–241 |
| "It's all in one repo / includes the remaker." | **Separate repo**: `JuneYaooo/capsule-cinema`, Apache-2.0, created 2026-06-11, 328 stars / 61 forks (2026-11-22). rea-video calls its `scripts/remake_reference.py` in capsule-cinema's own venv. | `docs/en/capsule-cinema.md`, GitHub API |
| "Fully automatic remake, end to end." | README FAQ "Can it remake the whole video automatically?" → "**Partly.** With capsule-cinema installed, AI shots are generated and placed back on the original timeline automatically. You film the live shots from the shooting plan, and the agent writes the code shots as a Remotion project." | README line 241 |
| "100% accurate." | 100% is one 10-clip re-encoded **dev** set with agent review. Holdout is 99.6% / 99.8%; film-clip detection is 15.8% tools-only; samples are 15/9/7/10 clips. | README table, eval §5, §8 |
| "Works offline." | Offline *after* first-run model downloads (~67 MB + ~149 MB, +160 MB ASR optional). | pyproject comments, README Credits |
| "Runs on any video." | Fixed-camera and film/TV-footage content are weak spots; dark translucent photos and dark-theme screenshots are known misses. | eval §7, §8, "已知局限" |
| "`pip install rea-video`." | Not on PyPI (404). Install from git or `install_skill.sh`. | pypi.org/simple/rea-video/ |
| "It's a video editor / SaaS." | It is a CLI + agent skill (Python), free and open source; the website is a separate front door (unverified, 403). | repo tree, README |
| "10 visual types." | 11 labels per docs/SKILL; README's own bullet says 10. | docs/en/what-it-detects.md |

Also note: the example videos shipped in `docs/cases/videos/` are **re-compressed**, and README says running them yourself "you'll get different results from the reports below, especially without a vision model."

---

## 11. Author

README badge: "Follow **@yao__june12106**" linking `https://x.com/yao_june12106` — so the X handle is `@yao_june12106`, GitHub `JuneYaooo` (user id 60815510). Confirmed. README also links Discord (`discord.gg/dZj8D3GqWT`), a WeChat group, and `linux.do`.

---

## 12. Worked example data (illustrative, from the repo's own case reports)

Useful if the reel needs one concrete number:

- `docs/cases/qing_mv/report_en.md`: 165 s, 9:16, **118 shots**, "AI-generated video 53% + AI avatar (talking head) 32% + still image + pan/zoom 13% + code / template render 3%", music marked AI-generated (Suno), **178 BPM (to confirm)**, confidence 82%, "AI in 33 generations".
- `docs/cases/unboxing/report_en.md` / README: 72 s, 29 shots, all live action; "after platform transcoding, the offline tools called 35% of it AI; after agent review it came out 97% live-action".
- `docs/cases/dual_role`: 19 s, 10 shots (AI characters + code UI + 8 s real screen recording).
- `docs/cases/salted_egg`: 67 s, 21 shots, all 3D.
- `docs/cases/v10`: 70 s, 12 shots, "83% code-driven motion graphics, 12% screen recording".
- 12 lighting setups with gear lists (frontal soft, key+fill, hard side, backlight, night ambient, low key, high key, coloured mood, product still life, outdoor sun, overcast, outdoor backlight).

---

## 13. Source list (all fetched 2026-11-22, 17:11–17:16 UTC)

- https://api.github.com/repos/JuneYaooo/rea-video
- https://api.github.com/repos/JuneYaooo/rea-video/releases
- https://api.github.com/repos/JuneYaooo/rea-video/tags
- https://api.github.com/repos/JuneYaooo/rea-video/languages
- https://api.github.com/repos/JuneYaooo/capsule-cinema
- https://api.github.com/repos/morluto/rea
- https://api.github.com/repos/videomd/videomd
- https://raw.githubusercontent.com/JuneYaooo/rea-video/main/README.md
- .../AGENTS.md, .../LICENSE, .../NOTICE, .../pyproject.toml, .../scripts/install_skill.sh
- .../docs/en/what-it-detects.md, .../docs/en/replicate.md, .../docs/en/videomd.md, .../docs/en/workflow.md, .../docs/en/cli.md, .../docs/en/capsule-cinema.md
- .../eval/RESULTS.md
- .../skills/rea-video/SKILL.md, .../skills/rea-video/references/setup.md
- .../docs/cases/qing_mv/report_en.md, .../docs/cases/unboxing/report_en.md, .../docs/cases/v10/report_en.md, .../docs/cases/dual_role/report_en.md
- https://pypi.org/simple/rea-video/ (404), https://pypi.org/pypi/videomd/json (1.2.0)
- https://videomd.github.io/videomd/ (200)
- https://www.reavideo.ai/ (403 to curl/webfetch — unverified)
