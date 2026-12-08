# Portfolio — Decisions

## Software Observability

Decisions from the wrap-up session (2026-12-03): what was decided, why, and what it adds to the longer, presented case study.

**Keep straight when presenting:** the Unused / Inactive / Unassigned cost split existed in the real designs (it had been missed in the rebuild). The Inactive count column, the new column order and hiding Category are revisions made now, in review. Present those as a later critique and iteration, not as what shipped. The Renewal date-on-hover is the opposite: present it as what shipped.

### Story

| Decision | Why | Use in the longer case study |
|---|---|---|
| Focusing the MVP states needs only | Solutions listed as requirements appear before they are discovered | Shows problem framing kept separate from solutioning |
| SaaS became the main focus after Overview Prototype 2. The other license models didn't evolve in much depth, but I kept them and fleshed them out as far as I understood them at the time | That is the real order of events | Focus set by where the money is, without dropping the rest |
| The dollar value survived losing reliable contract and financial data, as price per seat × (inactive + unassigned), meaning total waste; agreed with the Director of Product | Dropping financials would have removed the value of the product | A constraint turned into a usable measure, with a cross-functional partner |
| Priority mountain keeps the faded "later" items, worded as needs | Only the top items needed to change | Shows what was deliberately deferred |

### Terminology

| Decision | Why | Use in the longer case study |
|---|---|---|
| "Opportunity" became **Unused Cost**, then **Total Unused Cost** (inactive + unassigned), with **Inactive Cost** and **Unassigned Cost** as its parts; renamed on every screen | "Opportunity" meant two things and read as if all of it could be reclaimed. "Unused" sat too close to "Inactive"; "Total" says it is a sum | The clearest language-evolution story: Underutilized License Cost → Opportunity → Unused Cost → Total Unused Cost |
| Short labels where the meaning survives ("Purchased" for "Licenses Purchased" in All Software); the longer "Total Unused Cost" where clarity needs it; "Cost" stays in the name | Space is limited, but a label must not be confused with its neighbour | Naming trade-off: clarity before width |
| The old prototype keeps "Underutilized License Cost" | It is the starting point of the terminology story | Gives the "before" for the presentation |
| Department figures read Inactive Cost; terminated-employee figures read **Terminated Cost**; the toggle reads Count / Cost | Terminated licenses are counted whether or not they are inactive, so they are a different measure | Shows precision: a label must match what is counted |
| Cost tooltips show their calculation | A money figure needs to show how it was worked out | Trust in data as a design requirement |
| The profile note reads "Explicit Unused Licenses": reclaim the inactive, reassign or stop buying the unassigned | "Reclaimable" was wrong for unassigned licenses | Each kind of waste has its own action |

Caution: Terminated Cost overlaps Inactive Cost, so the two must never be added together.

### All Software table

| Decision | Why | Use in the longer case study |
|---|---|---|
| Show all three costs, sorted by Inactive Cost | The point is what can be saved by reclaiming; unassigned can be the larger share and cannot be reclaimed | Default ranking tied to the action the user can take |
| Design for SAM, Finance and IT Ops: the table finds which title needs attention, the profile explains why and what to do | One view serves three roles; detail belongs one level down | Information hierarchy across table and profile |
| Add an Inactive license count | Utilization is only a ratio and cost is skewed by price; IT Ops needs the size of the work | A role-driven column: only 4 titles are top 10 by both inactive cost and inactive count (sample data) |
| The Inactive count carries its share of **Assigned** | Inactive is a breakdown of Assigned. It mirrors Utilization, but not everyone knows Utilization is active ÷ assigned. Share of Purchased was proposed and rejected | Chose readability over removing a repeat: no mental math for the reader |
| Order: Software, Vendor, Renewal, Purchased, Assigned, Inactive, Utilization, Inactive Cost, Unassigned Cost, Total Unused Cost, Total Spend | Who charges you → how urgent → owned, handed out, unused, rate → money. Renewal was too far right to do its job | Column order as a designed reading path |
| Vendor sits right after Software | It is who is charging you | Priority set by the user's question |
| Category hidden | It did no work at this point | Removing something previously justified, once the hierarchy was clearer |
| Perpetual titles left out | The product focus is SaaS; they also showed more unused cost than spend | Scope applied consistently, and a data sanity check that caught a misleading figure |
| Renewal sits third, right after Vendor | It dictates how urgent the reclaim decision is; at the far right it was out of view | Critical data placed by decision weight, not by data type |
| Renewal shows only the countdown tag; the full date appears on hover, in a small tooltip above the tag | The countdown carries the urgency; the date took too much room | Present as what shipped. Never tested; wish I could have |
| All cost columns stay for now, including Inactive Cost | Inactive Cost is what can actually be reclaimed. Breakdowns are natural, though they take a lot of space | Open tension to name: breakdown versus width |
| One Renewal callout: "Renewal Countdown", "A countdown shows urgency at a glance, with the full date on hover." | The copy has to match what the column shows | — |

### Table Close-Up

| Decision | Why | Use in the longer case study |
|---|---|---|
| Table frame hidden; the section keeps its headline and the tooltip cards, 64px apart | The section is about tooltips, and the table repeated the final design shown just above | Cutting a repeat so one idea lands |
| Cards follow the table's order: Renewal, Utilization, Total Unused Cost | Same reading order as the table | — |
