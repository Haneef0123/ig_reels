# off_grid — facts on screen and in the voice

Researched 2026-11-22. Product checked against the App Store listing, the app's own site and the GitHub API.
The reference reel calls the app **"Private LLM"** and shows a `ogham/private-llm` GitHub page; **that repo returns 404
and ogham (Benjamin Sago) has no AI projects.** The app actually on screen — same UI, same chip logo, same "Off Grid
AI" App Store page — is **Off Grid AI**, repo `off-grid-ai/OGAM`. The owner chose the real name (2026-11-22).

| Claim (on screen / in the voice) | Source | Date | Verdict |
|---|---|---|---|
| Name: **Off Grid AI** (app), repo **`off-grid-ai/OGAM`** | apps.apple.com id6759299882; api.github.com/repos/off-grid-ai/OGAM | 2026-11-22 | true |
| Free to download, no account, no API key | Repo description ("No account, no API key, zero data leaves your device"); App Store "Free … No account" | 2026-11-22 | true |
| Open source on GitHub | MIT licence in repo; TypeScript/React Native | 2026-11-22 | true |
| 3,451 stars · 346 forks · 12 contributors | GitHub API `/repos/off-grid-ai/OGAM` | 2026-11-22 | true — drifts; shown as a mono line, never in the voice |
| "The whole thing is free" | Chat, images, vision, Whisper are free; **Pro** (voice mode, personas, actions, sync, video) is a paid subscription | 2026-11-22 | **true with conditions** — on screen the Pro add-on carries a `paid add-on` tag; the voice says "it's free", never "completely free" |
| Runs uncensored models on the phone | You download any GGUF, including uncensored/abliterated builds, from the built-in Hugging Face search (e.g. `huihui-ai/Llama-3.2-3B-Instruct-abliterated`). The app ships no curated set; age rate 18+ | 2026-11-22 | **true with conditions** — the model is the user's download, not the app's own |
| "No internet at all" / chat completely offline | On-device inference; works in airplane mode once a model is on the phone | 2026-11-22 | **true with conditions** — the first model download, the HF search and the optional web-search tool need internet |
| It checks what your phone can run and sets it up | Auto-setup reads the device's RAM and offers models that fit ("Phone class · Flagship — 8 GB or more"; "Fit your 12 GB" in the model browser) | 2026-11-22 | true |
| Generates AI images on the phone | On-device Stable Diffusion (Core ML / sd.cpp): RealVisXL, DreamShaper XL, Juggernaut XL, Z-Image Turbo | 2026-11-22 | true |
| Device sample: iPhone 17 Pro · 12 GB RAM · A19 Pro · Metal GPU | GSMArena / MacRumors iPhone 17 Pro spec | 2026-11-22 | true |
| Models shown: Qwen3 4B (Apache-2.0), Llama 3.2 3B (Llama 3.2 licence), Llama 3.2 3B abliterated (Llama 3.2 licence) | huggingface.co/Qwen/Qwen3-4B-GGUF; /bartowski/Llama-3.2-3B-Instruct-GGUF; /huihui-ai/Llama-3.2-3B-Instruct-abliterated | 2026-11-22 | true |
| "Q4_K_M · 2.5 GB / 2.0 GB", "setup 64 %", the roast reply, "3.4 GB RAM" | illustrative UI numbers for the demo | — | **example data** — the list rows and progress carry the tag |

## Not on screen, on purpose

- **Pro's price** ($119 lifetime / $7.99 a month, on sale at $39.99 while research ran): it is moving. A `paid add-on`
  tag says everything the reel needs.
- **"Checking your phone" / "Setting things up"** are the reference's invented strings. The app's real copy is
  "Finding model choices…" / "Choose model downloads.", used instead.
- The reference's 11.8k stars, 924 branches, 92 tags on `ogham/private-llm`: fabricated with the repo. Never shown.

Attribution: Off Grid AI is built by Wednesday Solutions (repo led by @alichherawalla). End footer says
`not affiliated with Wednesday Solutions`. The chip mark is drawn in the house palette, not the real app icon.
