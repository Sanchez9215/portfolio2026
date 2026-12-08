# Software case study — story facts

Source material for copy, in the user's words. Never cut. Read when writing copy.

Story facts from the user's own brain dumps — source material for copy, not copy itself. Add new dumps here as they come.

**Example product + data rules (confirmed):** every case-study embed shows one product, Microsoft 365 E3 (`CASE_STUDY_SKU`) — not over-assigned, with unassigned seats and a spread of inactive employees. Inactive = 90+ days; seats assigned <90 days ago can't be inactive; inactive days run 91–365, skewed toward 90; never-signed-in seats show days since assigned. "Terminated" stays (matches HR status/field names). The dataset must keep an example of every state (over-assigned, underutilized, critical, healthy, unassigned, terminated holding licenses).

**Profile views (Employee / Device / Financial) — two purposes**
1. **System of record.** Profiles are asset records (one per domain). To be a true source of truth they hold the asset's identity, ownership and lifecycle state, plus its **relationships to other assets**. Employee and Device views were the entry points to those connections. (Relationships = asset relationships; governance is the separate layer of rules/approvals/audit around them.)
2. **Reclamation.** Sort by last active + a quick reclaim button. The first take on Inactive License Distribution, and the most concentrated version of the core workflow.

**How the user works:** grab the two ends, place them together, then carve out complexity and limitations, which keeps the work as close to the initial path as possible.

**Reclaim criteria:** 90 days no activity = safe to take; terminated employees = the other immediately safe set.

**Scope adaptation (another one, like SaaS-only / Opportunity / over-assignment-only):** approval workflow was out of scope. Reclamation itself wasn't reachable in this first take, so the reclaim button tested direction only. The goal of this release: get teams to the list of critical employees. Reclamation or full automation came after (or faster). Device relationships were next up because of the timeline.

**Path to final design:** the safe-to-reclaim list (inactive + terminated) is huge, so teams needed to focus it. Department / business unit / cost center narrow it into something actionable, which is how the final design is reached.

**Per-tab roles:** Employee = SAM + IT Ops (licenses still assigned to offboarded staff). Device = IT Ops + SAM (installs with no entitlement, a compliance exposure). Financial = Finance (cost center, contract context).

**What shipped vs. parked:** the profile screens (Lifecycle / Employees / Financial / Devices tabs) are the system of record from the start, never a later pivot: header = identity (name, publisher, category, description), owner cards = ownership, Lifecycle tab = lifecycle state, other tabs = relationships. Reclaim button is on **Employees and Devices** (not Financial). **Financial parked:** the data lives scattered across emails, purchase orders, Slack — needs its own solution (upload documents to assemble the financial picture), a later initiative. **Devices parked:** scanning for devices with the software is its own complex initiative. **Employees focused in** — the first take's table already carries a Department column, which the Inactive License Distribution intro turns into the narrowing step (department / business unit / cost center).

**Why reclaim lives on the profile tabs:** it's the most natural starting point — no moving to other pages or away from the insight that prompts action; as few steps between seeing waste and acting as possible. **Financial parked, reworded:** data scattered across unstructured sources (emails, purchase orders), so any financial view would be incomplete and an incomplete picture can mislead. **Approval workflow:** a natural step between reclaim and full automation, cut for timeline; ship fast to fix fast and deliver more value on the next run. **Copy split (confirmed):** the "system of record across every domain" purpose belongs in the Software Profile intro; Unifying Systems introduces only the relationship layer (the other half of profiles) and why a complete set of relationships matters to SAM teams. Don't mention "carving out" in section copy — tie to focusing efforts instead. Don't name Slack. Intro timeline "Q2 2025" confirmed accurate.

**Beat 20 (Unifying Systems) rewrite — confirmed: TWO sections** (Unifying Systems, Setting a Blueprint). A tie into the new Inactive License Distribution intro is needed — the department payoff lives there, not here. Open: exact tie wording.

**Wrap-up story points (user brain dump, confirmed facts — placement still open):** the online version stays concise (no Parallel Prototyping deep-dive; AI-assisted workflow at most a very short mention).
1. **Financial descoped → Opportunity.** Contracts, history, policies, terms and exact spend/prices couldn't be fully obtained. Removing financial data entirely would have stripped the monetary dimension, so I met the Director of Product: price per seat × inactive licenses (90+ days no activity). Everything is based on this.
2. **Data coverage cut to Microsoft + ServiceNow.** Near the end of Profile designs: Flexera and Zscaler data would be missing (add both logos near Data Limitations; ServiceNow logo also missing). Data must move bronze → silver → gold (user's understanding: clean + accurate; not a Data Ops expert). Only Microsoft and ServiceNow covered: customers used them, value held, a large share of spend sits there (esp. Microsoft). Blocked the wider portfolio view; designs were made for all software types, so other sources = plug-and-go with some adjustments. This is what shipped.
3. **Overview revisit.** After All Software's final design introduced tags/status/decision-making, the Overview got the same; late in final reviews, items were removed from Overview to make room for the Insights view. User wants one sentence; wants suggestions.
4. **Publisher logos (maybe).** Engineers pushed back (worried about the source). No library found; scoped ~30 logos (covers ~80–90% of F500 publishers) + an empty-state design; plan to add logos by popularity of logo-less products with an engineer's help. Eased engineering's concern, made software easier to find. User unsure whether to include.

**Compliance scope (user):** the agreed focus was over-assignment, the easiest to scan for and identify, but the team stayed open to including whatever integration work would later make available: software in use with no contract or proper assignment, double purchases, etc. Don't add that much detail to page copy.

**Compliance timing (user):** the openness was about what the team would discover while the integration work was happening, not about integrations growing.

**Contract terms (user):** not only commitments and exit terms, but also contract history, forecast, discounts, credits, etc. Designs assumed this data would arrive; the team then saw it needed its own initiative (2026-12-08).

**"The Problem" sources (user-supplied, 2026-12-08):** $19.8M https://zylo.com/blog/how-much-wasted-on-saas-spend ; 50% https://nexthink.com/press/half-of-software-licenses-goes-unused-by-employees-wasting-businesses-billions ; 27% https://www.businesswire.com/news/home/20250715719318/en/New-Azul-and-ITAM-Forum-Survey-Reveals-1-in-4-Organizations-Spend-More-Than-%24500000-Annually-Resolving-Software-License-Non-Compliance . Use only these links.

**Tense (user, 2026-12-08):** the work happened in the past; write case study copy in past tense. Present only for what's still true today. Descriptions short; the headline carries at least a bit of the why, without being too literal.

**Product after the MVP (user, 2026-12-08):** the lifecycle and asset connections claimed in Impact's "A New Revenue Line" came later; this work was the foundation and first iteration.

**Overview Revisit correction (user, 2026-12-08; replaces "make room for the Insights view" in item 3 above):** nothing was trimmed to make room. Insights is in a completely different area of the product. It always reflected the aggregate insights discovered after bringing the data in and providing observability; that was the next step, so the same data in Overview cards would be repeated.

**After Overview Prototype 2 review (user, 2026-12-04; corrects "SaaS-only, other models scoped out"):** still in discovery while integration work was getting started. Enterprise SaaS would be the main focus, mainly because most of the money is concentrated there; anything else we got visibility into would go in too. So designs continued with the other license models in mind (also needed later). **Financial data was descoped later, after Unifying Systems**, not right after Prototype 2.

**Unused cost vs. financial descoping (user, 2026-12-04; two separate things):** unused / inactive cost must be introduced **before All Software**, so readers reach the final designs already knowing it. The financial descoping (after Unifying Systems) is strictly contract details, history etc. (what the profile's Financial tab prototype shows), not the unused cost figures. Open: whether renewal date and total spend were actually available (conflicts with item 1 above, "exact spend/prices couldn't be fully obtained").

**Seat price source (user, 2026-12-04):** the user was told it could be figured out; not clear how it was ultimately obtained (online, from customers, or through the first Microsoft integrations). Don't claim a specific source in copy.

**Financial data, current account (user, 2026-12-04; replaces 'defined a cost layer so we wouldn't be blocked'):** early designs assumed financial data would arrive with integrations. It didn't, so leadership and the user calculated cost rather than cut it. Renewal dates did come through (a Data Ops priority; user: 'i think somehow'). Total Spend ended up calculated from seat price. The Unifying Systems 'Financial Data / Descoped' card stays as is.

**Cost formulas (user confirmed, 2026-12-04):** Total Spend = seat price x purchased. Unused cost (from an early design) = (unassigned waste per month x 12) + (inactive waste per month x 12); that design's 'Assigned & Unused' was later renamed 'Inactive'. Earlier designs' cost figures assumed integration data; don't announce the seat-price basis before the financial descoping.

**Closing facts (user confirmed all, 2026-12-07):** software views were used in enterprise sales conversations; the work later contributed to millions in unused license savings for customers like Broadcom; it opened a new line of revenue for XOPS; a later phase added portfolio (Insights) dashboards comparing vendors. Next Steps = that Insights phase, shown with the Insights designs.

**Impact, two parts (user, 2026-12-07):** (1) Software became a new line of revenue: a software module sold to current or new customers for observability into their software licenses / portfolios. It was a sales driver, a new tool that made teams excited because the pain point loses a lot of money ("sales conversations" is too weak). (2) Existing automated workflows became more valuable: onboarding can assign the correct licenses for a role along with the device, so employees are ready on day one; offboarding recovers those licenses.

**Broadcom savings source (user-supplied):** WSJ, https://www.wsj.com/articles/it-departments-are-overloaded-with-busy-work-can-ai-change-that-19a9f667 (print Aug 18, 2025). Broadcom's Stanley Toh says eliminating unused software license spend is millions of dollars in savings each year. Software Asset Manager agent: user confirms it grew from this work (every new XOPS domain started with observability).

**Compliance order (user, 2026-12-07):** over-assignment was always part of compliance, including in Overview Prototype 2; the decision to make it the main focus came after Prototype 2.

**Table Close-Up (user, 2026-12-07):** keep it. It exists to show the tooltip content in detail; it needs a new label about transparency / building trust. Lifecycle Timeline's three blocks stay for now.
