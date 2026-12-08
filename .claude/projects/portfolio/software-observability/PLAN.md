# Software case study — plan

Facts for copy: `story-facts.md`. Older plans: `earlier-plans.md`. Below, "this file"/"above"/"brain dump" refer to those two.

## Finish list
Remove an item once the user approves it.
1. Move the final prototype into the What Shipped section
2. Delete hidden sections (keep Next Steps)
3. Push to production
4. After launch: Calculating Cost, shorter copy
5. Closing: Next Steps with Insights designs (on hold); Impact is done

## Ending order (user, 2026-12-08; replaces items 9–10 of "Story order" below)
Inactive License Distribution → Software Overview Revisit → What Shipped → final design cut down to Microsoft and ServiceNow → Impact.
- Overview Revisit takes Data Limitations' layout: text left, Overview on the right transforming smoothly into the final version. Animation is built last.
- Reason for the revisit: early Insights discussions showed keeping those cards would repeat them in Insights.
- The final prototype lists only Microsoft and ServiceNow software. What Shipped says version 1 completed only those two, others in progress, without listing them.
- Next Steps stays hidden for now.

## Wrap-up: storyline review (current state — start from progress.md's "PICK UP HERE" entry)

**Session goal (user's words):** wrap up the whole case study. (1) Introduce the missing important points and tie sections together so they bridge smoothly and rationally, reviewed through a product design recruiter / hiring manager lens; the storyline must be sane and impactful. (2) Then add the final slides (repeat impact points, reflection, next steps). (3) Then an overall case study sanity / storyline check. Once points are identified, refine copy to be concise. Delete unused things once we finish.

**User clarifications on the brain dump above**
- Bronze/silver/gold and "in my head" were context for the agent, never page copy.
- Point 3 is two separate moments: tags carried back to the Overview (after All Software's final design; one sentence at the end of All Software View) and the Insights cut (final reviews; stays in Overview Revisit at the end).
- Publisher logos: user said "ok" to the assessment (good engineering-partnership story, first thing to cut): one sentence in All Software View if length allows.
- **Focusing the MVP should be only requirements ("what we need" for this version).** Then design work; "how far can we go" belongs in Scoping the Flow; the Core Value Workflow is the concept that comes out of it. The financial opportunity calculation still needs a home (user asked for help).

**Root cause found:** the page runs in time order until Overview Prototype 2, then switches to screen by screen (each screen's final design included), so later pivots appear before the reader learns they happened.

**Timeline problems** (rows 1–6 applied; 7–9 open, for the full storyline check)

| # | Where | What doesn't fit | Proposed fix |
|---|---|---|---|
| 1 | Focusing the MVP (`priorityItems.ts`) | Solutions listed as requirements: seat price formula, status tags, department breakdown, renewal countdown, offboarding reclaim | State needs only |
| 2 | Focusing the MVP | Later limitations: contract terms, compliance narrowed to over-assignment | Move to the pivot beat |
| 3 | Focusing the MVP + Overview P2 intro | "SaaS only" appears, but this file says that scope came after Profile Prototype 1 | Question A |
| 4 | Core Value Workflow | Shows the formula and departments before either is discovered | Move after Scoping the Flow |
| 5 | All Software View | "Savings opportunity" appears unexplained | Pivot beat just before it |
| 6 | Lifecycle Timeline Prototype 1 | "Focus on our core value flow" would point ahead once the flow moves | Reword to "reclamation" |
| 7 | Overview Revisit | Says "Early Software Insights discussions"; the cut came at final reviews | Fix wording |
| 8 | Core Value Workflow + Inactive License Distribution | Once adjacent, both say waste concentrates in departments | Trim one |
| 9 | Overview P2 | Compliance "root cause" later narrowed to over-assignment, unexplained | Explain in pivot beat or "what shipped" |

**Names (user decision):** "cost per license" (not "seat price") and "licensing model" (not "billing model") in page copy.

**Applied 2026-12-04, copy since reviewed:** no Phase 1 Focus / Scope section; SaaS stays in Overview Prototype 2; new Calculating Cost section after Unifying Systems (cost basis not announced before it); Core value Workflow moved after Scoping the Flow. What Shipped covers the cut to Microsoft and ServiceNow data.

**Story order from the MVP on (approved by the user)**
1. Focusing the MVP (needs only): turns research into what this version must do, so each solution can appear later as worked out.
2. Overview Prototype 2: answers those needs, license model breakdown as focal point; sets up the next beat.
3. (No separate section here.)
4. All Software View: first use of the dollar value to rank software; the tags-carried-back sentence closes the intro description under the heading (user moved it up from the section's end).
5. Software Profile, Lifecycle Timeline, Unifying Systems: which software → why → history → relationships. Then NEW Calculating Cost: how cost survived the missing financial data.
6. Scoping the Flow: how far the product can act on its own; why end-to-end reclaim was left out.
7. Core Value Workflow: what remains after the cut (find waste, value it, narrow to who holds it).
8. Inactive License Distribution: delivers the narrowing step.
9. NEW what shipped (Microsoft + ServiceNow): the outcome after the full design.
10. Overview Revisit, Final Experience, closing: back to the start to show the change, then try it.

Data Limitations: add Zscaler + ServiceNow logos as expected sources, which "what shipped" pays off.

**Answered**
- **A.** SaaS-only came after Overview Prototype 2 (assumed "Overview"): license-model tabs designed, reviewed, scoped out.
- **B.** Money terms and table decisions: see `../DECISIONS.md` (supersedes "price × inactive" in the brain dump above).
- **C.** Mountain keeps the faded "later" items, worded as needs.

**All Software table + Table Close-Up (confirmed; build state in progress.md's "PICK UP HERE", rationale in `../DECISIONS.md`)**
- Columns: Software, Vendor, Renewal, Purchased, Assigned, Inactive (count + % of Assigned), Utilization, Inactive Cost, Unassigned Cost, Total Unused Cost, Total Spend. Sorted by Inactive Cost. Category hidden; perpetual titles left out.
- Renewal: countdown tag, full date on hover. Presented as what shipped.
- "Total Unused Cost" is the term on every screen; the old prototype keeps "Underutilized License Cost".
- Table Close-Up: headline + tooltip cards only (table frame hidden), cards in column order.
- What was built for All Software's final design (cost columns, column order, tags, logos) goes to the **final** Overview only, told as improvements carried back from All Software. Overview Prototype 2 keeps its own tables.
- Core Value Workflow "Surface Financial Impact" card uses **Inactive Cost**, not Total Unused Cost (matches All Software's sort).
- Table Close-Up content is only about tooltips that exist in the table; the Renewal column has a header tooltip, so its card stays.

**Still open from the first review** (not re-answered)
- Two Track Validation / cross-functional collaboration is hidden; only trace is one line in Blindspots.
- AI-assisted flow: already in Working Backwards + Data Limitations copy; proposed one Reflection card, nothing more mid-page (Parallel Prototyping stays out).
- Software Profile lacks the "system of record" intro idea; jump from All Software is abrupt.
- Design System Refinements hidden: no design-system/scale story.
- Final Experience (user decision): no separate section; the framed final Overview after Overview Revisit is the clickable final experience. `OverviewSpendLifecycleEmbed.tsx` is now unused (delete at wrap-up).
- Storyline check: Unifying Systems' Financial Data card (user: keep as is) and Calculating Cost give different reasons (needs its own initiative / data didn't arrive in time); confirm they read together. Overview Prototype 2's notes mention contract details that the page never revisits.
- Compliance copy vs screen mismatch (see Notes the user flagged, above).
- Closing (user decision): Impact → Next Steps, no Reflection. Impact uses the Core value Workflow step format; Next Steps shows the Insights designs (source still needed from the user). Existing versions are hidden behind `SHOW_CUT_SECTIONS`; the page currently ends on the framed final prototype.
- Goal cards depend on hidden Insights & Goals / Defining Success: recommended rewriting Impact so it doesn't need them.
- User to supply: velocity, Broadcom number, the metric cut between Prototype 1 and 2, $45M sourcing (this file says Zylo $19.8M).

**Not checked:** rendered screens and text inside images (review covered live page copy and most tooltip/diagram text). Read the `design` skill before building.
