# off_grid — research

Researched 2026-11-22 from primary sources (App Store listing, the app's own site, the GitHub API, Hugging Face API).
Full raw notes: `reels/_reference_analysis/research_raw.md`.

## What the reference video is

720×1280, 30 fps, 24.85 s, 745 frames — a talking-head ad with the creator on a paper-grid background, a phone mock-up
above him, word-by-word captions in a second accent colour, zero scene cuts (every transition is a move), 107 words
(4.31 words/s), end keyword **"Phone"**.

Its beats: uncensored AI / no internet / free → "This is Private LLM" logo card → a GitHub page → the App Store page →
iPhone setup wizard → model browser (searching "uncensored") → airplane-mode chat → on-device image generation →
"comment Phone".

## The product name in the reference is wrong

| Shown in the reference | Reality |
|---|---|
| "Private LLM" | **Private LLM** is a *different, real* app: Numen Technologies (Dublin), $4.99 one-time, closed source, text-only, no image generation. Almost none of the video's claims hold for it. |
| `github.com/ogham/private-llm`, Rust 33.9 % / C 63.3 %, 11.8k stars, 924 branches | **404.** `ogham` is Benjamin Sago (`exa`, `dog`, `tokei`); 24 repos, none AI. GitHub search for "ogham private llm": 0 results. |
| The App Store screenshot in the same video ("Off Grid AI — Private Local AI", Wednesday Solutions, 42 ratings, free) | **The real app.** Repo `off-grid-ai/OGAM` (renamed from `alichherawalla/off-grid-mobile-ai`). |

So the reference is an ad for **Off Grid AI** that labels it "Private LLM" and fabricates its repo page. The owner chose
the real name for our reel.

## Off Grid AI — the facts we use

- **Repo `off-grid-ai/OGAM`** (OGAM = **O**ff **G**rid **AI** **M**obile; the video's "OGHAM" is a misread). MIT,
  TypeScript/React Native, 7,236 commits.
- **3,451 ★ · 346 forks · 12 contributors · v0.0.125 · pushed 2026-11-21** (GitHub API, 2026-11-22). The marketing
  site's "3,128+" is stale; the API number is used.
- **Free, no account, no API key.** Chat, vision, Whisper transcription and Stable Diffusion images are free.
  **Pro** (voice mode, personas, actions, sync, video) is an optional paid subscription — $119 lifetime / $7.99 a month,
  on sale at $39.99 while this was written. The price is moving, so no price is shown; a `paid add-on` note is in
  `facts.md` and the caption.
- **On-device inference**: GGUF LLMs on CPU/GPU/NPU; Stable Diffusion via Core ML / sd.cpp (RealVisXL, DreamShaper XL,
  Juggernaut XL, Z-Image Turbo — the last wants a 12 GB iPhone); Whisper speech-to-text; tool calling; local-network
  model servers (Ollama / LM Studio / llama.cpp) as an optional extra.
- **Offline** is true *after* a model is on the phone. The first model download, the Hugging Face search and the
  optional web-search tool need a connection (the web tool can be switched off).
- **Uncensored**: the app ships no curated model set — you search Hugging Face and download any GGUF, including
  abliterated / uncensored community builds. Age rating 18+. So "you can run uncensored models" is true, but the model
  is the user's download, not the app's content.
- **Auto-setup** reads the device RAM and offers models that fit ("Phone class · Flagship — 8 GB or more"; the browser
  header "Fit your 12 GB"). The exact strings in the reference ("Checking your phone", "Setting things up") do not
  exist in the app — the real copy is "Finding model choices…" / "Choose model downloads." — and we use the real one.
- **Device sample**: iPhone 17 Pro — A19 Pro, 12 GB RAM (GSMArena / MacRumors). The reference's 12 GB / A19 Pro /
  Metal GPU block is accurate.

## Models on screen (checked on Hugging Face)

| Model | Repo | Licence | Size at Q4_K_M |
|---|---|---|---|
| Qwen3 4B | `Qwen/Qwen3-4B-GGUF` | Apache-2.0 | ~2.5 GB |
| Llama 3.2 3B Instruct | `bartowski/Llama-3.2-3B-Instruct-GGUF` | Llama 3.2 | ~2.0 GB |
| Llama 3.2 3B abliterated | `huihui-ai/Llama-3.2-3B-Instruct-abliterated` | Llama 3.2 | ~2.0 GB |
| Gemma 3 4B | `google/gemma-3-4b-it` | Gemma | ~2.5 GB |

The reference's "Dolphin 3.0 Llama 3.2 3B" is no longer on Hugging Face under cognitivecomputations, so it is not used.

## What the reel does not claim

- No price, no "completely free", no star count in the voice, no branch/tag counts (the reference's were invented),
  no "no internet at all" without the first-download condition, and no implication that Wednesday Solutions endorses
  this reel (the footer says otherwise).
