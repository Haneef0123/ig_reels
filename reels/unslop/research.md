# unslop — research

All checked **2026-11-23**. Primary sources only: GitHub API, README, LICENSE, `skills/unslop/SKILL.md`, `references/*.md`, `examples/*`, `scripts/story.mjs`.

Repo: https://github.com/heydamir/unslop

---

## 1. Identity

| | |
|---|---|
| Full name | `heydamir/unslop` |
| Spelling | **unslop** — one word, lowercase, no hyphen, no capital. The repo name, the plugin name, the skill name and the `/unslop` command are all this exact spelling. |
| Creator | **Damir Sokolovsky**, X handle **@heydamir**. Started the "Unslopping series" on X. |
| Pronunciation | **Not stated anywhere in the repo.** The word is "un-" + "slop" → *un-SLOP* /ˌʌnˈslɒp/. Treat any explicit pronunciation line as **unverified**; safest on-screen/voice framing is just "unslop". |
| One-line description (GitHub API `description`) | "A Claude skill that turns vibecoded, AI-looking UI into a designed interface" |
| README opening line | "unslop is a skill for Claude Code, Codex and Google Antigravity that turns vibecoded, AI-looking UI into a designed interface with its own character." |
| Site | https://heydamir.design/unslop |

Note the scope has widened since the launch framing: the API description still says "A Claude skill", but the README and SKILL.md front-matter cover Claude Code **and** Codex **and** Google Antigravity.

---

## 2. Numbers (GitHub API, 2026-11-23)

```
GET https://api.github.com/repos/heydamir/unslop
full_name        heydamir/unslop
stargazers_count 20373
forks_count      1246
subscribers      28
open_issues      12
license          CC-BY-4.0 (Creative Commons Attribution 4.0 International)
created_at       2026-10-29T15:41:21Z
pushed_at        2026-11-15T00:55:20Z
default_branch   main
size             2340 KB
```

- **20,373 stars** and **1,246 forks** on 2026-11-23 (≈ 20.4k, matching the brief).
- Repo is ~3.5 weeks old at time of checking (created 2026-10-29).
- Last push 2026-11-15 — about 8 days before this research.
- Tree has 39 entries: README, LICENSE, CITATION.cff, `.claude-plugin/`, `examples/`, `skills/unslop/` (SKILL.md + agents/ + references/ + scripts/), `test/`.

**Do not reuse 13,000.** That figure is stale by roughly 7,000 stars.

---

## 3. Licence and money

**Licence: CC BY 4.0.** Confirmed three ways:
1. GitHub API licence object → `cc-by-4.0`, "Creative Commons Attribution 4.0 International".
2. `LICENSE` file begins "Attribution 4.0 International … Creative Commons Corporation".
3. `plugin.json`, `CITATION.cff` and the SKILL.md front-matter all declare `CC-BY-4.0`.

README, verbatim:

> [CC BY 4.0](LICENSE). Use it, change it and share it, including commercially, as long as you credit Damir Sokolovsky ([@heydamir](https://x.com/heydamir)) and link back to this repository.

SKILL.md adds that the story video carries a small `unslop by @heydamir` credit "as the license asks".

**Is it free?** The skill itself is free — free to use, change and share, including commercially, with attribution. There are two paid things *adjacent* to it, neither required to run the skill:

1. **Done-for-you design (human service).** README, "Hire the unslopper":
   > Would rather have a designer do it? Damir unslops one key screen in 3 days, built in your stack, at [heydamir.design/unslop](https://heydamir.design/unslop).
   No price is stated in the repo — **price unverified**.
2. **Optional image generation.** Only for the Visuals pass, only when the user wants a generated scene/object, and only with a connected image tool: "fal, Replicate, OpenAI images or Higgsfield", connected as an MCP server. README: "it shows the prompt and asks before every paid generation." Dashboards and apps "rarely need one."

So: free skill, paid human service, optional paid image API calls with an explicit confirm step.

---

## 4. Install (verbatim from README)

### Claude Code — plugin, every project

```bash
claude plugin install unslop --marketplace heydamir/unslop
```

### Older Claude Code without `--marketplace` — two steps

```bash
claude plugin marketplace add heydamir/unslop
claude plugin install unslop@heydamir
```

### Single project / team

Run the install from that project's root and add `--scope local`.

```bash
claude plugin marketplace add heydamir/unslop
claude plugin install unslop@heydamir --scope project
```

Then commit `.claude/settings.json`; each teammate runs the second line once.

Then: "start a new Claude Code session, or run `/reload-plugins`". Update with `claude plugin update unslop@heydamir`.

Caveat in README: if you previously copied unslop into `~/.claude/skills/` or `.claude/skills/`, delete that copy or `/unslop` keeps running the old one.

### Codex

```
$skill-installer install https://github.com/heydamir/unslop/tree/main/skills/unslop
```

Or by hand:

```bash
git clone https://github.com/heydamir/unslop
mkdir -p ~/.agents/skills && cp -r unslop/skills/unslop ~/.agents/skills/
```

(`.agents/skills/` inside a single project also works.)

### Google Antigravity

```bash
git clone https://github.com/heydamir/unslop
mkdir -p ~/.gemini/config/skills && cp -r unslop/skills/unslop ~/.gemini/config/skills/
```

### Prerequisites for link snapshots / story videos

```bash
npm install -D playwright
npx playwright install chromium
```

Story videos also need **ffmpeg on your PATH**.

### Invoking it

- Claude Code: `/unslop`, or `/unslop:unslop` if another skill already owns the name.
- Codex: `$unslop`.
- Or plain language — "the agent picks the skill up by itself."

README examples:

```
/unslop this dashboard
/unslop the hero of https://example.com
/unslop my landing page and make the story video so I can post it
```

---

## 5. What the skill actually does (repo's own words)

README "What it does":

- **Audit.** "Lists every sign of slop with where it lives."
- **Direction.** "Character, world, the one or two moments that carry the color, and a signature detail, all taken from your product."
- **Passes.** "Spacing, color, icons, copy, type, layout, details, visuals and motion, in that order."
- **Visuals.** "Shows your product instead of a glossy blob." Optional generation via fal / Replicate / OpenAI images / Higgsfield.
- **Story video.** "A square video under 10 seconds of your screen unslopping itself, ready to post. It needs Playwright and ffmpeg."

SKILL.md's framing sentence:

> Removing slop is only half the job. A screen that is clean but could belong to any product is the next template. Every run ends with a screen that only this product could have.

And:

> The difference between slop and craft is where the richness goes. Slop spreads color and effects over the chrome, the backgrounds, buttons, borders and labels. Craft keeps the chrome quiet and puts the richness into one or two moments of content that people remember.

### The run, step by step (SKILL.md "Run it")

1. **Look at the screen** — find the rendering files; screenshot it if possible.
2. **Audit** — go through `references/signs.md`, one line per sign with where it lives. RTL screens read `rtl.md` first.
3. **Decide how much to change** — *heavy slop* (full process), *light slop* (polish mode: keep palette, type, layout, brand), *no slop* ("Say so plainly and suggest two or three small refinements at most… Never change a good screen just to make it different").
4. **Set the direction and stop** — write five lines, show audit + direction, **wait for the user** before editing.
5. **Fix in nine passes, in order.**
6. **Check** — run the checklist, render, compare against the audit.
7. **Report** the direction, a few lines per pass, any image prompt.
8. **Record, when asked** — build the story file and render the video.

Render budget: "Render the screen to check it at most three times."

### The direction — five short lines

- **Product.** What it does and for whom, in one plain sentence.
- **Character.** Two or three concrete words — e.g. `calm, exact, a little warm`. "Words like clean, modern, sleek, minimal and premium are not allowed, because they describe every template."
- **World.** The place or material the product belongs to — "A note app lives near paper and ink, a monitoring tool near instruments and night shifts, a travel app near maps and window light."
- **Moments.** "One or two places where the screen gets rich color, material and detail."
- **Signature.** "One small detail only this product would have… One detail, not five."

### The nine passes (exact order, exact names)

1. **Spacing** — 4px grid; same thing same size; space shows grouping; things line up; padding follows density (sidebar 16, cards 20–24, page edges 24–32); nav rows 32–36 tall with 2–4 between; kill `mt-[13px]` / `py-[11px]`.
2. **Color** — one neutral ramp tinted toward the world; three text roles; one accent used rarely; no hue gradients, gradient text, glows, colored shadows, radial washes, neon borders; borders are hairlines at 6–10% opacity; accent text 4.5:1.
3. **Icons** — every emoji becomes a line icon (lucide by default); one size, one stroke (16 or 18px, 1.5); icons take their text role's color; fixed icon box width.
4. **Copy** — headline says what the product does for whom; no exclamation marks; no greeting headlines; short labels (`Search`, not `Search anything...`); changes say what they compare to (`+12% vs last month`); no trailing periods on short strings; no hype words; unverifiable claims get asked about and removed; plausible mock data.
5. **Type** — type chosen for the character; a few sizes, weights 400 and 500 (600 rare); hierarchy from size and color, not weight; sentence case; no negative tracking on small text; `tabular-nums`; no italic for emphasis.
6. **Layout** — keep sections and order; real app proportions (sidebar 240–280, content capped ~1440–1600); strongest landing hero is a scene; asymmetric split otherwise; one primary + at most one secondary action; quiet nav.
7. **Details** — nested radius math (inner = outer − padding, min 4; controls 8–10, cards 12–16, panels 14–20); counts become quiet mono text; keycaps; charts on muted grids with mono labels; stat cards are numbers, no sparklines; vary card sizes; chart type picked for the data.
8. **Visuals** — decorative filler goes (blobs, orbs, nebulas, glowing grids, holographic brains); landing hero shows something true; dashboards almost never need generated images; product preview built in code with plausible data; optional generated scene.
9. **Motion** — remove looping motion, `animate-pulse`, shimmer, parallax, `transition-all`, bouncy springs, `hover:scale`; keep motion that explains; named transitions only; one easing curve; at most one entrance on load.

Why that order, from step 5: "Spacing comes first because everything else reads differently once the rhythm is right. Copy comes before type and layout because the length of the headline decides its size and where it sits. Visuals and motion come last because they should fit a screen that already works without them."

### Story video

- **Square** (1080×1080), **60 fps**, **10 seconds**, `--wide` gives 1920×1080 (verified in `scripts/story.mjs`: `FRAME = wide ? {1920,1080} : {1080,1080}`, `FPS = 60`, `LENGTH = 10`).
- Needs **Playwright + Chromium** and **ffmpeg**.
- Requires a single `unslop-story/story.html` — a standalone copy with styles inline; then 3–5 steps of layered CSS (`.s1`, `.s2`, …) driven by `<meta name="unslop-steps" content="...">`.
- "Nothing is swapped, everything morphs" — CSS values tween in place; a wave runs from top-left down; changed copy blurs out and rolls in letter by letter; red redlines with tags and measurements turn white when fixed.
- Camera crop via `<meta name="unslop-frame" content="0 0 960">`; renders 1440 wide, ≥900 tall.
- Render: `node <skill folder>/scripts/story.mjs unslop-story/story.html unslop-story.mp4`; `--play` to watch it loop in a browser.
- The clean result still ships as normal code in the project's stack, without `.s` classes.
- "It adds a few minutes, so make it only when the user wants it."
- References say the original story video "went viral" and is shown as eight frames in `refs/story-dashboard-frames.webp`.

---

## 6. Slop patterns it detects (from `references/signs.md`)

Grouped exactly as the repo groups them. Full list:

**Surfaces and color** — purple→blue / violet→pink gradients on backgrounds, cards, buttons or active nav; gradient text in headings, numbers or the logo; colored glows (e.g. `shadow-[0_0_20px_rgba(139,92,246,0.5)]`, `drop-shadow` on emoji, glowing pills); radial color washes / blurred blobs behind content; neon or high-contrast colored borders; many near-identical tints (five lavenders); everything highlighted so nothing stands out; glass cards with white inner highlight and colored shadow.

**Type** — headings at 800/900; uppercase wide-tracked labels (`NAVIGATION`, `PAID THIS MONTH`); too many sizes and weights; mixed number formats (`$48,210` beside `$124,860.40`, `07`); negative letter spacing on small text; italic for emphasis.

**Icons** — emoji as nav icons, label decoration or status (🏠 📥 🚀 💰 ⚠️ 📈 🔥 😬); emoji inside pills and counts (`18 👤`); icons in many sizes and colors; icons nudged off the column; ✨ for anything AI.

**Spacing** — arbitrary values (`mt-[13px]`, `ml-[7px]`, `h-[31px]`); rows with different heights/gaps; groups sitting closer to neighbours than to their own items; uneven padding inside sibling cards; big gap above a section and cramped space below.

**Copy** — greeting headlines (`Welcome back, Damir! 👋`); exclamation marks and `!!`; changes without a reference (`+12%!!`); wordy placeholders (`Search anything...`); hype words (supercharge, seamless, unlock, magic, revolutionize); trailing periods on labels and buttons; fake-looking data (`$123,456`, `[X]`).

**Components** — glowing pills for counts/plans/shortcuts/status; `PRO`, `New ✨`, `Beta 🚀` badges everywhere; everything a full pill; charts with rainbow/glowing/pill bars or uppercase day labels; every chart in shades of the accent so nothing leads; sparklines/tallies/mini bars on every stat card; equal cards side by side with the same chart; gradient-tile logo with sparkle and gradient wordmark; logo mark as glossy orb / gradient ball / glowing dot.

**Landing pages and heroes** — pill badge above the headline (`✨ Introducing X 2.0`); headline that could fit any product (`Supercharge your workflow with AI`); gradient or shimmer headline; floating blobs, orbs, grids, glowing lines; everything stacked and centered; three or more buttons or stacked chips/avatars; `Trusted by 10,000+ teams` / avatar rows / five stars with no source; parallax and floating on scroll; feature cards with an emoji, a bold title and a vague line.

**Visuals** — glossy 3D blobs, orbs, liquid chrome, purple nebula hero; stock robots, glowing brains, circuit lines, holograms; text/fake buttons/fake logo baked into an image; image with a hard edge and a different black; a visual on every section.

**Motion** — `animate-pulse` / `animate-ping` / breathing glows on non-live things; `transition-all`, `hover:scale`; bouncy springs and overshoot; everything flying in from different directions; parallax, floating loops, scroll motion; animating width/height/top/left.

**Right to left** (bonus group) — Arabic/Hebrew aligned left or missing `dir`/`lang`; sidebar, logo and back arrow still on the left; `ml-*`/`mr-*`/`left-*`/`text-left` in RTL; chevrons pointing the wrong way; progress bars filling from the left; tracking on Arabic; fake italic/bold on Arabic or Latin fallback; Cairo/Tajawal by default; mixed Western and Arabic-Indic digits; punctuation pushed to the wrong side (`12%+`); tight line height clipping marks; Latin `,`/`?` instead of `،`/`؟`; Arabic hype and greetings.

**Template look** (explicitly "not slop") — pure #161616 page with Inter and white text on a warm-world product; a headline that would fit another product; an empty-box hero visual; every product getting the same layout, type and palette.

Headline slop the repo names in the README itself: "the purple gradients, glows, emoji labels, shouty copy and uneven spacing".

---

## 7. Supported stacks and screens

README: "It works in whatever your screen is built with, like **Next.js, React, Vue, Svelte, Tailwind or plain HTML and CSS**, on **dashboards, apps and landing pages**, and even on a **live site when all you have is a link**."

SKILL.md front-matter narrows the list slightly: "Works on React, Tailwind, HTML and CSS, for dashboards, apps and landing pages." → README is the fuller, more current list.

Other supported inputs: a local HTML file, or just a screenshot (it rebuilds the screen as one static HTML file first and treats that as the original).

**Live site from a link: yes.** SKILL.md:

> Only a link to a live site, no code? Save the page with `node <skill folder>/scripts/snapshot.mjs <url> unslop/original.html` and work on a copy of that file… It also saves `original.live.png`, a screenshot of the live page… The script scrolls through the page first, so lazy-loaded sections and images are captured. Animated backgrounds drawn by scripts do not survive, so describe them in the audit from the live page.

Caveat worth knowing: the output is "a redesigned page in code that the user can hand to whoever owns the real site" — it does not edit the live site in place.

---

## 8. Examples and references (for on-screen illustration)

`examples/` — three deliberately vibecoded screens, each hitting a different slop class:

| File | `<title>` | H1 | Why it is a good illustration |
|---|---|---|---|
| `examples/dashboard.html` | **EmberAI Dashboard** | `Welcome back, Damir! 👋` | The canonical slop greeting + emoji; has a finished "after" in `refs/unslop-dashboard-after.webp` — a finance dashboard with two rendered payment cards and a revenue chart |
| `examples/hero.html` | **EmberAI - Supercharge Your Invoicing With AI** | `Supercharge Your Invoicing With AI ✨` | Hype word + sparkle emoji + "AI" in the title; invoice/payments world; has an "after" in `refs/unslop-hero-after.webp` — a paper plane drawn in digits and currency signs |
| `examples/store.html` | **Souq AI ✨ - Supercharge Your Store** | `صباح الخير يا سارة! 👋` (Arabic, RTL) | RTL + emoji + greeting; shows the RTL pass exists |

`examples/assets/blob.webp` — the generic glossy blob used as the bad hero visual.

Reference "after" images in `skills/unslop/references/refs/`:

- `unslop-dashboard-after.webp` — finance dashboard, quiet graphite chrome, two rendered payment cards, revenue chart as soft colored curves over a mirrored grey comparison.
- `unslop-hero-after.webp` — invoicing hero, paper plane drawn in digits and currency signs, product rising from below.
- `beacon-engraving.webp` — incident-monitoring hero as a single blue lighthouse engraving with a serif headline.
- `meadow-3d.webp` — footer as a soft 3D meadow with matte crystals and a huge wordmark behind the hills.
- `story-dashboard-frames.webp` — 8 frames of the viral story video, square and cropped close on sidebar + first cards.

A real before/after for the reel: EmberAI dashboard (`Welcome back, Damir! 👋`, purple gradient, emoji nav) → the graphite finance dashboard with payment cards.

---

## 9. Is "nine passes" in the repo? Yes — but the word is *passes*, not *steps*

SKILL.md line 45, verbatim:

> 5. **Fix in nine passes, in order.** Finish a pass across the whole screen before starting the next.

README lists the same nine in one line: "Spacing, color, icons, copy, type, layout, details, visuals and motion, in that order."

Separately, the **story video** has its own smaller unit also called steps: "**Steps.** Three to five, merging passes so each one changes something you can see." So a story video shows 3–5 steps of 9 underlying passes — the two numbers are not the same thing and should not be swapped.

---

## 10. Corrections to the reference video

| Reference video said | Primary source says |
|---|---|
| "13,000 stars" | **20,373** stars on 2026-11-23 (API). 13k is stale by ~7.4k. |
| "Kodak's" | **Codex** — OpenAI's coding agent. Install is `$skill-installer install https://github.com/heydamir/unslop/tree/main/skills/unslop`, invocation `$unslop`. There is no Kodak anything. |
| "nine steps" | The repo says **nine passes**; the story video's steps are **3 to 5**. Say "nine passes" if quoting the repo. |
| (implicit) Claude-only | It also installs on **Codex** and **Google Antigravity**. |
| — | Not a correction but missing: the licence is **CC BY 4.0**, i.e. credit required, and the story video itself is the viral artefact the repo ships frames of. |

Unverified / not in the repo, do not state as fact: the pronunciation "un-slop", any price for the 3-day design service, any download/usage counts beyond stars/forks, any claim that it edits a live site in place.

---

## 11. Safe soundbites (repo wording, quotable)

- "turns vibecoded, AI-looking UI into a designed interface with its own character"
- "finds the slop first, the purple gradients, glows, emoji labels, shouty copy and uneven spacing"
- "fixes the screen pass by pass like a designer doing a redline review"
- "Lists every sign of slop with where it lives."
- "A screen that is clean but could belong to any product is the next template."
- "Shows your product instead of a glossy blob."
- "A square video under 10 seconds of your screen unslopping itself, ready to post."
- "Never change a good screen just to make it different."
