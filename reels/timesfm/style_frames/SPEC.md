# TimesFM reel — beat plan and style-frame content

Reference: @princiguptai TimesFM reel (47 s, 540×960). We recreate its story near-verbatim in the haneefbuilds look,
~40 s, keyword FUTURE. Voice = owner (VoiceStudio 4aacc994). Music = existing bed re-cut later.

## Beats (times are estimates; the finished reel keys every event to words.json)

| # | Beat | Words | Background | Hero picture |
|---|---|---|---|---|
| 1 | Hook | "This new model from Google can predict the future." | paper | forecast card: solid ink history line, dashed salmon future, 3 future chunk cards, `NEXT 30 DAYS` sticker, `Google Research` mono footer |
| 2 | The name | "It's called TimesFM," / "which stands for" / "Time Series Foundation Model." | **salmon full-bleed** | giant `TimesFM` in a selection box with ticks, mono `TIME SERIES FOUNDATION MODEL`, white repo card just peeking from the bottom (motivates the next rise) |
| 3 | The repo | "which stands for Time Series Foundation Model." | paper | GitHub repo card: `google-research / timesfm`, title Time Series Foundation Model, star count, tags `Apache-2.0`, `ICML 2024`, `PyTorch` |
| 4 | The analogy | "You know how ChatGPT reads a sentence and guesses the next word?" | paper | white window `chatgpt · language model`: tokens `The cat sat on the ___` + stacked next-word chips `mat 42%` (salmon), `floor 18%`, `sofa 9%` |
| 5 | Same, but numbers | "TimesFM does the same thing, but with numbers." | paper | the SAME window, bar morphs to `timesfm · time series model`: tokens become number tiles `1,204 1,187 1,240 ?` with salmon chunk boxes |
| 6 | Chunks | "So it reads your past data as small chunks," / "and predicts the chunks that come next." | paper | chart card: history split into 3 salmon chunk boxes under a `past data` bracket, then 2 dashed `next chunk` blocks in the forecast zone |
| 7 | The proof | "Google trained it on billions of real-world data points." | **dark** | giant cream `100B` + salmon square full stop, mono eyebrow `REAL-WORLD DATA POINTS`, pills `Google Trends`, `Wikipedia`, `+ synthetic` |
| 8 | What it knows | "So it already understands trends, weekly cycles, and holiday spikes." | paper | chart card with three annotations popping: `trend` arrow, `weekly cycle` repeating bands, `holiday spike` marker + salmon dot |
| 9 | Use cases | "That's why you can forecast sales, plan inventory," / "predict traffic, or even electricity demand." | paper | 2×2 mini cards: Sales forecast (multi-line), Inventory (bars), Website traffic (area + dashed), Electricity (two peaks); each with mono label + `example data` |
| 10 | Where it runs | "And it works right inside BigQuery and Google Sheets." | paper | overlapping SQL card (`ML.FORECAST(MODEL timesfm_model, …)`) + Sheets grid card with a salmon forecast column |
| 11 | CTA | "Comment future, and I'll send you the repo." / "Follow for more AI tools like this." | paper | kit KeywordCta: FUTURE sticker + comments card + `link sent ✓` |

One motion frame: mid whip-pan between beats 5 and 6, horizontal blur.

## Chrome per frame

1 `FORECASTING` / `new model` (salmon dot) · 2 `THE NAME` / `now open` · 3 `GITHUB · REPO` / `open source` (green) ·
4 `THE ANALOGY` / `next word` · 5 `THE ANALOGY` / `numbers` · 6 `HOW IT WORKS` / `chunking` ·
7 `THE PROOF` / `trained` (green) · 8 `WHAT IT KNOWS` / `seasonality` · 9 `USE CASES` / `forecast` ·
10 `WHERE IT RUNS` / `BigQuery + Sheets` (green) · 11 `COMMENT` / `link ready` (green)

## Headline marks (the frame renders `{chip}` and `[box]`)

1 chip `predict the future` · 2 box `TimesFM,` · 3 box `Time Series Foundation Model` ·
4 chip `guesses` + box `next word` · 5 chip `numbers` · 6 chip `small chunks` + box `chunks that come next` ·
7 chip `billions` · 8 box `trends` + chip `holiday spikes` · 9 chip `forecast sales` + box `electricity demand` ·
10 chip `BigQuery` + box `Google Sheets` · 11 chip `future` + box `repo`

## Hard rules

- Palette only: paper `#E9E7E3→#D9D6D0`, ink `#1A1A1E`, lead `#8A8780`, sub `#6E6B64`, peach `#F4A884`, peachLn
  `#E0875F`, peachInk `#C8693F`, peachD `#97533C`, peachLt `#FCEFE8`, green `#3FB950`/`#1E7A36`/`#E8F5EA` for ✓ only.
  No blue, purple, Instagram gradient, no second accent.
- Fonts: Plus Jakarta Sans (display), Geist Mono (labels), Inter Tight (header). Minimum 22 px.
- Chrome: `HANEEFBUILDS.AI` at y192, mono tag at y548, status pill top y530, footer `● recreated demo` y1640 (end beat
  `● recreated demo · not affiliated with Google`).
- Text stays inside y 190–1680. Nothing important under the Instagram UI bands.
- Numbers on cards come from `facts.md` — if a number isn't verified there, use `example data`.
- No drawn Google/Instagram/Official logos. Brand names in type only, drawn in the palette.
