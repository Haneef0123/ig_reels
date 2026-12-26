# erase_data — research

Researched 2026-11-22 from the repository itself (README, STATUS.md, LICENSE, GitHub API) and from the owner's
reference video. The reel script is the reference's transcript **verbatim**, so this file also records where that
script's wording is stronger than the tool, and what each line becomes on screen.

## What the reference video is

Owner-supplied reference: **47.73 s, 720×1280, 30 fps**. A talking head over screen recordings, word-by-word
captions, CTA "comment Erase". **213 words in 47.73 s = 4.46 words/s** — about 1.5× our house pace (~3 words/s),
i.e. a fast, dense ad with almost no air.

Beats, in order:

1. hook — you can delete yourself from the internet for free
2. stake — your name, home address, phone number and family details sit on dozens of sites, lookable in seconds
3. install the skill into Claude Code, give it your name, answer a couple of intake questions
4. it finds every data broker and people-search site that lists you
5. it opens their removal forms and files them one by one
6. it writes legal deletion requests under privacy law and tracks each company's reply deadline
7. after the deadline, it goes back to check the listing is really gone
8. if a company ignores it, it can draft a complaint to the regulator
9. it checks back every week in case sites re-add you
10. "it also tracks all the progress on a dashboard"
11. CTA — comment "Erase"

## What the tool is

- **`github.com/k7cfo/remove-your-data`**, by **Nick Newsom (@k7cfo)**. **Apache-2.0**, public, not archived.
- **202 ★ · 16 forks · 53 commits**, checked on github.com on **2026-11-22**. (API: created 2026-08-29, last push
  2026-11-14, 1 open issue.) The counts drift — they go on screen as a small mono line, never in the voice.
- Its own positioning line: **"Delete yourself from data brokers for $0. Just point your AI at it."**
- **The repo is the skill.** There is no package to install: you paste the repo URL into an agent and say *"remove my
  data from people-search sites"*. README badges and text name **Grok Bot, Claude Code, Codex, Cursor, Hermes and
  OpenClaw**.
- What it does, in the README's own words: *"An agent skill that removes a person's listings from people-search sites
  and data brokers without paying a deletion service. It files first-party opt-outs, routes California residents
  through DROP, keeps a local SQLite log of every request, and reports progress in chat. This is not legal advice."*

## How it works — the parts that matter for the reel

1. **Intake.** It asks where you live first (California residents start at DROP), then builds the search profile:
   name, address, phone, and household members. A spouse, parent or kid is filed **as that person, from their own
   email** — the tool covers the household, not just the account holder.
2. **Find.** It works the broker registry (`STATUS.md`) family by family and searches for the person's listing.
   People-search, one-form-many-brands, upstream and state registries are all in there — e.g. **PeopleConnect is one
   suppression covering Intelius, TruthFinder, Instant Checkmate and US Search**.
3. **File.** First-party opt-outs go out **from the user's own email address**, and the skill then answers the
   verification links/codes and the broker's replies. Every request is written to a **local SQLite log**; the
   workspace lives **outside the git clone**. **No telemetry.**
4. **Legal clock.** Where a statute applies it files a formal deletion request and tracks the deadline — the clock
   runs **from the date the company received the request**, not the date it was sent. **CCPA/CPRA deletion is
   typically 45 days, plus 45 with notice; GDPR/UK GDPR is 1 month.** Default re-check cadence is **168 h / weekly**;
   re-scans run when the agent runs, or on a schedule if the host has a scheduler.
5. **Verify, then escalate.** After the deadline it re-checks the listing. If someone ignores it,
   **`templates/regulator-complaint.md`** is the escalation — **the person sends it; the agent does not auto-send**.
6. **Report.** After every pass it returns a **results card in chat** — this is the primary interface. A **localhost,
   read-only dashboard** exists as an option (`ryd.py serve`, `127.0.0.1:8765`).
7. **Optional extra.** A SerpApi leftover scan searches for stale results: free tier **250 searches/month**,
   **watch-only — it never files anything**.

## Numbers, with sources and check dates

| Fact | Value | Source | Checked |
|---|---|---|---|
| Repo | `k7cfo/remove-your-data` | https://github.com/k7cfo/remove-your-data | 2026-11-22 |
| Author | Nick Newsom (@k7cfo) | repo owner / README | 2026-11-22 |
| Licence | Apache-2.0 | https://github.com/k7cfo/remove-your-data/blob/master/LICENSE | 2026-11-22 |
| Stars · forks · commits | 202 · 16 · 53 | github.com repo page; https://api.github.com/repos/k7cfo/remove-your-data | 2026-11-22 |
| Agents it runs in | Grok Bot, Claude Code, Codex, Cursor, Hermes, OpenClaw | README | 2026-11-22 |
| Broker registry | ~50 table rows, by broker **family** (header/legend included) | `STATUS.md` in the repo | 2026-11-22 |
| Fixed broker count | **none published** — README: *"does not keep a fixed broker count… It covers what the agent can find and file"* | README | 2026-11-22 |
| Default re-check cadence | 168 h / weekly | README | 2026-11-22 |
| CCPA/CPRA deletion clock | ~45 days, +45 with notice | README (legal section) | 2026-11-22 |
| GDPR / UK GDPR deletion clock | 1 month | README (legal section) | 2026-11-22 |
| California route | DROP — https://privacy.ca.gov/drop/ — the state requires you to complete its identity check yourself; recheck at 45 days, 90-day status | README, DROP notes in repo | 2026-11-22 |
| Dashboard (optional) | `ryd.py serve` → `127.0.0.1:8765`, read-only | README | 2026-11-22 |
| SerpApi free tier | 250 searches/month; watch-only | README, citing https://serpapi.com/pricing on 2026-11-14 | 2026-11-22 (README) |
| Cost | $0 — no deletion service, no fee | README; author's infographic "$0 paid" | 2026-11-22 |

## The author's own reported results — not ours

README embeds an infographic captioned *"my actual results after 79 days using this project"*: **12 data brokers
confirmed gone** (including Whitepages, MyLife, Spokeo, Intelius and TruthFinder), **20+ opt-outs and legal requests
filed**, **1,300+ checks logged**, **$0 paid to removal services** (Nov 2026 README).

These are one person's numbers, from the author, in the author's own setup. We did not run the skill. If they appear
on screen they carry a visible **`author's numbers`** tag, and the voice/CTA must not imply they are our test.

## Paid comparisons (for honesty, not for a price beat)

README's comparison table, **one US adult, checked 2026-11-14**: DeleteMe **$129/yr**, Incogni **$95.88/yr**,
Optery **$39/yr**, Kanary **$250/yr**, Aura **$144 first year**, Privacy Bee **~$8/mo billed yearly**,
EasyOptOuts **$19.99**.

The same table is where the honest caveat comes from: the paid services win on hands-off operation and human support.
The reel says that out loud rather than pretending $0 beats everything.

## Where the reference script is stronger than the tool

The script is used verbatim, so the mismatch is handled on screen, never by editing the voice.

| Reference line | What is actually true | On screen |
|---|---|---|
| "delete **all** your personal information from the internet" | It removes listings on people-search sites and data brokers that the agent can find and file. It does not touch the open web — your own site, news, social posts. | Headline says "people-search + data-broker listings"; a `not the whole internet` mono note sits under the stake. |
| "find **every** data broker" | Every one it can find and file, via the registry plus its own search. No census is promised. | "the brokers it can find" on the card; the map/list is finite and animates a known set. |
| "tracks all the progress on a dashboard" | Primary interface is a **results card in chat** after every pass. The dashboard is a **localhost, read-only, optional** extra. | We show the **card** as the hero and the dashboard as a small row tagged `optional`. The word "dashboard" in the voice lands on that tagged row, so the mismatch is visible, not hidden. |
| "checks back every week" | Default cadence 168 h; re-scans happen when the agent runs, or on the host's scheduler. | Weekly is shown as the default, with a small mono note "on the schedule you run it". |
| "if a company ignores you, it can draft a complaint" | True — `templates/regulator-complaint.md`. **The person sends it.** | The card says `drafted — you send it`, never "sent". |
| "completely free" | The skill and the opt-outs cost $0. Whatever agent host you run it in is your own setup and is not priced here. | "$0 · no deletion service" — no claim about the host. |

## What we are deliberately not copying

- **The talking head.** Our format is animated UI cards in the house theme. No face, no room, no camera on a person.
- **The screen recordings.** The reference films real broker forms. We cannot show other people's listings or live
  forms, and a screen recording fights the house motion language. Every form, card, clock and log is drawn in the
  kit — and the footer says `● recreated demo`.
- **Word-by-word caption spam.** One two-tone headline per beat, with salmon chips on the numbers, not a karaoke
  caption track. 4.46 words/s is also far past what a readable headline can carry; the *voice* stays verbatim at the
  reference's pace, the *type* does not try to keep up word for word.
- **The dashboard as the climax.** The reference ends its feature run on "dashboard". Ours ends on the card, because
  that is what the tool actually returns.
- **Ad certainty.** "All", "every" and "completely" are softened on screen where the tool is narrower than the claim,
  and the caveats (listings return; not legal advice) get real frames rather than a footnote.

## What will never appear on screen

- A fixed broker count as a statistic ("covers 200+ brokers"). README refuses to publish one; the reel says
  "dozens of sites", which is what the reference says and what is defensible.
- The author's 12 / 20+ / 1,300+ without the `author's numbers` tag, or as if we tested it.
- Any paid-service price as a "we're cheaper" punchline — they are the honest comparison, and they win on hands-off
  support.
- Star/fork/commit counts in the voice, or a claim that this reel was made with the tool.
