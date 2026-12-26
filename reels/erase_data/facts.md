# erase_data — facts on screen and in the voice

Researched **2026-11-22** from the repository itself (README, STATUS.md, LICENSE, GitHub API). Every row is something
that could appear on screen or in the voice. Nothing here was tested by us — we did not run the skill.

`claim | value | source | checked`

| Claim (on screen / in the voice) | Value | Source | Checked |
|---|---|---|---|
| Repo name and URL | `github.com/k7cfo/remove-your-data` | https://github.com/k7cfo/remove-your-data | 2026-11-22 |
| Author | Nick Newsom (@k7cfo) | Repo owner; README | 2026-11-22 |
| Licence | Apache-2.0, public repo, not archived | https://github.com/k7cfo/remove-your-data/blob/master/LICENSE | 2026-11-22 |
| Stars · forks · commits | **202 · 16 · 53** | https://github.com/k7cfo/remove-your-data ; https://api.github.com/repos/k7cfo/remove-your-data | 2026-11-22 |
| Positioning line | "Delete yourself from data brokers for $0. Just point your AI at it." | README, line 3 | 2026-11-22 |
| Agents it runs in | Grok Bot, Claude Code, Codex, Cursor, Hermes, OpenClaw | README | 2026-11-22 |
| How you start it | Paste the repo URL into the agent and say "remove my data from people-search sites". The repo **is** the skill — nothing to install or build. | README | 2026-11-22 |
| "It's completely free" | True for the skill and the opt-outs: **$0**, no deletion service, no fee. Whatever agent host you run it in is your own setup and is **not priced in this reel**. | README ("$0", "$0 paid to removal services") | 2026-11-22 |
| "Delete **all** your personal information from the internet" | Scoped down on screen: it removes **people-search-site and data-broker listings the agent can find and file**. It does not remove your own site, news coverage or social posts. | README ("removes a person's listings from people-search sites and data brokers") | 2026-11-22 |
| "Dozens of sites" | Safe phrasing. No exact count is claimed anywhere. | README; reference script ("dozens of websites") | 2026-11-22 |
| A fixed broker count | **Not shown as a statistic.** README: "This project does not keep a fixed broker count. It covers what the agent can find and file, plus the broker playbook." `STATUS.md` is a per-**family** table of about 50 rows (header and legend included) — a registry, not a coverage number. | README; `STATUS.md` | 2026-11-22 |
| One form, many brands | PeopleConnect is one suppression covering **Intelius, TruthFinder, Instant Checkmate, US Search** | `STATUS.md` | 2026-11-22 |
| Broker names used as examples on screen | Whitepages, Spokeo, MyLife, Radaris, Intelius, TruthFinder, BeenVerified, PeopleFinders and the other 17 in the scan grid are all rows in the repo's broker registry (`STATUS.md`), not claims about coverage or results | `STATUS.md` | 2026-11-22 |
| Report counts (gone 12 · pending 21 · leftover 4 · overdue 1) | **Illustrative, tagged `example data`.** Only the 12-gone figure is the author's; the 21/4/1 split is ours to make the card sum to the 38 example listings found | Author's 12; our illustration | 2026-11-22 |
| "It finds every data broker" | Every one it can find and file — registry family by family plus its own search. "Every" on screen reads "the brokers it can find". | README | 2026-11-22 |
| It files the opt-outs itself | First-party opt-outs sent **from the person's own email**, then it answers verification links/codes and broker replies, and logs each request | README | 2026-11-22 |
| Where the log lives | Local SQLite log in a workspace **outside the git clone**. **No telemetry.** | README | 2026-11-22 |
| Legal deletion request | Formal request filed where a statute applies, with the deadline tracked | README | 2026-11-22 |
| CCPA/CPRA deletion clock | **~45 days**, **+45 with notice** | README (legal section) | 2026-11-22 |
| GDPR / UK GDPR deletion clock | **1 month** | README (legal section) | 2026-11-22 |
| When the clock starts | **The date the company received the request** — not the date it was sent | README (state privacy-law clocks) | 2026-11-22 |
| California route | **DROP** — https://privacy.ca.gov/drop/ — the agent walks it and fills what it can; **one identity check is done by the person, as the state requires**. Recheck at **45 days**, 90-day status. | README; DROP notes in repo | 2026-11-22 |
| Regulator complaint | `templates/regulator-complaint.md` exists for escalation after the clock. **The person sends it; the agent never auto-sends.** On screen: `drafted — you send it`. | `templates/regulator-complaint.md` in repo | 2026-11-22 |
| Re-check cadence | Default **168 h / weekly**. Re-scans run **when the agent runs**, or on a schedule if the host has a scheduler. | README | 2026-11-22 |
| Primary interface | A **results card in chat** after every pass | README | 2026-11-22 |
| Dashboard | **Optional**, localhost, **read-only**: `ryd.py serve` → `127.0.0.1:8765`. Shown as a small row tagged `optional`, never as the main screen. | README | 2026-11-22 |
| Household | Covers spouse / parent / kid, each with **their own email**, filed **as that person** | README | 2026-11-22 |
| Optional leftover scan | SerpApi search of stale results; free tier **250 searches/month**; **watch-only, never files anything** | README, citing https://serpapi.com/pricing | README checked 2026-11-22 (pricing 2026-11-14) |
| **Author's results — author's result, not ours** | 12 data brokers confirmed gone (including Whitepages, MyLife, Spokeo, Intelius, TruthFinder), 20+ opt-outs and legal requests filed, 1,300+ checks logged, $0 paid — **after 79 days**, author's own setup (Nov 2026) | README / author's infographic | 2026-11-22 (posted Nov 2026) |
| Comparison prices — **paid services, checked 2026-11-14** | DeleteMe **$129/yr** · Incogni **$95.88/yr** · Optery **$39/yr** · Kanary **$250/yr** · Aura **$144 first year** · Privacy Bee **~$8/mo billed yearly** · EasyOptOuts **$19.99** — one US adult | README comparison table | 2026-11-14 (paid services, one US adult) |
| Caveat the reel says out loud | Listings **come back** — that is why it re-checks. Paid services win on hands-off operation and human support. | README; author's framing | 2026-11-22 |
| Disclaimer | "**This is not legal advice.**" | README | 2026-11-22 |

## Status per script line (the voice is the reference's verbatim)

| Script line | Verdict |
|---|---|
| "delete all your personal information from the internet… completely free" | **true with conditions** — broker/people-search listings it can file, $0; the host is yours. Scoped on screen. |
| "name, home address, phone number, and even your family details… on dozens of websites" | true — safe phrasing; no count. |
| "install this free skill into your Claude Code… answer a couple quick questions" | true — one of six hosts named; intake is where you live + the person's details. |
| "find every data broker and people-search site that lists you" | **true with conditions** — every one it can find and file. |
| "open their removal forms and file the request one by one" | true. |
| "writes legal deletion requests under your country's privacy laws and tracks the deadline" | true. |
| "once the deadline passes, it goes back to check the listing has really gone" | true — re-check after the clock. |
| "if a company ignores you, it can draft a complaint to the regulator" | true — drafted, **the person sends it**. |
| "checks back every week" | true — 168 h default, when the agent runs. |
| "tracks all the progress on a dashboard" | **true with conditions** — the chat card is the interface; the dashboard is optional and read-only. On screen it carries `optional`. |

## Not on screen, on purpose

- **Any fixed broker count** ("500+ brokers", "covers 200 sites"). README refuses one. "Dozens of sites" is the safe
  phrasing and it is what the reference already says.
- **The author's 12 / 20+ / 1,300+ without the `author's numbers` tag**, or framed as our test. We did not run it.
- **A price comparison punchline.** The paid numbers appear only as the honest caveat, tagged **paid services, checked
  2026-11-14** — not as "we beat them".
- **Stars, forks and commits in the voice.** They go stale; mono line on screen only.
- **Any claim that this reel was produced with the skill**, or that a listed person agreed to appear.
