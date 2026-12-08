# Software case study — progress

Current work only. Anything older or section-specific: `backlog.md`.

## Resume Context

### `software-observability` — story check fixes (PICK UP HERE, branch `software-1.3`, nothing committed)

**On pickup:** ask these three, in these words. Full story check is done; most fixes are applied.
1. **Contract terms.** Focusing the MVP shows "Contract terms" faded (later), then Overview Prototype 2's "Renewal Approach" callout says "Added contract details at the title level…". Were they designed anyway, or should the callout go?
2. **The Stakes** (top of page): OK to fix commas only, to "…no roadmap placement or momentum, risking a rushed, half-baked execution."?
3. **The Problem numbers** (top of page). $45M and 27% have no source in any version; 50% is credited to Nexthink with no link. Recommended: use $19.8M license waste ([Zylo](https://zylo.com/blog/how-much-wasted-on-saas-spend)) and 53% unused SaaS licenses ([Productiv 2023](https://productiv.com/blog/2023-state-of-saas-series-while-companies-make-progress-cutting-costs-previous-investments-and-growth-of-shadow-apps-like-chatgpt-challenge-efforts-to-manage-saas-spend/)), drop 27%. Links not rechecked.

**Next session:** the user will check the copy. This session's visuals: "look good for now".

**To fix next session (user):** the logos under Data Limitations (row of 4, 2 aligned below): spacing between them, and the size of some of them. Ask which look too big or small.

**Open**
- User wants this session's additions made more concise eventually (what looks good now isn't final length).
- What Shipped: user said "keep as is for now"; they want the heading to state the value that remained in one sentence. Offered: "Microsoft and ServiceNow alone still covered a large share of software spend."
- Next Steps: on hold. Will show the Insights designs (need Figma link or images from the user).
- `../DECISIONS.md` still says other license models were "scoped out". The user's account: SaaS was the main focus, designs continued for the others (`story-facts.md`). Asked to correct it; not answered.
- Offered, not answered: color only the "Inactive" card label blue in Calculating Cost.

**Built earlier, never checked on screen** (ask once, don't block)
- Cost columns + calculation tooltips (All Software, Overview), Profile tiles, drill-down tooltips, Overview Prototype 2 callout alignment, "Total Unused Cost" renames.

**Trap:** flanking callout text stays 12px; the user tried 14px and had it undone.
**Loose ends:** "Cost-First Framing" / "Cost Breakdown" titles are agent wording; `work/nexus` copies untouched; registry not updated until reviewed. When committing, include `public/SVG/ZscalerLogo.webp` (untracked).
**Delete unused (finish list):** `OverviewSpendLifecycleEmbed.tsx`, `utilizationOnly` prop (+ its `built-components.md` mention), `ToolTipsImages.tsx`, `RowAnatomyHotspots.tsx`, unused `opportunityTooltip` prop on `EmployeeBreakdownView`. `RowAnatomyMap.tsx` is hidden, not marked for deletion.
**Earlier:** Inactive License Distribution visual checks 1–4 good. Hero walkthrough need not open the shared product.
