# Software case study — progress

Current work only. Anything older or section-specific: `backlog.md`.

## Resume Context

### `software-observability` — WRAP-UP: All Software table, then storyline (PICK UP HERE, branch `software-1.3`)

**On pickup:** confirm item 1's wording, then continue down the list. Ask before changing code.

**Applied last session** (type-checks; the final versions are not all confirmed on screen): `AllSoftwareScreen.tsx` Inactive count + % of Assigned, "Purchased", Renewal third as countdown tag with date on hover (`MiniTooltip` gained `placement="top"`); "Total Unused Cost" everywhere (old prototype excluded); Table Close-Up frame commented out in `page.tsx`, cards reordered, 64px under headline; final-design Renewal callout copy. Seen and OK'd: Renewal position, callout lines.

**Open, in order**
1. Core Value Workflow → "Surface Financial Impact" card (`CORE_VALUE_STEPS`, `page.tsx`): DECIDED — Inactive Cost. Not built. Proposed, unconfirmed: sentence "…highest inactive cost before renewal.", formula "Inactive Licenses X Seat Price", column "Inactive Cost", sample figures from All Software's real values, highest first.
2. Tooltip content — user's note, verbatim: "change the tooltip content to only reflect tooltips." Confirm what it covers before editing. Found: Table Close-Up shows a Renewal card, but All Software's Renewal column has no header tooltip (recommended, not agreed: drop that card).
3. Check on screen: date tooltip position, 64px gap, longer cost header on Overview tables.
4. All Software width: columns have never all fit. User said the Software name takes too much space (fixed 240px; 200px proposed, not confirmed). Unassigned Cost drop was recommended, not agreed.
5. 7 usage-based titles show dashes: keep (recommended) or hide? Unanswered.
6. Overview table column order (same logic; Renewal stage likely needs the notice deadline before cost).
7. Visual pass on the earlier session: cost columns + calculation tooltips (All Software, Overview incl. Overview Prototype 2 embed), Profile tiles, drill-down tooltips, Overview Prototype 2 callout alignment.
8. Storyline: approve order (PLAN.md "Wrap-up: storyline review") → copy, incl. MVP needs-only and the new section → closing slides → full storyline check → delete unused.

**Loose ends:** MVP card body now reads inactive + unassigned (agent wording); "Cost-First Framing" / "Cost Breakdown" titles are agent wording; `work/nexus` copies untouched; registry not updated until reviewed.
**Delete at wrap-up:** `utilizationOnly` prop (+ its `built-components.md` mention), `ToolTipsImages.tsx`, `RowAnatomyHotspots.tsx`, unused `opportunityTooltip` prop on `EmployeeBreakdownView`. `RowAnatomyMap.tsx` is hidden, not marked for deletion.
**Earlier:** Inactive License Distribution visual checks 1–4 good. Hero walkthrough need not open the shared product.
