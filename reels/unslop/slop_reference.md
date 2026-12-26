# What an AI-made web screen looks like — 2026 reference

Purpose: a vocabulary file for rebuilding a **convincing fictional** AI-slop screen (dashboard + landing hero) for a video.
No project code, no third-party screenshots. Every hex below was read out of real CSS, not invented.

---

## Source inventory

| ID | Source | What it gave | Licence / status |
|---|---|---|---|
| **A1** | `examples/dashboard.html` — heydamir/unslop (raw HTML, read in full) | Dark dashboard: EmberAI | repo CC-BY-4.0, 20,406 stars at fetch |
| **A2** | `examples/hero.html` — heydamir/unslop | Dark marketing hero: EmberAI | same repo |
| **A3** | `examples/store.html` — heydamir/unslop | Dark RTL store dashboard: Souq AI ✨ | same repo |
| **B1** | `https://sider.ai` (live CSS fetched, 1.08 MB HTML) | Purple AI SaaS landing, light + dark sections | CSS verified |
| **B2** | `https://customgpt.ai` (live CSS fetched, 240 KB HTML) | Light enterprise AI page, AI gradients | CSS verified |
| **B3** | `https://agents.ml/` (live CSS fetched) | Minimal dark Show-HN page, rainbow gradient border | CSS verified; **4 patterns flagged present** in the public slop label file |
| **C1** | Adrian Krebs, *Scoring Show HN submissions for AI design patterns*, Apr 2026 + public dataset `dataset/labels.jsonl` | The 16-pattern rubric; 1,590 pages: **22% high (4+), 32% medium (2–3), 46% low (0–1)** | published, GitHub `AdrianKrebs/design-slop-cop` |
| **C2** | `killaislop.com` (yetone, 35-tell field guide) | The #1 colour tell, stated as hex pair `#6366f1 → #a855f7` | read in full |
| **C3** | Slopstrap / dev.to teardown (Nov 2026) | `--slop-indigo: #6366f1`, `--slop-bg: #030712`, `--slop-text-muted: #94a3b8`, gradient text `#ffffff → #c084fc → #38bdf8`, orbs `blur(110px)` | quoted secondhand; Slopstrap CSS itself returned 403 |
| **C4** | scanaislop code teardown (Nov 2026) | dead-slops verbatim: `linear-gradient(135deg, #7c3aed, #3b82f6)`, `.unused-blob { filter: blur(80px) }` | quoted secondhand |

Method note: A1–A3 and B1–B3 were fetched and parsed directly (hex frequency, gradient strings, shadow strings, radii, font stacks, visible headings). Corroborating guides (C) are cited as secondary. Anything I could not confirm is marked **[unverified]**.

---

## 1. Palette

### 1.1 The dark dashboard (A1 — EmberAI)

| Role | Value |
|---|---|
| Page gradient (behind the app frame) | `linear-gradient(to bottom, #5b34b8, #2e1872, #170d3d)` |
| App shell background | `#0d1131` |
| Sidebar background | `#140e33` |
| Sidebar right border | `#2c2470` |
| Sidebar hairline dividers | `#2f2672` |
| Search field fill / border | `#1f1850` / `#5b4bc4` |
| Muted label text (also body nav text) | `#968ee0` / `#d6d2ff` |
| Outer frame ring + shadow | `0 40px 110px rgba(76,29,149,.6), 0 0 0 1px rgba(167,139,250,.4)` |
| Chart bars | `#7c6cf0`, one highlighted bar `#c084fc` |
| Chart gridlines | `violet-500/30` = `rgba(139,92,246,.3)` |
| Success delta text | Tailwind `green-400` `#4ade80` |
| Ambient overlay (inside `main`) | `radial-gradient(70% 50% at 85% 0%, rgba(139,92,246,.4), transparent 70%), radial-gradient(60% 40% at 10% 100%, rgba(59,130,246,.25), transparent 70%)` |

**Gradient text** (the headline + every stat number):
```css
background: linear-gradient(135deg, #f0abfc 0%, #818cf8 100%);
background-clip: text; color: transparent;
```
Overridden per-use: logo `linear-gradient(135deg,#c4b5fd,#60a5fa)`, stat numbers `linear-gradient(135deg,#e9d5ff,#818cf8)`.

**Glow pill** (PRO badge, ⌘K, "New ✨", plan counts):
```css
background: linear-gradient(135deg, #a855f7 0%, #3b82f6 100%);
box-shadow: 0 0 12px rgba(168, 85, 247, 0.55);
```

**Logo tile**: `bg-gradient-to-br from-violet-500 to-blue-500` (`#8b5cf6 → #3b82f6`), `shadow-[0_0_18px_rgba(139,92,246,0.7)]`, 32×32, radius 12px.
**Active nav item**: `#7c3aed → #2563eb`, `shadow-[0_8px_24px_rgba(124,58,237,0.55)]`.
**Badge in nav** (Inbox "12"): `linear-gradient(to right, rose-500, pink-500)` = `#f43f5e → #ec4899`.

### 1.2 The dark marketing hero (A2 — EmberAI)

| Role | Value |
|---|---|
| Body gradient | `linear-gradient(to bottom, #2a1470, #1a0e4a, #0d0828)` |
| Fixed ambient wash | `radial-gradient(40% 45% at 50% 18%, rgba(168,85,247,.55), transparent 70%), radial-gradient(30% 40% at 12% 55%, rgba(236,72,153,.35), transparent 70%), radial-gradient(30% 40% at 88% 50%, rgba(59,130,246,.4), transparent 70%)` |
| Grid overlay | 1px lines `rgba(196,181,253,.12)`, `background-size: 64px 64px`, masked `radial-gradient(60% 55% at 50% 30%, #000, transparent 100%)` |
| Primary CTA | `linear-gradient(135deg,#8b5cf6,#3b82f6)`, `box-shadow: 0 0 28px rgba(139,92,246,.6), inset 0 1px 0 rgba(255,255,255,.3)` |
| Glass surface | `rgba(255,255,255,.08)` + `1px solid rgba(167,139,250,.45)` + `backdrop-filter: blur(12px)` |
| Badge pill shadow | `0 0 24px rgba(139,92,246,.45)` |
| Body copy | `violet-200` `#ddd6fe` |
| Fake avatars (5×32px, `-space-x-2`, `border-2 #1a0e4a`) | `#f472b6`, `#a78bfa`, `#60a5fa`, `#34d399`, `#fbbf24` |

### 1.3 The RTL store (A3 — Souq AI)

| Role | Value |
|---|---|
| Body | `radial-gradient(120% 80% at 0% 0%, #312e81 0%, #1e1b4b 40%, #0b0a1a 100%)` |
| 3-stop gradient text | `linear-gradient(135deg, #f9a8d4 0%, #c084fc 50%, #818cf8 100%)` |
| CTA | `linear-gradient(135deg,#ec4899,#8b5cf6)`, `box-shadow: 0 0 26px rgba(236,72,153,.55), inset 0 1px 0 rgba(255,255,255,.3)` |
| Glass card | `rgba(255,255,255,.06)` + `1px solid rgba(192,132,252,.4)` + `blur(12px)` + `0 0 40px rgba(139,92,246,.15)` |
| Chart bar | `linear-gradient(180deg,#f472b6,#8b5cf6)`, `0 0 16px rgba(236,72,153,.6)` |
| Muted label | `fuchsia-300/70` ≈ `#f0abfc` @ 70%, `violet-300` `#c4b5fd`, `violet-200` `#ddd6fe` |
| Positive / negative | `emerald-300` `#6ee7b7` / `rose-300` `#fda4af` |

### 1.4 Real-site confirmations (B)

**Sider.ai** (dark AI SaaS): brand `#6128ff` (30 occurrences), `#8a57ea` (22), hover ramp `#7450ff`, `#6a3fff`, `#561bef`; near-black `#0c0d19` / `#151622`; light section `#f6f6f8`; support colours `#20b082`, `#e55649`.
Gradients, verbatim:
```
linear-gradient(110deg,#8a59fa,#6128ff)
linear-gradient(135deg,#6c5ce7,#a78bfa)
linear-gradient(120deg,#8cd5b4 9.84%,#adc6ff 31.25%,#6128ff 90.78%)
linear-gradient(144deg,#ffe9be .62%,#edf0ff 41.03%,#bac8ff 75.27%,#bba3ff 98.2%)
linear-gradient(174deg,#1a4fa6 28.13%,#50f 76.78%)
```
**The single best "neon ring" in the set** — four coloured shadows, one per corner:
```
box-shadow: 3px 3px 20px #926fff66, -3px 3px 20px #6c89ff66,
           -3px -3px 20px #6baeff66, 3px -3px 20px #ffc14a66
```

**CustomGPT.ai** (light page, AI gradients): `#7a00df`, `#4721fb`, `#ab1dfe`, ink `#16152A`, card shadow `0 8px 24px #12121240`.
```
linear-gradient(135deg,#34e2e4,#4721fb 50%,#ab1dfe)   /* the canonical cyan→indigo→violet */
linear-gradient(135deg,#330968,#31cdcf)
linear-gradient(135deg,#020381,#2874fc)
linear-gradient(115deg,#3a7eec,#641859)                /* blue → magenta */
linear-gradient(135deg,rgb(6,147,227) 0%,rgb(155,81,224) 100%)
```

**agents.ml** (dark, 4/16 on the public slop score): bg `#09090b`, rainbow border/text:
```
linear-gradient(135deg,#4ade80,#facc15,#f97316,#ef4444,#a855f7,#3b82f6)
linear-gradient(135deg,#7c3aed 0%,#c084fc 15%,#f472b6 30%,#fb923c 45%,
                #fbbf24 55%,#f9a8d4 65%,#a78bfa 75%,#60a5fa 90%,#7c3aed 100%)
```

### 1.5 The canonical hex set (memorise this six)

`#6366f1` indigo-500 · `#8b5cf6` violet-500 · `#a855f7` purple-500 · `#c084fc` purple-400 · `#f0abfc` fuchsia-300 · `#3b82f6` blue-500
Dark: `#030712` / `#09090b` / `#0a0c33` / `#0d1131`. Text: `#94a3b8` / `#968ee0` / `#d6d2ff`.

> C2 states the tell as the pair **`#6366f1 → #a855f7`** at 135°. C1's rubric names it "VibeCode Purple". Both A and B land inside that same hue band.

---

## 2. Component recipes

### 2.1 Glass card with an inner light ring (A1, verbatim)
```css
.glass-card {
  background:
    radial-gradient(120% 90% at 0% 0%, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 60%),
    linear-gradient(115deg, #2b1f6e 0%, #1f2269 48%, #122666 100%);
  border: 1px solid rgba(167, 139, 250, 0.5);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    0 14px 34px rgba(124, 58, 237, 0.42);
}
```
Note the construction: a top-left white sheen **on top of** a two-stop blue-violet surface, then a violet hairline, then a coloured drop shadow. Nothing here is a flat colour.

### 2.2 Frosted pane (A2)
```css
background: rgba(255,255,255,.08); border: 1px solid rgba(167,139,250,.45); backdrop-filter: blur(12px);
```
Live-site variants measured: `blur(6px)`, `blur(10px) saturate(130%)`, `blur(15px)`, `blur(16px) saturate(140%)`, `blur(18px) saturate(136%) contrast(1.02)`, `blur(24px) saturate(138%)`, `blur(28px)`.
C3 quotes the framework default as `backdrop-filter: blur(16px)` + `rgba(255,255,255,.1)` border.

### 2.3 Gradient border / gradient-filled card (B1, B3)
- Two-layer trick (B3): background = `linear-gradient(var(--surface),var(--surface)), linear-gradient(<rainbow>)` — the solid fill covers the middle and leaves a 1–2px rainbow rim.
- Conic/rotating version (B1, verbatim): `linear-gradient(135deg,#ff4c00,#ffb800,#ff6b4a,#ff4c00) 0 0/300% 300%` on an animated background-position.
- Border-only variant seen in the wild: `linear-gradient(135deg,rgb(6,147,227) 0%,rgb(155,81,224) 100%)` (B2).

### 2.4 Neon ring / coloured glow ring (B1)
Four offset shadows, one per quadrant, each a different hue at 40% alpha — `#926fff66`, `#6c89ff66`, `#6baeff66`, `#ffc14a66`, all `20px` blur. Reads as a lit rim rather than a shadow.

### 2.5 Radial blob / spotlight (A2)
3 stacked radials, all `transparent 70%`, sized in `%` of the viewport, positioned at 50%/18%, 12%/55%, 88%/50%; alphas .55 / .35 / .4. Plus a masked 64px grid overlay. C3's framework version: four orbs (purple, cyan, pink, emerald) at `blur(110px)`.

### 2.6 Sparkle badge / eyebrow pill (A2)
```html
<a class="glass animate-pulse rounded-full px-[18px] py-[7px] text-[14px] font-semibold
          text-violet-100 shadow-[0_0_24px_rgba(139,92,246,0.45)]">✨ Introducing EmberAI 2.0 →</a>
```
Height ≈ 32px, full pill, sitting ~46px above an 80px H1. `animate-pulse` on a marketing badge is the extra tell (B2 also pulses its primary button).

### 2.7 Emoji stat label + emoji as the data (A1)
```html
<p class="text-[11.5px] font-bold tracking-[0.1em] text-[#d6d2ff]">💰 PAID THIS MONTH</p>
<p class="... text-[32px] font-extrabold">$48,210</p>
<p class="... text-[13px] font-bold text-green-400">🔥 +12%!!</p>
<span class="absolute bottom-5 right-1.5 text-[54px] drop-shadow-[0_0_14px_rgba(168,85,247,0.8)]">💳</span>
```
Note: a 54px emoji floated in the corner of a 123px card, with a purple drop-shadow. Emoji set actually used across A1–A3: ✨ 🏠 📥 🚀 👥 💸 📊 💳 🏢 💼 ⚡ 🌱 🎁 🔔 🔍 🛍️ 📦 🛒 ⚙️ 🤖 💰 🎯 🏆 ☕ 🫖 ⚖️ 🥛 🧾 ✅ 🚚 ❌ 🔥 😍 😬 👋 ▶️ ⭐.

### 2.8 The chart that carries no data (A1, A3)
- **Type:** vertical bar chart, 7 bars, weekday labels, 0/25/50/75% gridlines, no y-axis values, no tooltip, no series legend.
- **Bars:** 40px wide, `border-radius: 20px` (pill-capped), fill `#7c6cf0`, one bar `#c084fc` as "the highlight", shadow `inset 0 1px 0 rgba(255,255,255,.35), 0 0 22px rgba(139,92,246,.55)`.
- **Gap:** `gap-4` = 16px between bars; heights hardcoded: 120, 172, 133, 225, 161, 97, 143 px.
- **A3 variant:** percentage heights (`45% 62% 38% 71% 55% 88% 96%`), `bg-linear-gradient(180deg,#f472b6,#8b5cf6)`, `rounded-full`, each bar glowing pink.
- **[unverified]** No rainbow/multi-series chart appears in any source. The rainbow shows up in gradient borders and gradient text instead — do not invent a rainbow pie chart and call it sourced.

### 2.9 Gradient logo mark (A1, A2, A3)
32–40px rounded square (`12px` / `16px` radius), `linear-gradient(to bottom right, violet-500, blue-500)`, one emoji centred inside at 15–20px, plus `0 0 18px rgba(139,92,246,.7)`. Wordmark beside it is gradient-clipped, `19–22px`, `font-extrabold`.
This is the "AI startup logo": a rounded square, a gradient, a sparkle 🛍️/✨, and a clipped-gradient name. C2 lists the model-drawn blob/rounded-square-with-a-face as its own tell.

### 2.10 "Trusted by" / "Loved by" strip
- **A2 (built):** 5 overlapping 32px colour circles, `-space-x-2`, `border-2 #1a0e4a`, then `⭐⭐⭐⭐⭐ Loved by 10,000+ teams worldwide!` at 15px/500 `#ddd6fe`.
- **B2 (live):** `Trusted by 10,000+ organizations worldwide`, followed by a logo marquee — the fade mask is in the CSS: `linear-gradient(to right, transparent 0, #000 var(--cgpt-marquee-fade), #000 calc(100% - var(--cgpt-marquee-fade)), transparent 100%)`.
- **B1 (live):** `Trusted by 10M+ Users Worldwide`.
- No source shows the logos themselves being real customers; C1 explicitly scores "logo wall" and "invented stat row" as patterns.

### 2.11 3D / glossy blob hero (A2)
`<img src="assets/blob.webp" class="float mt-[38px] w-[640px] mix-blend-screen" />` — 1600×1194 webp, 46.7 KB, on pure black.
The image itself (I opened it): an **iridescent liquid-chrome blob** — magenta core → violet rim → electric-blue highlights, glassy specular streaks, a magenta backlight halo, and several four-point sparkles scattered around it. No product, no screenshot, no data.
Animation: `@keyframes float { 0%,100% { translateY(0) } 50% { translateY(-18px) } }`, `6s ease-in-out infinite`, composited with `mix-blend-screen` so the black plate disappears into the dark page.

### 2.12 The other components in the same 3 files
- **Sidebar** (A1) 272px fixed, `pl-[10px] pr-[22px] pt-2.5`, emoji nav icons at 12px (`text-xs`), active row h-46px.
- **Stat card** (A1) 316×123px, `rounded-3xl` (24px), `p-3` (12px).
- **Chart card** (A1) 660×392px, same radius, same 12px padding.
- **Header bar** (A2) `max-w-[1180px]`, `rounded-full`, `mt-[22px]`, `px-[26px] py-[13px]`, glass.
- **RTL sidebar** (A3) 248px, `m-3`, `rounded-3xl`, `p-5` (20px), plus a nested `glass` upsell card pinned with `mt-auto`.

---

## 3. Copy tells — 12 strings, verbatim

| # | String (exact) | Source |
|---|---|---|
| 1 | `Welcome back, Damir! 👋` | A1, dashboard H1 |
| 2 | `Supercharge Your Invoicing With AI ✨` | A2, hero H1 (gradient-clipped) |
| 3 | `The all-in-one AI-powered platform that seamlessly automates your entire billing workflow. Get paid 10x faster! 💸` | A2, hero subline |
| 4 | `✨ Introducing EmberAI 2.0 →` | A2, eyebrow pill |
| 5 | `Get Started Free 🚀` | A2, primary CTA |
| 6 | `▶️ Watch Demo` | A2, secondary CTA |
| 7 | `⭐⭐⭐⭐⭐ Loved by 10,000+ teams worldwide!` | A2, proof strip |
| 8 | `💰 PAID THIS MONTH` … `🔥 +12%!!` | A1, stat card label + delta |
| 9 | `🚀 +4.2% this month!!` | A1, revenue card |
| 10 | `Search anything...` | A1, sidebar search placeholder |
| 11 | `Trusted by 10,000+ organizations worldwide` / `Launch in 2 streamlined steps` | B2, live page |
| 12 | `Where AI agents live` / `Every page is an API` / `Your agent needs a homepage` | B3, live page (note: not slop copy — the *design* is generic, the words are specific; useful contrast) |

Also verbatim, RTL file (A3): `صباح الخير يا سارة! 👋`, `متجرك يحقق أداءً مذهلاً اليوم, استمري!!`, `🚀 جرّب الذكاء الاصطناعي!`, `ضاعف مبيعاتك 10x بضغطة زر واحدة 🤖`, `NEW ✨`, `LAST 7 DAYS`, `REVENUE · الإيرادات`.

**The grammar of the tell** (C2, C3, and visible in A):
exclamation stacking (`!!`), emoji clause-final (`...with AI ✨`), number-multiplier (`10x`, `10,000+`), "all-in-one", "seamless(ly)", "supercharge", "unlock", "effortless", "your entire X", and a CTA that is a vibe not an action (`Get Started Free 🚀` vs "Start a 14-day trial").
C2's copy section: "It's not just X — it's Y", "Say goodbye to X", three-word triads, em-dash triplets.
C3's Slopstrap hero, quoted: "It's not just a CSS framework — it's a load-bearing accelerant".

---

## 4. Type and spacing tells

### 4.1 Fonts, exactly
- A1, A2: `font-family: "Inter", sans-serif;`, Google Fonts `Inter:wght@400;500;600;700;800`. Nothing else.
- A3: `"Tajawal"` at `wght@400;500;700;800;900` — same layout, swapped face.
- B1: `Inter, sans-serif` (46 declarations) + `DM Sans, sans-serif` (34).
- B3: `var(--sans)` + `var(--mono)`, body `#09090b`.
- Second-wave (measured on rtrvr.ai, for contrast): `GeistSans` + `Fraunces` + `switzer` — the 2026 "cured" look is already a new uniform (C2's tells 33–35).
- Weights used: 400, 500, 600, 700, **800**, and 900 on the RTL file. Every heading is 700–800. There is no 300 anywhere.

### 4.2 The size scale that reads as arbitrary
Distinct px sizes in A1–A3: **10, 10.5, 11, 11.5, 12, 13, 14, 14.5, 15, 19, 20, 21, 22, 30, 32, 35, 54, 80**.
- Dashboard H1 35px, stat numbers 32px and 30px, card labels 11.5px, sidebar nav 14.5px, badges 10.5px.
- Hero H1 80px/88px (lh 1.1), `font-extrabold`, `tracking-[-0.02em]`; body 21px/33px (lh 1.57); nav 15px; badge 14px.
- The 0.5px steps (10.5, 11.5, 14.5) are the fingerprint: a designer picks 11/12/14; a model interpolates.
- C2's flat-hierarchy tell: "whole UI between 14 and 18px" — A1 escapes it only because of the 32/35px numbers.

### 4.3 Uppercase, tracked labels (every single one)
`tracking-[0.08em]` (Mon–Sun), `tracking-[0.1em]` (stat labels), `tracking-[0.14em]` (NAVIGATION, 💳 PLANS), `tracking-[0.2em]` (table head), `tracking-[0.25em]` (stat labels, "LAST 7 DAYS"), `tracking-[0.3em]` (MENU · القائمة), `tracking-wide`/`tracking-wider` on headings.
Six different tracking values in three screens — the "we have a system" look with no system.

### 4.4 Radius inventory (why nothing nests)
`14px` (app frame), `12px` (logo, nav rows, icon tiles), `16px` (RTL logo), `20px` (bar caps), `24px` (`rounded-3xl` cards), `9999px` (every pill, badge, search, CTA, avatar, bar).
Same value reused on parent and child → C2's "corners that don't nest": inner should be `outer − padding`.
Live counts (B1): 8px ×21, 12px ×16, 16px ×15, 4px ×13, 9999px ×12, 24px ×11, 20px ×7, 3px ×6, 10px ×4, 6px ×4. **Ten radii on one site.**

### 4.5 The spacing values that make it feel uneven
Verbatim from A1/A2/A3: `mt-[26px]`, `mt-[22px]`, `mt-[30px]`, `mt-[46px]`, `mt-[58px]`, `mt-[41px]`, `mt-[27px]`, `mt-[38px]`, `mt-11` (44), `mt-7` (28), `mt-3.5` (14), `mt-px`, `mt-0.5` (2), `ml-[7px]`, `ml-[5px]`, `ml-[9px]`, `ml-1`, `ml-1.5`, `ml-2`, `pl-[10px]`, `pr-[22px]`, `pt-2.5`, `pl-[7px]`, `pr-[13px]`, `px-[26px] py-[13px]`, `px-[34px] py-[19px]`, `px-[18px] py-[7px]`, `px-[22px] py-[11px]`, `px-[30px] py-[19px]`, `gap-[31px]`, `gap-[17px]`, `gap-[19px]`, `gap-[9px]`, `gap-4`.
Off-grid values in use: **2, 5, 7, 9, 10, 11, 13, 14, 17, 18, 19, 22, 26, 27, 30, 31, 34, 38, 41, 44, 46, 58**. That list *is* the tell: a 4px grid never produces 7, 13, 17, 26, 31, 34, 41, 58.
Fixed heights in the same file: `h-[46px]`, `h-[30px]`, `h-8`, `h-10`, `h-[31px]`, `h-11`, `h-[42px]`, `h-7`, `h-[38px]`, `h-[34px]`, `h-[123px]`, `h-[392px]`, `h-[900px]`.

### 4.6 Motion tells (all three files)
- `transition-all duration-300` on every card and nav row (not `transition-colors`).
- `hover:scale-[1.02]` (cards), `hover:scale-105` (RTL nav), `hover:scale-110` (hero CTAs).
- `animate-pulse` on a marketing badge and on a "new order" button — decoration, not loading.
- `float` 6s ease-in-out on the hero blob.
- C2's note: animating all properties is "the absence of deciding which one means something".

---

## 5. What a regular person clocks first — ranked

1. **The whole page is purple.** Not one purple element — the background, the cards, the text gradient, the shadows and the chart are all in the same indigo→violet band. A non-designer says "AI app" before reading a word. (A1/A2/A3 entire palettes; C1 "VibeCode Purple"; C2 `#6366f1 → #a855f7`.)
2. **Emoji doing the job of an icon set.** 🏠📥🚀👥💸 in a sidebar, 💳 at 54px inside a KPI card, ✨ in the logo, 🚀 on the CTA. Different stroke weights, different colours, different baselines; instantly "not designed". (A1 nav, A2 CTA, A3 menu; C2 tell 15, C1 rubric "sidebar with emoji icons".)
3. **Gradient-clipped headline text.** Pink→indigo letters at 80px with a sparkle after them. This is the single most-recognised tell in every guide I read (Slopstrap's CSS literally comments "The #1 AI Tell!"). (A2 H1; A1 H1 and every number; A3.)
4. **Everything glows and floats.** Glass cards with a 1px violet rim, a coloured drop shadow *and* an inner white top-light, sitting on blurred radial blobs, lifting 2% on hover. The screen has no flat surface anywhere. (A1 `.glass-card`, A2 `.glass`, A3 `.glass`; C3 orbs.)
5. **Over-claimed proof with double punctuation.** `⭐⭐⭐⭐⭐ Loved by 10,000+ teams worldwide!`, `+12%!!`, `+4.2% this month!!`, `Trusted by 10,000+ organizations worldwide`, `10M+ Users Worldwide`. Round numbers, five stars, two exclamation marks — the credibility tell lands in the same second as the colour. (A1, A2, B1, B2; C1 "stat banner row" + C2 tell 29.)

Runner-up worth staging because it is so visible in motion: **the fake window** — a 900px app frame with a 14px radius and a 110px purple shadow floating on a gradient page, i.e. a product screenshot that is itself the hero image.

---

## 6. Design brief — fictional `vibe.app`

Fifteen lines. Nothing here names a real company, product or person. Every number is from §1–§4.

1. **Canvas** — 1440×900 desktop. Page `linear-gradient(180deg, #2a1470 0%, #1a0e4a 55%, #0d0828 100%)`; three fixed radials (`rgba(168,85,247,.55)` top-centre, `rgba(236,72,153,.35)` left, `rgba(59,130,246,.40)` right), each fading by 70%; a 64px grid at `rgba(196,181,253,.12)` masked to the top third.
2. **Frame** — a 1000×820 "app window" centred, `border-radius: 14px`, `box-shadow: 0 40px 110px rgba(76,29,149,.6), 0 0 0 1px rgba(167,139,250,.4)` — the product shot is the hero.
3. **Sidebar** — 272px, `#140e33`, right border `#2c2470`, `padding: 8px 22px 0 10px` (top 8 / right 22 / bottom 0 / left 10); logo = 32px tile, `linear-gradient(135deg,#8b5cf6,#3b82f6)`, `0 0 18px rgba(139,92,246,.7)`, sparkle emoji inside; wordmark `vibe.app` 19px/800, clipped `135deg #c4b5fd → #60a5fa`.
4. **Sidebar nav** — six rows, emoji icon + 14.5px/600 label in `#d6d2ff`; active row `#7c3aed → #2563eb` with `0 8px 24px rgba(124,58,237,.55)`; one row carries a `#f43f5e → #ec4899` count pill reading `12`; one carries a glowing `New ✨` pill.
5. **Sidebar labels** — `NAVIGATION` and `💳 WORKSPACE`, 11px/700, `tracking: 0.14em`, `#968ee0`, 22px above each group, hairline `#2f2672` between.
6. **Greeting** — H1 `Welcome back, Alex! 👋` at 35px/800, gradient-clipped `135deg #f0abfc → #818cf8`. Directly beneath, one 13px line of nothing: `Your workspace is having a great week, keep going!!`
7. **KPI row** — two cards 316×123, `radius 24px`, `padding 12px`, `margin-top 44px`, `gap 26px`; the `.glass-card` recipe from §2.1 verbatim. Label `💰 REVENUE THIS MONTH` 11.5px/700 `tracking .1em`; value `$48,210` 32px/800 clipped `135deg #e9d5ff → #818cf8`; delta `🔥 +12%!!` 13px/700 `#4ade80`; a 54px 💳 floated bottom-right with `drop-shadow(0 0 14px rgba(168,85,247,.8))`.
8. **Second KPI** — `⚠️ OVERDUE` / `07` / `😬 3 less!!` in the same card, so the good news and the bad news wear identical costumes.
9. **Chart card** — 660×392, same glass, `📈 REVENUE`, value `$124,860.40` 30px clipped, sub `🚀 +4.2% this month!!`; seven 40px bars, `border-radius: 20px`, `#7c6cf0` with one `#c084fc`, `box-shadow: inset 0 1px 0 rgba(255,255,255,.35), 0 0 22px rgba(139,92,246,.55)`, heights 120/172/133/225/161/97/143, `gap 16px`, 0/25/50/75% hairlines at `rgba(139,92,246,.3)`, weekday labels 11px/700 `tracking .08em`.
10. **Chart honesty** — no y-axis numbers, no tooltip, no legend, no units. The bars are decoration; that is the point.
11. **Right rail** — one stacked column of three pills: `✨ Ask AI`, `⚡ Upgrade to Pro`, `📥 Invite team →`, all `rounded-full`, all `linear-gradient(135deg,#a855f7,#3b82f6)`, all `0 0 12px rgba(168,85,247,.55)`.
12. **Landing hero (separate shot)** — `max-w 1180`, glass header pill `mt 22px px 26px py 13px`; eyebrow `✨ vibe.app 2.0 →` 14px with `animate-pulse` and `0 0 24px rgba(139,92,246,.45)`; H1 `Supercharge Your Workflow With AI ✨` 80px/88px 800 `-0.02em`, gradient-clipped; sub 21px/33px `#ddd6fe`; CTAs `Get Started Free 🚀` (glow button, `0 0 28px rgba(139,92,246,.6)`, `hover:scale-110`) and `▶️ Watch Demo` (glass).
13. **Proof strip** — five overlapping 32px circles in `#f472b6 #a78bfa #60a5fa #34d399 #fbbf24`, then `⭐⭐⭐⭐⭐ Loved by 10,000+ teams worldwide!` 15px/500 — plus, if a logo wall is needed, a marquee with a 40px transparent→black edge mask and six invented wordmarks.
14. **Hero object** — 640px wide glossy blob, magenta→violet→blue iridescent chrome with 4-point sparkles, `mix-blend-screen`, floating `translateY(-18px)` over 6s. No product screenshot. 38px below the CTA row, centred.
15. **Constraints** — Inter only (400–800); radii limited to `{12, 14, 20, 24, 9999}`; twelve off-grid spacing values from §4.5; `transition-all 300ms` + `hover:scale-[1.02]` on every card; emoji in every heading, label and CTA; zero flat surfaces; zero specific claims; two `!!` per positive number.

---

## 7. Verification notes

**Verified directly (fetched, parsed):** all hexes, gradients, shadows, radii, font stacks, sizes and spacing in §1.1–1.3, §2.1–2.12, §4.1–4.6 (A1–A3 raw HTML/CSS); B1, B2, B3 hexes and gradient strings; the slop dataset counts (192 labelled rows in the public file; the 1,590-page / 22-32-46 split is from Krebs' write-up); unslop repo licence CC-BY-4.0 and 20,406 stars; blob.webp 1600×1194, 46.7 KB, visually inspected.

**Secondary only (quoted, not re-fetched):** Slopstrap's CSS tokens `#6366f1`, `#030712`, `#94a3b8`, `#ffffff→#c084fc→#38bdf8`, `blur(110px)` — slopstrap.mikelacher.com returned **403** to every request. `linear-gradient(135deg,#7c3aed,#3b82f6)` and `blur(80px)` are from scanaislop's published code teardown, not from a live page.

**Could not verify:** a real "rainbow chart" — no source has one (see §2.8). The logo-wall *images* on B2 (only the marquee container and mask are confirmed). Whether any named site has been publicly *accused* of being AI-made — B1–B3 are real public pages that carry the patterns and, in B3's case, the dataset score; treat "people call it AI slop" as a genre claim, not a documented accusation against those companies.

**Deliberate omissions:** no screenshots of third-party sites, no copied markup beyond short CSS/copy quotes needed to specify a recipe.
