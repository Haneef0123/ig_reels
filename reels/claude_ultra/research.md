# Claude for Open Source — research

**Researched:** 2026-11-22 (all URLs fetched/checked on this date unless noted)
**Topic:** Anthropic's Claude for Open Source program — 6 months of Claude Ultra free to open-source maintainers/contributors.
**Primary sources used:** the live program page (`claude.com/contact-sales/claude-for-oss`), the program Terms & Conditions (`anthropic.com/claude-for-oss-terms`), `claude.com/pricing`, and three Claude Help Center articles (Ultra / Max / Pro).

> Note on primary sourcing: there is **no dedicated `anthropic.com/news` post** for this program. I checked the news index on 2026-11-22 and it does not list one. The authoritative primary sources are the program page + the Terms. The announcement itself was made on X by Anthropic staff (Lydia Hallie, Boris Cherny) on **2026-02-26**.

---

## 1. Program name, official page, launch and end date

| Item | Finding |
|---|---|
| Exact program name | **Claude for Open Source Program** (page headline: "Thank you for everything you ship. 6 months of Claude Ultra on us.") |
| Official page | https://claude.com/contact-sales/claude-for-oss — live and accepting applications on 2026-11-22 |
| Terms page | https://www.anthropic.com/claude-for-oss-terms |
| Alternate apply URL | https://claude.com/open-source-max — serves the same program page (this is the URL named in the Terms, §3.1) |
| Launch | **2026-02-26** — announced by Anthropic staff on X (Lydia Hallie status `2027129030571634721`, timestamped 2026-02-26 21:09 UTC; Boris Cherny posted the same text). First press coverage 2026-03-03. |
| Expansion | **2026-07-08** — "We're expanding Claude for Open Source to more of the community" (ClaudeDevs post, quoted by explainx.ai). This is the wave most people mean by "the launch". |
| End date | **None published.** Terms §1: "The application period remains open until Anthropic closes it. Anthropic may modify, suspend, or terminate the Program… at any time and for any reason… without prior notice." |
| Still open? | **Yes, as of 2026-11-22.** The page still shows "Apply now" and no closure notice; a 2026-08-11 check by explainx.ai also found it open. |

Note on the name change in messaging: the page said "Claude Max 20x" from Feb–Oct 2026 and now says **"Claude Ultra"**. Same $200/month tier, renamed 2026-10-30.

**Source:** https://claude.com/contact-sales/claude-for-oss (fetched 2026-11-22); https://www.anthropic.com/claude-for-oss-terms (fetched 2026-11-22); https://www.thedeepview.com/articles/open-source-community-gets-a-claude-sized-gift (2026-03-03, secondary); https://explainx.ai/blog/claude-for-open-source-expanded-max-20x-july-2026 (secondary, updated 2026-08-11)

---

## 2. Eligibility — exactly who qualifies

From the live program page (five published tracks), matching Terms §2.1:

1. **Maintainers and library authors** — packages others build on, meeting any one of:
   - **500 or more dependent repositories**, or
   - **100 or more dependent packages**, or
   - **200,000 or more combined monthly downloads** across any registry (npm, PyPI, crates.io, RubyGems, Packagist, Maven, or similar)
2. **Core contributors** — listed committer or maintainer on a recognised foundation or language project: **CPython, Rust team, Node.js TSC, Apache PMC, CNCF, Kubernetes, Linux kernel, Django, Rails, or similar**
3. **Active contributors** — **100 or more pull requests merged** into repos you **don't own** in the **last 12 months**
4. **Community builders** — one of your repos had **20 or more unique external contributors** with merged PRs in the last 12 months
5. **Critical infrastructure** — any repo you maintain has an **OpenSSF criticality score of 0.4 or above**

Escape hatch on the page: *"Don't quite fit? If you maintain something the ecosystem quietly depends on, apply anyway and tell us about it."* Terms §2.2 calls this the discretionary **Ecosystem Impact Track**.

**General requirements every applicant must also meet (Terms §2.3):**
- a natural person (not a company), **18+** (or age of majority)
- **legal resident of a country/region where Claude.ai is available**; not subject to US export-control/sanctions restrictions
- **existing GitHub account in good standing, at least 2 years old**
- **public open-source activity in the 90 days** before applying (commits, PRs, reviews or releases)
- at least one project under an **OSI-approved licence** (MIT, Apache 2.0, BSD, GPL…)
- not an Anthropic employee/contractor/agent or their immediate family/household

**Verification method:** you **sign in with GitHub (OAuth)**; Anthropic uses that account to verify eligibility and to pull the email address where the activation link is sent. It reads GitHub profile data, public package-registry data, the GitHub dependency graph, and OpenSSF criticality scores (Terms §8). No manual proof upload is required by the form, but Anthropic may demand verification or extra documentation (§3.2).

**Explicitly not a criterion:** GitHub stars. The "5,000 stars / 1M npm downloads" numbers in Feb–Mar 2026 coverage were early/incorrect descriptions of the program; they are not on the program page or in the Terms. Do not put stars on screen.

**Source:** https://claude.com/contact-sales/claude-for-oss; https://www.anthropic.com/claude-for-oss-terms (§2, §8) — both 2026-11-22

---

## 3. What you get, when it starts, what happens at the end

- **Benefit:** a complimentary subscription to **Claude Ultra** for **six months** (Terms §1). Program page: "6 months of Claude Ultra on us."
- **Value:** $200/month × 6 = **$1,200** at list price. This is arithmetic, not an Anthropic-quoted figure.
- **When the 6 months start:** **on the date you activate**, not the date you apply or are approved. Terms §4.2: "active for six consecutive months beginning on the date you activate your subscription." Straight from §4.2.
- **Activation deadline:** you must use the unique activation link **within 90 days** of receiving it; unactivated links expire and the subscription is forfeited (§4.1).
- **Cost during the period:** no charge for the base Ultra subscription. **Overages are not free** — "you may be charged for overages in accordance with Anthropic's standard overage pricing" (§4.2).
- **At the end (two cases, §4.1 + §4.3):**
  - If you had **no paid plan**: your account **returns to the free plan**.
  - If you had a **paid plan**: it was **paused** during the benefit and **resumes at your then-current plan and rate** unless you cancel; Anthropic emails **at least 30 days before** billing resumes.
- **Auto-renew?** **No.** §4.3: the complimentary subscription "does not renew automatically" unless Anthropic chooses to extend. It is not a rolling free plan.
- **Re-apply?** Yes, allowed after a benefit period ends, if the program is still accepting applications (§1, §4.3).
- **One per person**, non-transferable, no cash value, no account sharing (§1, §6).
- **Tax:** "You are solely responsible for determining any tax obligations arising from your receipt of the Program subscription." No tax docs unless legally required (§4.2).

**Source:** https://www.anthropic.com/claude-for-oss-terms (§4.1–4.3) — 2026-11-22; https://claude.com/contact-sales/claude-for-oss

---

## 4. Cap, and how spots are allocated

- **Cap: 10,000 approved recipients.** Terms §1: "The Program is limited to 10,000 approved recipients unless this cap is increased by Anthropic."
- **Rolling, not first-come-first-served in a queue sense:** "Applications will be reviewed on a rolling basis until either the recipient cap is reached or the Program application period closes, whichever occurs first."
- **Approval is discretionary, not threshold-passing:** §3.2 — meeting a threshold "does not guarantee acceptance"; Anthropic evaluates "the nature, substance, and quality" of contributions and may discount trivial, automated, duplicative or inflated activity. **Decisions are final, no appeal.**
- **Silence ≠ rejection:** Anthropic "will contact you only if your application is approved" and sends no rejection notices; no review timeline is promised (§3.1).
- Anthropic may **increase, reduce, or close** the program at any time without notice (§1, §9).

**Source:** https://www.anthropic.com/claude-for-oss-terms (§1, §3.1, §3.2, §9) — 2026-11-22

---

## 5. Claude Ultra facts — price, contents, official multiple, the rename

**Price:** **$200/month**, monthly billing only (no annual option). Web price; mobile app-store pricing may differ.
*(Help Center "What is the Ultra plan?", updated "over a week ago" as of 2026-11-22.)*

**What Ultra includes (official):**
- **10× the Pro plan's usage every week**
- **No five-hour limit — for verified accounts only.** Unverified accounts get a temporary 5-hour limit until Anthropic's automatic verification clears it. Verification is based on account and payment history; verifying a phone number at checkout does **not** remove it.
- Priority access to new models/features
- Claude Code access
- Longer multi-step tasks (Cowork)
- **$200/month in API credits** (up from $100 on Max) — per the pricing page
- Weekly limit applies across all models, **plus a separate weekly limit for Fable** (50% of weekly limits per pricing table)
- Additional capacity/fair-use caps may apply at Anthropic's discretion

**The official usage multiple — this is the trap:** the current, official number is **10× Pro per week**, not 20×. The old "20×" was the **five-hour-session** multiple on the old Max 20x plan. Anthropic says weekly limits did **not** change in the rename; the page now just publishes the weekly figure. So "20x Pro" is stale, and if you say a multiple on screen, **10× Pro weekly** is the defensible one.

**The rename (exact wording):**
- Date: **2026-10-30** (announced on Anthropic's @claudeai X account; pricing page and Help Center updated the same day).
- Help Center wording: *"The Max 20x plan is now called the Ultra plan. Existing Max 20x subscribers move to Ultra automatically, with no price change. Ultra includes 10 times the Pro plan's usage every week and has no five-hour limit, for verified accounts."*
- Announced pairing: **Max 5x → Max, Max 20x → Ultra**; prices unchanged ($100 / $200).
- Practical effect: the $200 tier is the same tier the OSS program always granted — only the label changed. Program page copy moved from "Max 20x" to "Ultra".

**Max vs Pro vs Ultra (usage):**

| Plan | 5-hour | Weekly | Price |
|---|---|---|---|
| Free | Limited | Limited | $0 |
| Pro | 1× | 1× | $20/mo ($17/mo annual, $200 up front) |
| Max | 5× | 5× | $100/mo |
| Ultra | No limit (verified) | 10× | $200/mo |

**Source:** https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan (2026-11-22); https://claude.com/pricing (2026-11-22)

---

## 6. Current plan line-up and prices (as of 2026-11-22)

| Plan | Price | Position |
|---|---|---|
| **Free** | $0 | limited usage every 5 hours and weekly |
| **Pro** | **$20/month**; $17/month equivalent on annual ($200 billed up front) | 1× Pro usage; Claude Code included |
| **Max** | **$100/month** | 5× Pro usage every 5 hours and every week; $100/mo API credits; Fable up to half weekly limit |
| **Ultra** | **$200/month** | no 5-hour limit (verified); 10× Pro weekly; $200/mo API credits |

Dates: Pro $20 and Max $100 predate this story and are unchanged; **Max 5x → Max** and **Max 20x → Ultra** took effect **2026-10-30**. Prices exclude tax. Plans/prices "subject to change at Anthropic's discretion."

**Source:** https://claude.com/pricing; https://support.claude.com/en/articles/8325606-what-is-the-pro-plan; https://support.claude.com/en/articles/11049741-what-is-the-max-plan — all 2026-11-22

---

## 7. How to apply — actual steps in order

1. Go to **https://claude.com/contact-sales/claude-for-oss** (or `claude.com/open-source-max`) and click **Apply now**.
2. **Sign in with your GitHub account** (OAuth). This is how eligibility is verified and how Anthropic gets your email.
3. Submit:
   - your **email address** (the activation link goes here — practically, the GitHub-associated address),
   - a **brief description of how you plan to use the subscription**,
   - a **brief explanation (max 500 words) of why you qualify**. Ecosystem Impact Track applicants use this field to argue ecosystem significance.
4. **Rolling review**, no promised timeline. Anthropic contacts **approved applicants only**; no rejection emails. Don't resubmit — duplicates are disregarded and can hurt you.
5. If approved: you get an **email with a unique activation link**. **Activate within 90 days** or it's forfeited.
6. On activation your **6-month clock starts**. Existing paid plan is paused; existing free account is upgraded.
7. At month 6: free plan resumes, or your paused paid plan resumes (30 days' notice before billing). Cancel before renewal if you don't want to pay.

**Steps 1–7 source:** https://www.anthropic.com/claude-for-oss-terms (§3.1, §4.1–4.3); https://claude.com/contact-sales/claude-for-oss — 2026-11-22. The accepted-applicant account (Medium, 2026-03-04, secondary) matches: sign in with GitHub → form → acceptance email.

---

## 8. Where "completely free" is misleading

Things that make the framing softer than the reel's line:

1. **It is not open to everyone.** Five specific tracks, or a discretionary "ecosystem impact" argument. Most developers do not qualify.
2. **Approval is discretionary and can be refused even if you clear a threshold** — Terms §3.2, decisions final, no appeal.
3. **Hard cap of 10,000 recipients**, and Anthropic can lower or close it whenever it likes, without notice, including applications already pending.
4. **Successful applicants are the only ones told.** No rejection notice, no timeline — silence is not a decision.
5. **You must be 18+, have a GitHub account at least 2 years old, and public OSS activity in the last 90 days**, and live somewhere Claude.ai is available.
6. **Overages are billed.** "Free" covers the base subscription, not usage beyond Ultra's limits.
7. **It ends, and billing can resume.** If you were paying, your old plan resumes automatically at its old rate unless you cancel. You get 30 days' notice but expiration does not depend on you receiving it.
8. **You must activate within 90 days** or lose it.
9. **Tax is on you**; Anthropic gives no tax treatment or documentation.
10. **Not transferable, no cash value, individual use only** — it can't be given to a team or a company.
11. **"Free" is a $1,200 list-value grant, not cash** — and if you wouldn't otherwise buy Ultra, the saving is theoretical.
12. **It is not US-only** — Terms §12: open worldwide, subject to sanctions/availability restrictions and local law. (One early secondary source speculated about China; the Terms say worldwide with the standard restrictions.)
13. **API credits during the grant are unverified.** The Ultra plan normally includes $200/month in API credits, but neither the program page nor the Terms mention credits, and one secondary source (DataCamp) states the grant "covers the subscription, not API credits." Don't claim API credits on screen.

---

## Voice-script claims — verdicts

### 1. "Anthropic is giving away six months of Claude Ultra, completely free"
**TRUE WITH CONDITIONS.**
The offer is real and current: six months of Claude Ultra at no cost, on the program page today (https://claude.com/contact-sales/claude-for-oss). But it is not a giveaway to viewers: you must qualify under one of five tracks, apply, be approved at Anthropic's sole discretion, and be within the 10,000-recipient cap. Overages are billed and the six months start on activation, not approval. "Completely free" is accurate only for the base subscription of an approved applicant.
**Must fix on screen:** the word "free" needs the qualifier "if you're approved" or "for open-source maintainers".

### 2. "somehow nobody's talking about it"
**MISLEADING — do not use.**
Demonstrably false. The program was announced 2026-02-26 and covered the same week by The Deep View (2026-03-03), a widely shared Medium acceptance post (2026-03-04), Reddit r/claude, YouTube explainers, and multiple Instagram reels. The July 8 expansion post drew 820K+ views. It is a nine-month-old, heavily covered program. Claiming nobody is talking about it is the kind of line that gets a reel ratio'd by maintainers who have been using it since March.
Safer framing: "this has been running since February and most people still don't know it exists" — still a claim, but about awareness, not coverage. Or drop it.

### 3. "That's their top plan, the most usage you can get on Claude"
**TRUE WITH CONDITIONS.**
Ultra is Anthropic's highest **individual consumer** plan at $200/month, above Pro ($20) and Max ($100), with 10× Pro's weekly usage and no five-hour limit for verified accounts. Conditions: Team and Enterprise plans exist for organisations, and API usage is separate and metered; "most usage" means most included usage on a personal subscription plan, and the no-5-hour-limit part only applies once your account is verified. Since 2026-10-30 this plan is called **Ultra**; before that it was **Max 20x**.
**Source:** https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan; https://claude.com/pricing

### 4. "Way more messages, way more coding, and you'll hit limits way less"
**TRUE WITH CONDITIONS.**
Accurate in direction: 10× Pro's weekly usage, Claude Code included, priority access, and no 5-hour session limit for verified accounts — so in practice you hit limits far less than on Pro or Max. But Ultra **still has limits**: a weekly cap across all models, a **separate weekly Fable limit**, and Anthropic reserves the right to apply further capacity caps at its discretion. "Way more coding" is fair because Claude Code is included. Avoid implying "unlimited".
**Source:** https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan (2026-11-22)

### Also relevant — the CTA "Comment free and I'll send you the link"
Fine mechanically, but put the real URL on screen, don't imply an exclusive hookup: **claude.com/contact-sales/claude-for-oss**.

---

## Source list

Primary (all checked 2026-11-22):
- https://claude.com/contact-sales/claude-for-oss — program page, eligibility, post-period behaviour
- https://www.anthropic.com/claude-for-oss-terms — full Terms (cap, tracks, activation, renewal, tax)
- https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan — Ultra price, 10× weekly, no 5-hour limit, rename wording
- https://support.claude.com/en/articles/11049741-what-is-the-max-plan — Max $100, 5×
- https://support.claude.com/en/articles/8325606-what-is-the-pro-plan — Pro $20
- https://claude.com/pricing — full line-up, API credits, Fable limits

Secondary (dates/figures not on Anthropic pages):
- https://www.thedeepview.com/articles/open-source-community-gets-a-claude-sized-gift — 2026-03-03, launch coverage
- https://explainx.ai/blog/claude-for-open-source-expanded-max-20x-july-2026 — 2026-07-08 expansion, cap confirmation, 2026-08-11 status check
- https://medium.com/@dan.avila7/i-got-selected-for-claude-for-open-source-program-heres-how-you-can-apply-too-1024da17ef31 — 2026-03-04, accepted applicant walkthrough
- https://x.com/lydiahallie/status/2027129030571634721 — 2026-02-26 announcement post (timestamp decoded from post ID)

**Could not load / not found:** `anthropic.com/news/claude-for-open-source` (404), `anthropic.com/programs/claude-for-open-source` (404), `anthropic.com/contact-sales/claude-for-oss` (404 — that path only exists on claude.com). No dedicated anthropic.com/news announcement exists for this program; launch dating therefore rests on the X posts plus press coverage, labelled above.
