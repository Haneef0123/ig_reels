# Research: Higgsfield MCP in Claude

Researched 2026-11-23. Sources are Higgsfield's own pages (site, blog, help center, `higgsfield-ai/skills` GitHub repo),
Higgsfield's X posts (seen only as search snippets; X itself would not load) and third-party trackers. Several
third-party articles (mindket, kevinsingh, thepostflow, creatorstoolbox, adtestbench) returned 403, so they were not read.

## What it really is

- **Name and spelling:** Higgsfield AI (higgsfield.ai). Product name: **Higgsfield MCP**. Say it "HIGGS-field".
  The 2026-11-18 relaunch is called **Higgsfield MCP 2.0**.
- **What it does:** an MCP server that puts Higgsfield's image, video and audio models inside Claude (and ChatGPT,
  Claude Code, OpenClaw, Hermes Agent and other MCP clients). The /mcp page says "35+ models and tools for image and
  video generation, no API key required". Higgsfield's own blog says "30+ models".
- **How to connect:** a *custom connector*, not an Anthropic directory listing. In claude.ai or Claude Desktop go to
  Settings → Connectors → Add custom connector, name it Higgsfield, paste `https://mcp.higgsfield.ai/mcp`, then sign
  in to Higgsfield. The "Add Higgsfield to Claude" button on higgsfield.ai/mcp opens that dialog with the URL
  already filled in. I found no Higgsfield listing in Anthropic's connector directory.
- **Timeline:**
  - 2026-04-29: first X post, "Higgsfield MCP now connects to Claude!". So Claude could already generate visuals
    through Higgsfield seven months ago. The "now" in "Claude can now…" is a stretch.
  - 2026-07-28: "Unlimited MCP" blog post, with a 24-hour free trial for new users until July 31 (expired).
  - 2026-11-09: a 72-hour trial launched alongside "Claude Fable 5.2" (third-party report, Pasquale Pillitteri;
    I could not read it, socket error).
  - **2026-11-18 22:57 UTC:** Higgsfield X post: "Introducing Higgsfield MCP 2.0 for Claude… Now available in
    Claude. Try it free for 3 days with unlimited generations in MCP". A second post says: "Start your free 72-hour
    Higgsfield MCP trial with unlimited access to all top video, image and audio models. $0 now. Cancel anytime…
    After 72 hours, it auto-renews to Higgsfield Ultra with 40% off your first month unless you cancel."
    The 2026-11-18 blog post says "Eligible new users can start a 3-day free trial in Claude".

## Free vs paid (the reel's biggest claim)

- **True with conditions:** there is a 3-day (72-hour) free trial with unlimited generations through MCP.
  - **New users only** ("eligible new users").
  - **Card required.** It costs $0 at the start, then **auto-renews to a paid plan** unless you cancel. Higgsfield's
    X post says it renews to Ultra at 40% off the first month. Cancel by saying "cancel auto-renewal" in Claude or in
    account settings, and access lasts to the end of the trial.
  - Models covered (per the blog): Seedance 2.5, Seedance 2.0, Soul 2.0, Nano Banana Pro, GPT Image 2.6,
    Seedream 5.0 Pro and Seed Audio.
- **Misleading as worded:** "3 days to generate unlimited… in Claude before it goes paid through usage credits" /
  "do this before November 25th".
  - The 3 days is each user's own trial clock. It is not a public deadline.
  - **I found no source for November 25.** The blog, the X posts and the /mcp page give no claim deadline. One
    possible reading: 2026-11-18 launch + about 7 days, but that is a guess.
  - "Goes paid through usage credits" is half right. Outside the trial, every MCP generation costs credits on every
    plan ("everything generated through MCP deducts credits, regardless of your plan"). The trial itself, though,
    turns into a **paid subscription** (Ultra), not into pay-per-credit.
  - The help center (updated 2026-09-24) still says "An active paid subscription is required" for MCP, and that
    "Unlimited access and free generations apply only on higgsfield.ai". That conflicts with the trial. Treat the
    trial as a time-limited exception.
  - Is the trial still open today (2026-11-23)? **Unclear.** On today's fetch, neither the homepage nor /mcp
    mentioned it. The links still circulate (affiliate tag `?fpr=3-days-free`).
- **Prices seen:** about $49 per 1,000 credits on Plus (Higgsfield blog, "verified November 2026"). A 10-second
  Seedance 2.5 clip costs 70 credits at 720p (about $3.43), 160 at 1080p (about $7.84) and 280 at 4K (about $13.72).
  There is no built-in spending cap on MCP.

## Claim by claim

1. **"Claude can now generate images and videos via Higgsfield MCP".** True. It has worked since April 2026, and
   MCP 2.0 is from 2026-11-18. Claude calls Higgsfield's models; Claude itself does not generate the media.
2. **"3 days of unlimited free generation if you're new".** True with conditions: new users, card on file,
   auto-renews to paid.
3. **"Before November 25th".** Unverified. No source found. Don't put this date on screen.
4. **"/shorts-studio skill: cuts every word, adds a graphic every ~2 s".** Partly true.
   - Shorts Studio is real. It is a Higgsfield web tool, launched 2026-11-04 (blog) / product page.
   - The product page says it turns "your talking video, script, and references into a ready-to-post reel". It also
     "handles cuts, motion, and text for you" and adds "scenes, graphics, and captions built around what you say".
   - The 2026-11-04 guide calls it an AI-presenter video tool. It says you can pick "in Claude to continue in Claude
     with Higgsfield MCP".
   - **No `/shorts-studio` slash command or skill appears** on /mcp, /skills or the official skills repo.
   - "Cuts every word" and "a graphic every 2 s" are not stated anywhere. That is the creator's description.
   - Price: 15 s Basic costs 90 credits (about $4.41). 1 min High costs 960 credits (about $47).
5. **"Higgsfield Seedance 2.5 for 4K film scenes".** True with conditions.
   - The real name is **Seedance 2.5**, ByteDance's model, which Higgsfield hosts. It is not a Higgsfield model.
   - Higgsfield's blog (updated 2026-11-10) says "Native 4K generation is now available on Higgsfield" and lists
     480p/720p/1080p/4K, with clips up to 30 s. The homepage card says "Seedance 2.5 … 4K".
   - But the higgsfield.ai/seedance/2.5 page says "native 1080p" / "Up to 1080p output". One third-party API test
     (aivideosensei) says 2.5 renders 480p/720p only, and that **Seedance 2.0** is the one with native 4K.
   - Safe wording: "Seedance 2.5, up to 4K" with no "film-quality" promise.
6. **"/miami-hf, /supercar-hf, /helicopter-hf turn a product photo into a GTA-style ad".** Unverified.
   - None of these commands exists on higgsfield.ai/mcp (I read the whole page), /skills or the official
     `higgsfield-ai/skills` repo. GitHub code search found nothing either.
   - They may be the creator's own custom skills or prompts. There *are* official product-photo→ad tools: Marketing
     Studio, Ad Multiplier, and `/marketing-*` skills on the /mcp page.
   - Also, "GTA-style" uses Rockstar's IP. One community skill notes "Fan content only, never a paid ad".
7. **"Claude builds a website from 5 reference sites using Higgsfield to generate every visual".** Partly true.
   - There is an official `higgsfield-websites` skill (`/higgsfield:higgsfield-websites`, repo v0.14.0, MIT). It
     builds and deploys sites through the `higgsfield website` CLI as React 19 + TanStack Start on Cloudflare.
   - It "chains with `generate` to embed bespoke hero images, video loops, and OG assets". The /skills page shows a
     "Website Building Skill" that builds from a product image.
   - **"5 reference sites" is not an official feature.** That is the creator's own prompt. It runs through the
     Claude Code skill and CLI, not only the claude.ai connector.
8. **"Higgsfield Black Friday sale".** True, and time-limited.
   - On 2026-11-23 the homepage banner says "Up to 70% OFF Black Friday" with a countdown clock. **No end date is
     shown.**
   - PricingSaaS tracker: on 2026-11-15 the discount went to 65% off, with Plus at $33/mo and Ultra at $50/mo,
     billed yearly. On 2026-11-22 it went to 70% off annual plans. List prices: Plus $59/mo, Ultra $129/mo.
   - Third-party coupon sites disagree on dates. One says it "ends November 20", which was clearly wrong or the
     sale was extended. The pricing page would not render for me, so per-plan prices today are unconfirmed.

## Unclear / ask before using

- Whether the 3-day trial is still claimable on the day the reel is posted. The /mcp page and homepage no longer
  mention it.
- Where "November 25" comes from. Nothing official says it.
- When Black Friday ends. The countdown has no date, and annual-only vs monthly is unclear.
- "Claude Fable 5.2" is Higgsfield's wording for the Claude model. I did not verify it with Anthropic (not in scope).
- Seedance 2.5 at 4K: Higgsfield's own pages contradict each other.

## Sources (all seen 2026-11-23)

- https://higgsfield.ai/mcp (MCP page: connector URL, skills list, model list)
- https://higgsfield.ai/ (homepage: Black Friday banner, "Fable 5.2 with Higgsfield MCP", Seedance 2.5 card)
- https://higgsfield.ai/blog/Generate-AI-Videos-From-Claude-with-Higgsfield-MCP (2026-11-18: 3-day trial, models, credit costs)
- https://x.com/higgsfield/status/2123188968472948999 (2026-11-18: MCP 2.0, "free for 3 days"; search snippet only)
- https://x.com/higgsfield/status/2123188977666830534 (2026-11-18: 72 h, $0, auto-renews to Ultra at 40% off; snippet only)
- https://x.com/higgsfield/status/2049477473843450067 (2026-04-29: first Claude connection; snippet only)
- https://higgsfield.ai/blog/unlimited-mcp (2026-07-28: earlier 24 h trial, expired July 31)
- https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-connect-higgsfield-to-ai-agent (setup steps; paid sub required; credits always; modified 2026-09-24)
- https://higgsfield.ai/creator-hub/help-center/integrations/what-is-higgsfield-mcp.md ("deducts credits, regardless of your plan")
- https://higgsfield.ai/blog/claude-higgsfield-mcp-creative-studio (2026-09-02: features, "30+ models")
- https://higgsfield.ai/shorts-studio-intro and https://higgsfield.ai/blog/higgsfield-introduces-shorts-studio (2026-11-04)
- https://higgsfield.ai/seedance/2.5 (says 1080p) and https://higgsfield.ai/blog/seedance-2-5-on-higgsfield-2026 (says 4K; updated 2026-11-10)
- https://aivideosensei.com/compare/seedance-2-5-vs-seedance-2-0 (third party: 2.5 is 720p max over the API; not read directly, search snippet)
- https://higgsfield.ai/skills and https://github.com/higgsfield-ai/skills (official skills; 2,053 stars, last push 2026-11-05)
- https://pricingsaas.com/companies/higgsfield/diffs/2026W47 (Black Friday price changes)
