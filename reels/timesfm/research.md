# TimesFM — research for 40s reel

**Checked:** Monday 23 November 2026 (all live numbers read this day)
**Scope:** verify the six claims planned for the reel against primary sources only (paper, Google Research blog, GitHub API, Google Cloud + Workspace docs).

---

## Verdict at a glance

| # | Planned claim | Status |
|---|---|---|
| 1 | Pretrained time-series foundation model from Google Research | **True** |
| 2 | Decoder-only, patch-based, "next word prediction for numbers" | **True for v1/v2.x, needs one caveat for 3.0** |
| 3 | "Trained on billions of real-world data points" | **True, and we can be exact: 100B (v1) / >1T (3.0)** |
| 4 | Handles trends, weekly/seasonal cycles, holiday spikes | **Trends + seasonality: supported. Holiday spikes: NOT supported — drop it** |
| 5 | Works right inside BigQuery and Google Sheets | **Half true — see below. Two real corrections** |
| 6 | Repo stars / license / release / sizes / context | **Stale details in the brief; corrected** |

---

## 1. What it is — VERIFIED

Paper: Das, Kong, Sen, Zhou, *"A decoder-only foundation model for time-series forecasting"*, arXiv 2310.10688 (v1 Oct 2023, v4 Apr 2024), accepted at **ICML 2024** (confirmed in the Google Research blog update note, May 2024).

Repo description, verbatim: "TimesFM (Time Series Foundation Model) is a pretrained time-series foundation model developed by Google Research for time-series forecasting."

- https://arxiv.org/abs/2310.10688
- https://github.com/google-research/timesfm
- https://research.google/blog/a-decoder-only-foundation-model-for-time-series-forecasting/

---

## 2. The mechanism — VERIFIED, with one caveat

From the paper (§4 "Model Architecture"):

- **Patching.** "A patch of a time-series is a natural analogue for a token in language models." Nonlinear input data is cut into contiguous non-overlapping patches; each patch goes through a residual MLP block into `model_dim`, plus positional encoding.
- **Decoder-only.** "given a sequence of input patches, the model is optimized to predict the next patch as a function of all past patches." Causal (multi-head) self-attention — a token can only attend backwards.
- **Asymmetric patch sizes.** The paper's headline config: **input patch = 32 time points, output patch = 128 time points**. The output patch is deliberately longer than the input patch, so long horizons need fewer autoregressive steps (256→512 takes 2 generation steps, not 8).
- **Inference (§4 "Inference").** "auto-regressive decoding similar to large language models": predict 128 points → append them → predict the next 128.

So the "next-word prediction, but for numbers" framing is **literally what Google wrote** ("The task then is to forecast the (i+1)-th patch of time-points given the i-th output", blog). Safe to use.

**Caveat — TimesFM 3.0 broke the autoregressive loop.** The Aug 2026 blog says 3.0 uses "Contiguous Patch Masking" to produce the whole horizon in a **single forward pass**: "Previous versions of TimesFM generated forecasts one patch at a time… TimesFM-3 … generate the entire forecasting horizon in a single forward pass." Patches are still 32 steps (3.0 model card: "Context Patch Length: 32", "Forecast Horizon Patch Length: 64").

→ For the reel: "chops the line into patches of 32 numbers — like words — and predicts the next patch" is accurate. Do **not** say "generates one patch at a time" as a present-tense statement about the current model; that described v1–2.5.

---

## 3. Training data — VERIFIED, with a number conflict in the paper worth knowing

**Google Research blog (Feb 2 2024, updated May 8 2024), headline sentence:**
> "TimesFM is a forecasting model, pre-trained on a large time-series corpus of **100 billion real world time-points**"

and in the body: "the majority of which was search interest time-series data derived from Google Trends and pageviews from Wikipedia." Model size in the same post: **200M parameters**.

**Paper (v4):** "pretrained on real-world and synthetic datasets comprising **O(100B) timepoints**"; intro also says "pretraining data size (O(100B) timepoints)". Sources: Google Trends (~22k head queries, ~0.5B points), Wiki Pageviews (Jan 2012–Nov 2023), 3M synthetic series × 2048 points, plus M4/Electricity/Traffic/Weather/Favorita/LibCity.

**Discrepancy I found (be aware):** paper Table 1 lists raw wiki pageview counts that sum to >300B time points on their own, yet the paper's own claim is O(100B) used for pretraining. The table appears to report the raw corpus before the sampling/mixing actually used (80% real / 20% synthetic, max context 512). **Recommendation: quote Google's stated figure, not the table arithmetic.** "100 billion real-world time points" is the published, quotable number, and it attaches to **v1.0 / the 200M model**.

**Current model (TimesFM-3), Aug 31 2026 blog:**
> "TimesFM-3 has **330 million parameters** and is pre-trained on a real-world and synthetic time-series corpus comprising **more than 1 trillion time points**."

So: "billions" is true but understated for the shipped model. Either number is defensible if the version is named. Don't mix them ("100B" + "330M params" would be a version mismatch).

---

## 4. Trends / seasonality / holiday spikes — MIXED, one claim must go

**Supported (paper, Appendix A.9 "Illustrative Examples"), qualitative:**
- "TimesFM picks up the trend and seasonal components readily interpretable by humans, while ARIMA and (to a lesser extent) llmtime fail in some of the instances."
- Air Passengers: "correctly captures the amplitude increase with trend."
- Hourly traffic: "can correctly identify the seasonal peaks even in the presence of outliers in the context."

**Supported (quantitative, zero-shot):** on Monash, "TimesFM is the top model"; Darts — "within statistical significance of the best models"; ETT — "TimesFM and PatchTST are the best performing models". The honest framing is Google's own: zero-shot results come **close to** state-of-the-art supervised models trained per dataset — **not** "beats everything".

**NOT supported — holiday spikes.** I found no holiday handling anywhere in the paper, the model cards, or the BigQuery TimesFM docs:
- v1–2.0 are univariate, no covariates at all (paper A.1: "Currently the model is not pretrained with covariates").
- 2.5 added covariate support via XReg; 3.0 accepts **past-future covariates**, and the 3.0 blog uses "known future events like weather forecasts, promotions, and holidays" only as an *example of a covariate you supply yourself*.
- BigQuery `AI.FORECAST` docs mention no holiday modelling (that is ARIMA_PLUS's feature, a different model).

→ **Drop "holiday spikes"** unless reworded as "you can feed it next week's holidays as an input" (and then only for 3.0 / multivariate, which is Preview in BigQuery). Best replacement for a 40s reel: "trends and repeating weekly/yearly patterns."

---

## 5. BigQuery + Sheets — TWO REAL CORRECTIONS

### BigQuery — the function name in the brief is wrong
- The built-in model is used through **`AI.FORECAST`**, *not* `ML.FORECAST`. `ML.FORECAST` is for user-trained `ARIMA_PLUS` / `ARIMA_PLUS_XREG` models. The TimesFM docs page says exactly this: use `AI.FORECAST` for TimesFM, or create an ARIMA_PLUS model "and use it with the `ML.FORECAST` function instead."
- Related functions: `AI.DETECT_ANOMALIES`, `AI.EVALUATE`.
- **Launch stage:** default model is **TimesFM 2.5** (GA). **TimesFM 3.0 is Preview** in BigQuery ("`MODEL`: … Supported models include `TimesFM 2.5` and `TimesFM 3.0` (Preview)… The default value is `TimesFM 2.5`"). The multivariate path is also Preview. Note the README's Sept 2026 line about 3.0 "finishing rollout… supporting commercial and production uses" is about **licensing**, not GA status — the docs still say Preview.
- **Regions:** "The TimesFM model is available in all BigQuery supported regions" / "available in all supported BigQuery ML locations."
- **Cost:** billable (BQML prediction rate); TimesFM 3.0 moves to token-based pricing from 12/01/2026.
- Context window limits in BQ: TimesFM 2.5 → up to **15,360** points; TimesFM 3.0 → `n*32`, **max 2,048** (default 2048). Horizon: 2.5 up to 10,000, 3.0 up to 1,024. Minimum 3 data points.

Sources: https://docs.cloud.google.com/bigquery/docs/timesfm-model · https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/bigqueryml-syntax-ai-forecast

### Sheets — it is NOT a plain Sheets feature
- The actual product: **"Forecast data in Connected Sheets using BigQuery ML and TimesFM"**, Google Workspace Updates, **17 February 2026** (gradual rollout started 16 Feb 2026; Rapid + Scheduled Release).
- Path: create a **Connected Sheet** → connect to BigQuery → *Advanced analytics → Create a forecast*. Sheets then runs `AI.FORECAST` for you.
- **Requirements:** a BigQuery connection (GCP project, dataset, BQML permissions, billing). The help centre page leads with: "You might need additional GCP permission to use BigQueryML in Connected Sheets."
- **Availability:** "Available to all Google Workspace customers and users with personal Google accounts" — but only *with* a BigQuery connection. No admin control.
- **Stage:** launched (not Labs, not preview).
- **Regions:** no region restriction is stated in the Workspace post; the underlying model is limited to BigQuery-supported locations.
- There is no evidence of a standalone `=AI.FORECAST(...)` spreadsheet formula or a generic Sheets "AI function" for forecasting. Anything implying "just type a formula in Sheets" is wrong.

Sources: https://workspaceupdates.googleblog.com/2026/02/forecast-data-in-connected-sheets-BigQueryML-TimesFM.html · https://support.google.com/docs/answer/16923039

→ Reel-safe phrasing: **"it runs inside BigQuery with one SQL call — no training — and the same thing is wired into Connected Sheets."** Saying "right inside Google Sheets" without "connected to BigQuery" is the overstatement.

---

## 6. Repo, license, releases, sizes, context — ALL RE-CHECKED LIVE

Read from the GitHub API and Hugging Face API on **2026-11-23**:

- **Stars: 35,666** · forks 3,499 · watchers 226 · open issues 247 · repo created 2024-04-29 · last push 2026-11-13. (Confirmed twice: REST API `stargazers_count` and the repo page's `stargazerCount`.) → **re-check before posting; this moves.**
- **License — split, and this matters:**
  - Source code: **Apache-2.0**.
  - Weights **up to 2.5**: Apache-2.0.
  - **TimesFM 3.0 weights: `timesfm-non-commercial-license-v1.0`** — "restricted to non-commercial, non-production use. Commercial or production use of downloaded / self-hosted weights is **not permitted**."
  - Commercial use of 3.0 is allowed **only through Google Cloud services** (BigQuery ML etc., under Google Cloud ToS). The BigQuery docs confirm this explicitly.
- **Latest release: `v3.0.0` "TimesFM-3.0", published 2026-08-28** (notes: "New model weights and associated code: TimesFM-3.0"). Prior: v2.0.2 (2026-07-02), v2.0.1 (2026-06-11), v1.2.6 (2024-12-31), v1.2.1 (2024-10-18). PyPI `timesfm` = **3.0.2**.
- **Model sizes / context, by version:**

| Version | Params | Context | Notes |
|---|---|---|---|
| 1.0 (Apr 2024) | 200M | **512** | univariate, needs frequency flag; input patch 32 / output patch 128 |
| 2.0 (2025) | 500M | 2,048 | univariate |
| 2.5 (Sep 2025) | 200M | **up to 16k** (15,360 in BQ) | optional 30M quantile head; drops frequency flag; XReg covariates |
| 3.0 (Aug 2026) | **330M** (330,710,976 per safetensors) | up to 15,360 (BQ caps 2048) | native multivariate + covariates, single-pass decode |

  → The brief's "2048 context" is **2.0**, not current. "200M / 500M" are both real but neither is current.

Sources: https://api.github.com/repos/google-research/timesfm (+ `/releases`) · https://github.com/google-research/timesfm · https://huggingface.co/google/timesfm-3.0-pytorch · https://huggingface.co/google/timesfm-1.0-200m

---

## Claims that turned out false or overstated

1. **"ML.FORECAST / TimesFM"** — false. TimesFM is exposed as **`AI.FORECAST`**. `ML.FORECAST` belongs to ARIMA_PLUS. (Fix the SQL if it appears on screen.)
2. **"It works right inside Google Sheets"** — overstated. It is Connected Sheets → BigQuery → `AI.FORECAST`; needs a GCP project, dataset, permissions and billing. Launched Feb 2026, not Labs/preview — but not a formula either.
3. **"Handles holiday spikes"** — unsupported for the model as described in the paper; v1–2.0 have no covariates at all. Only 3.0 accepts holidays *if you pass them in*, and that path is Preview in BigQuery.
4. **"2048-token context"** — version error. v1 = 512, v2.0 = 2048, 2.5/3.0 ≈ 15k (3.0 capped at 2048 inside BigQuery).
5. **"Open source, free to use"** — half true. Code and weights ≤2.5 are Apache-2.0; **3.0 weights are non-commercial** unless used via Google Cloud.
6. **"100B data points" (if used for the current model)** — true for v1.0 only. Current model claims **>1 trillion**. Name the version or pick one number and stick to it.
7. Minor: "beats state-of-the-art forecasting models" — Google's own wording is "comes close to" / "within statistical significance" on some benchmarks. Keep it modest; the Monash win is the strongest single claim.

## Things I could not verify (do not show)
- Any specific accuracy % improvement for TimesFM over ARIMA on real business data — no such primary-source number exists.
- Any holiday-specific benchmark. None published.
- Whether TimesFM 3.0 is GA anywhere besides "Preview" in BigQuery docs — docs say Preview as of today.
