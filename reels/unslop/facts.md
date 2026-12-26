# Facts (on screen or in the voice). Every number and claim gets a source and a date.

Checked 2026-11-23. `api.github.com/repos/heydamir/unslop` was read live on this date; raw files are from `main` on the same date.

| claim | source | date |
|---|---|---|
| Project is `heydamir/unslop` on GitHub, spelled **unslop** (one word, lowercase, no hyphen) | https://api.github.com/repos/heydamir/unslop (`full_name`) | 2026-11-23 |
| Built by **Damir Sokolovsky**, handle **@heydamir** | https://github.com/heydamir/unslop/blob/main/README.md ; https://github.com/heydamir/unslop/blob/main/CITATION.cff | 2026-11-23 |
| He started the "Unslopping series" on X | README.md, first line, links to x.com/heydamir/status/2115063463063998736 | 2026-11-23 |
| One-line description: "A Claude skill that turns vibecoded, AI-looking UI into a designed interface" | https://api.github.com/repos/heydamir/unslop (`description`) | 2026-11-23 |
| Its own longer line: "a skill for Claude Code, Codex and Google Antigravity that turns vibecoded, AI-looking UI into a designed interface with its own character" | README.md | 2026-11-23 |
| **20,373 stars** (≈20.4k) | https://api.github.com/repos/heydamir/unslop (`stargazers_count`) | 2026-11-23 |
| **1,246 forks** | https://api.github.com/repos/heydamir/unslop (`forks_count`) | 2026-11-23 |
| Repo created 2026-10-29, last push 2026-11-15 | https://api.github.com/repos/heydamir/unslop (`created_at`, `pushed_at`) | 2026-11-23 |
| Licence is **CC BY 4.0** (Creative Commons Attribution 4.0 International) | https://api.github.com/repos/heydamir/unslop (`license`) ; https://github.com/heydamir/unslop/blob/main/LICENSE ; plugin.json ; CITATION.cff | 2026-11-23 |
| Free to use, change and share, including commercially, with credit + link back | README.md, "License" section | 2026-11-23 |
| Paid human service: "Damir unslops one key screen in 3 days, built in your stack" at heydamir.design/unslop — separate from the skill | README.md, "Hire the unslopper" | 2026-11-23 |
| Price of that 3-day service | not stated in the repo | 2026-11-23 — **unverified** |
| Optional paid image generation via fal, Replicate, OpenAI images or Higgsfield (as an MCP server); "asks before every paid generation" | README.md, "Visuals" bullet ; https://github.com/heydamir/unslop/blob/main/skills/unslop/references/visuals.md | 2026-11-23 |
| Install for Claude Code: `claude plugin install unslop --marketplace heydamir/unslop` | README.md, "Install" | 2026-11-23 |
| Older Claude Code, two steps: `claude plugin marketplace add heydamir/unslop` then `claude plugin install unslop@heydamir` | README.md, "Install" | 2026-11-23 |
| Install for Codex: `$skill-installer install https://github.com/heydamir/unslop/tree/main/skills/unslop` | README.md, "Install" | 2026-11-23 |
| Install for Google Antigravity: copy `skills/unslop` into `~/.gemini/config/skills/` | README.md, "Install" | 2026-11-23 |
| Invoke with `/unslop` in Claude Code (or `/unslop:unslop`), `$unslop` in Codex | README.md, "Use" | 2026-11-23 |
| **Audit:** "Lists every sign of slop with where it lives." | README.md, "What it does" ; SKILL.md step 2 | 2026-11-23 |
| **Direction** is five lines: Product, Character, World, Moments (one or two), Signature detail | SKILL.md, "Direction" + "Run it" step 4 | 2026-11-23 |
| Character words like clean, modern, sleek, minimal, premium are banned | SKILL.md, "Direction" | 2026-11-23 |
| **Nine passes, in order:** spacing, color, icons, copy, type, layout, details, visuals, motion | README.md, "Passes" bullet ; SKILL.md step 5 | 2026-11-23 |
| Repo's exact sentence: "Fix in nine passes, in order." | https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md (line 45) | 2026-11-23 |
| It proposes the direction and **waits** for the user before editing | README.md, "Use" ; SKILL.md step 4 | 2026-11-23 |
| If the screen is already good it says so and suggests a few small refinements | README.md, "Use" ; SKILL.md step 3 ("Never change a good screen just to make it different.") | 2026-11-23 |
| Slop it hunts: "the purple gradients, glows, emoji labels, shouty copy and uneven spacing" | README.md, opening paragraph | 2026-11-23 |
| Full slop groups in `signs.md`: surfaces & color, type, icons, spacing, copy, components, landing pages & heroes, visuals, motion, right-to-left | https://github.com/heydamir/unslop/blob/main/skills/unslop/references/signs.md | 2026-11-23 |
| Named examples of slop: gradient text, colored glows, radial blobs, neon borders, 800/900 headings, uppercase tracked labels, emoji nav icons, `18 👤`, `Welcome back, Damir! 👋`, `Search anything...`, `New ✨` / `Beta 🚀` badges, rainbow chart bars, sparklines on stat cards, pill badge hero (`✨ Introducing X 2.0`), `Trusted by 10,000+ teams`, glossy 3D blobs, stock robots, `animate-pulse` | references/signs.md | 2026-11-23 |
| Stacks: "Next.js, React, Vue, Svelte, Tailwind or plain HTML and CSS" | README.md, opening paragraph | 2026-11-23 |
| Screens: "dashboards, apps and landing pages" | README.md, opening paragraph | 2026-11-23 |
| Works on a **live site from just a link** — `node scripts/snapshot.mjs <url> unslop/original.html` saves the page plus `original.live.png` | README.md, opening paragraph ; SKILL.md "Run it" step 1 | 2026-11-23 |
| A screenshot alone also works — it rebuilds the screen as static HTML first | SKILL.md "Run it" step 1 | 2026-11-23 |
| Output is redesigned code the user hands to whoever owns the site (it does not edit the live site in place) | SKILL.md "Run it" step 1 | 2026-11-23 |
| **Story video:** "A square video under 10 seconds of your screen unslopping itself, ready to post. It needs Playwright and ffmpeg." | README.md, "Story video" bullet | 2026-11-23 |
| Story video renders 1080×1080 square at 60 fps, 10 s (`--wide` = 1920×1080) | skills/unslop/scripts/story.mjs (`FRAME`, `FPS = 60`, `LENGTH = 10`) | 2026-11-23 |
| Story video has **3 to 5 steps** that merge the nine passes | SKILL.md, "Story video" item 2 | 2026-11-23 |
| Story video: nothing is swapped, everything morphs; a wave from top-left; red redlines turn white when fixed; copy rolls in letter by letter | SKILL.md, "Story video" | 2026-11-23 |
| Story video adds a few minutes and is made only when the user wants it | SKILL.md, "Story video" intro | 2026-11-23 |
| The original story video "went viral"; the repo ships 8 frames of it | SKILL.md, "Story video" ; references/refs.md | 2026-11-23 |
| Every story video carries a small "unslop by @heydamir" credit, as the licence asks | SKILL.md, "Story video" item 9 | 2026-11-23 |
| Examples shipped: **EmberAI Dashboard** (`Welcome back, Damir! 👋`), **EmberAI** hero (`Supercharge Your Invoicing With AI ✨`), **Souq AI ✨** Arabic RTL store (`صباح الخير يا سارة! 👋`) | https://github.com/heydamir/unslop/tree/main/examples (dashboard.html, hero.html, store.html) | 2026-11-23 |
| Finished "after" screens: `unslop-dashboard-after.webp` (finance dashboard, two rendered payment cards), `unslop-hero-after.webp` (paper plane drawn in digits and currency signs), `beacon-engraving.webp`, `meadow-3d.webp` | skills/unslop/references/refs.md | 2026-11-23 |
| The dashboard example's finished version is `unslop-dashboard-after.webp` — so it is a real before/after pair | references/refs.md | 2026-11-23 |
| Headline slop it names: "Supercharge your workflow with AI" would fit any product | references/signs.md | 2026-11-23 |
| Spacing law: everything on a 4px grid; sidebar rows 32–36 tall with 2–4 between; cards 20–24 padding | SKILL.md, "1. Spacing" | 2026-11-23 |
| Pronunciation "un-slop" / *un-SLOP* | not stated anywhere in the repo | 2026-11-23 — **unverified** (safe: just say "unslop") |
| Reference video's "13,000 stars" | stale — API says 20,373 | 2026-11-23 |
| Reference video's "Kodak's" | wrong — the product is **Codex** (OpenAI) | 2026-11-23 |
| Reference video's "nine steps" | the repo says **nine passes**; the story video uses 3–5 steps | 2026-11-23 |
