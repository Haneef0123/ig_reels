# TimesFM — facts we may put on screen

All figures read from primary sources on **2026-11-23**. Anything marked **RE-CHECK** moves. "Do not show" = not confirmed by Google.

## Core facts

| # | Fact (screen-ready wording) | Exact number / wording | Source | Checked | Status |
|---|---|---|---|---|---|
| 1 | "A pretrained forecasting model from Google Research" | Repo description: "a pretrained time-series foundation model developed by Google Research for time-series forecasting" | https://github.com/google-research/timesfm | 2026-11-23 | Safe |
| 2 | "Published at ICML 2024" | Paper: Das, Kong, Sen, Zhou, arXiv 2310.10688; "accepted at ICML 2024" | https://arxiv.org/abs/2310.10688 · https://research.google/blog/a-decoder-only-foundation-model-for-time-series-forecasting/ | 2026-11-23 | Safe |
| 3 | "It reads the line in patches — 32 numbers at a time — the way a language model reads words" | "A patch of a time-series is a natural analogue for a token in language models." Input patch 32, output patch 128 | arXiv 2310.10688 §4 | 2026-11-23 | Safe |
| 4 | "Decoder-only, causal attention — it predicts the next patch from all the past ones" | "each output token should be able to be predictive of the part of the time-series that follows the last input patch"; "multi-head causal attention" | arXiv 2310.10688 §4 | 2026-11-23 | Safe for v1–2.5. 3.0 decodes in one pass — don't say "one patch at a time" about the current model |
| 5 | "Trained on 100 billion real-world time points" | "pre-trained on a large time-series corpus of 100 billion real world time-points" — **TimesFM 1.0, 200M params** | https://research.google/blog/a-decoder-only-foundation-model-for-time-series-forecasting/ | 2026-11-23 | Safe **if the version is 1.0**. Don't pair with 330M |
| 6 | Alternative: "The current model trained on over 1 trillion time points" | "330 million parameters and … more than 1 trillion time points" — **TimesFM-3** | https://research.google/blog/timesfm-3-a-zero-shot-foundation-model-for-multivariate-forecasting/ | 2026-11-23 | Safe if attributed to TimesFM-3 |
| 7 | "Zero-shot accuracy close to models trained per dataset" | "comes close to the accuracy of state-of-the-art supervised forecasting models for each individual dataset" | arXiv 2310.10688 abstract | 2026-11-23 | Safe — this is Google's own hedge, keep it |
| 8 | "Picks up trend and seasonality" | "TimesFM picks up the trend and seasonal components readily interpretable by humans"; captures Air Passengers' rising amplitude; finds seasonal peaks despite outliers | arXiv 2310.10688, App. A.9 | 2026-11-23 | Safe (qualitative, from Google's own figures) |
| 9 | "Best zero-shot model on the Monash archive" | "TimesFM is the top model" on Monash (18 datasets, scaled MAE GM) | arXiv 2310.10688 §6.1, Fig. 2a | 2026-11-23 | Safe. Don't generalise to "beats everything" — Darts was "within statistical significance", ETT tied PatchTST |
| 10 | "Forecast from SQL in BigQuery, no training" | `AI.FORECAST(...)`, `model => 'TimesFM 2.5'` (default) or `'TimesFM 3.0'` | https://docs.cloud.google.com/bigquery/docs/timesfm-model | 2026-11-23 | Safe — **function is `AI.FORECAST`, not `ML.FORECAST`** |
| 11 | "Available in every BigQuery region" | "The TimesFM model is available in all BigQuery supported regions" | https://docs.cloud.google.com/bigquery/docs/timesfm-model | 2026-11-23 | Safe |
| 12 | "The same forecast inside Google Sheets" | Connected Sheets → *Advanced analytics → Create a forecast*, runs TimesFM via BQML | https://workspaceupdates.googleblog.com/2026/02/forecast-data-in-connected-sheets-BigQueryML-TimesFM.html | 2026-11-23 | **Only with the qualifier "connected to BigQuery"** — see caveats |
| 13 | "Sheets forecasting shipped Feb 2026" | Rollout started 16 Feb 2026, announced 17 Feb 2026; "Available to all Google Workspace customers and users with personal Google accounts" | same Workspace post | 2026-11-23 | Safe. Launched — not Labs, not preview |
| 14 | "Code is Apache-2.0" | Repo license `Apache-2.0`; PyPI `timesfm` 3.0.2, also Apache-2.0 | https://api.github.com/repos/google-research/timesfm · https://pypi.org/pypi/timesfm/json | 2026-11-23 | Safe **for code** |
| 15 | "Weights up to 2.5 are Apache-2.0" | "model weights up to version 2.5 remain Apache-2.0" | https://github.com/google-research/timesfm | 2026-11-23 | Safe |
| 16 | "Latest release: TimesFM-3.0" | tag `v3.0.0`, published 2026-08-28 | https://api.github.com/repos/google-research/timesfm/releases | 2026-11-23 | Safe; verify tag still newest before posting |
| 17 | "331M parameters (3.0)" | 330,710,976 params (safetensors total); blog says "330 million" | https://huggingface.co/api/models/google/timesfm-3.0-pytorch | 2026-11-23 | Safe — say "330M" on screen |
| 18 | "Context: 2.5 / 3.0 read up to ~15,000 past points" | 2.5: max 15,360; 3.0: up to 15,360 (BigQuery caps 3.0 at 2,048) | https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-ai-forecast · model card | 2026-11-23 | Safe if version named |
| 19 | **RE-CHECK** "N stars on GitHub" | **35,666** stars · 3,499 forks | https://api.github.com/repos/google-research/timesfm | 2026-11-23 | RE-CHECK before posting — moves daily |

## Caveats that must travel with the claim (for the script, not the screen)

- **Sheets:** requires a Connected Sheet bound to a BigQuery dataset (GCP project + BQML permissions + billing). Not a spreadsheet formula. "Works in Sheets" alone is misleading.
- **BigQuery stages:** default model is **TimesFM 2.5 (GA)**; **TimesFM 3.0 is Preview**; multivariate `AI.FORECAST` is Preview. Usage is billed; 3.0 goes token-based from 2026-12-01.
- **Licensing:** 3.0 **weights** are `timesfm-non-commercial-license-v1.0` — no commercial self-hosting; commercial use must go through Google Cloud. Calling TimesFM simply "open source" is imprecise for 3.0.
- **Version math:** params and data must match. 1.0 = 200M / 100B / 512 context. 2.0 = 500M / 2048. 2.5 = 200M / ~15k. 3.0 = 330M / >1T / ~15k.

## Do not show

| Claim | Why |
|---|---|
| "It handles holiday spikes" | No holiday modelling in the paper, model cards, or BigQuery docs. v1–2.0 have no covariates at all; 3.0 only takes holidays if *you* pass them as a past-future covariate (and that path is Preview in BigQuery). — unverified, do not show |
| "ML.FORECAST with TimesFM" | Wrong function. TimesFM uses `AI.FORECAST`; `ML.FORECAST` is for ARIMA_PLUS. — false |
| "A 2048-point context window" (unqualified) | That's 2.0 only. v1 = 512, 2.5/3.0 ≈ 15k. — overstated/stale |
| "Beats state-of-the-art forecasting models" (unqualified) | Google says "comes close to"; Darts result was within significance, ETT tied PatchTST. — overstated |
| Any accuracy % (e.g. "30% better than ARIMA") | No such primary-source figure exists. — unverified, do not show |
| "Free / open for anything" | 3.0 weights are non-commercial. — false |
| "It's a Google product you can just use in Sheets" | Sheets path needs BigQuery behind it. — overstated |
