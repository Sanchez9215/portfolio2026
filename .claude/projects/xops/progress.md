# XOPS Design System — Build State

**Intent:** Status board only — what's built, what's not, what's next.

**Format rule (hard limit):** every entry in this file is `**short title** — one line`. Never a second sentence. If an entry needs more, the "more" belongs in `DECISIONS.md` (why) or `built-components.md` (behavior detail) — or gets cut. This is a scan list, not a narrative.

**When to use:** read at the start of any XOPS session alongside `PLAN.md` (spec/phases) and `DECISIONS.md` (why); update at the end of any session that changes build state. Code + tokens live in `design-systems/xops/`; this doc set is separate (see CLAUDE.md "Project Doc Sets").

## Session Workflow

1. **Run the Session Start checklist in `.claude/guidelines.md` first** and read every item in full — this file (all of it, Resume Context included), `PLAN.md`, `DECISIONS.md`, `built-components.md`, `tokens.css` + `tokens.json`, the component-builder skill, and every source file Resume Context names. Print the checklist, tick it off with one line each, then confirm the next task with the user before working.
2. User provides a Figma node + context.
3. Before building — cross-check every named component layer against `built-components.md`; resolve every token binding against `tokens.json`/`tokens.css` (missing token → flag it, never invent it); parent layer name is authoritative — ask if the mapping is unclear.
4. Branch on intent — new token → edit `tokens.json` + `tokens.css`; new primitive/pattern → build directly (no skill fork, `DECISIONS.md` 012); structural/naming question → `/design-system-analysis`; placing the module into the case study page → `/section-builder`.
5. **Every concrete token value** (ramp step, px, opacity, duration — not just new categories) is proposed with brief reasoning and confirmed before being written; no "obvious defaults" (`DECISIONS.md` 017).
6. Documentation (this file, `built-components.md`, `DECISIONS.md`) is batched once at session end, not after each component.
7. `DECISIONS.md` entries only when the user explicitly flags one — never proactively at session end.
8. Entries written here obey the format rule above — title + one line, no exceptions.

---

## Built (foundations, components, screens)

### Foundations

All in `design-systems/xops/tokens.json` + `tokens.css`.

1. **color** — five 50–950 ramps (grey, brand, success, warning, danger); `text.inverse` is a deliberate pure-white exception (`DECISIONS.md` 010)
2. **typography** — Jost, 7-step scale
3. **spacing** — primitive-only scale
4. **radius** — primitive-only scale
5. **state** — cross-component semantic layer: hover/active/focus/disabled (`DECISIONS.md` 018)
6. **borderWidth, iconSize** — primitives (`20`, `16`)
7. **radius.full** — for fully-circular elements (notification badge, avatar)
8. **Grid** — top-level tier (columns/gutter/margin), single fixed width; margin applied by the consuming page shell, not the `Grid` component (`DECISIONS.md` 027)
9. **radius.2** — smallest radius step, for Legend's color swatch
10. **legendSwatchSize** — dedicated 12px primitive tier (not a `spacing` reuse)
11. **chart-1 – chart-8** — general-purpose data-viz palette, no fixed category meaning (unlike `status.*`)
12. **surface.stat, surface.page** — grey.50 and white semantic surfaces
13. **caution** — sixth ramp (anchor `#FF9500` @ 500) + `status.caution` solid/tint/text, fourth urgency tier for Renewal
14. **elevation.1** — first elevation value (5-layer soft shadow, from Tooltip Figma 666:2200)
15. **border.subtle** — grey.100, promoted after recurring in `LogoTile` and Tooltip
16. **surface.tooltip-section** — grey.50, Tooltip's Calculation/Legend section background
17. **elevation.1-left** — horizontal-offset variant of `elevation.1`, for `SidePanel`'s left-cast shadow
18. **motion.duration.default, motion.easing.default** — 300ms / ease-out, first motion values, from `SidePanel`'s slide
19. **accent** — decorative color tier (teal/light-purple/dark-purple/magenta) + `border.accent` alias, from Summary Card 1's background shapes
20. **motion.duration.slow** — 1500ms, first entrance-animation value
21. **spacing.2** — new smallest spacing step, for `Toggle`'s track padding
22. **barHeight** — `default`(24px)/`18`/`16`, first sizing tier for bar-chart primitives
23. **status.info** — solid/tint (`brand.500`/`brand.100`), sourced from the sidebar's own selected-state blue, not a new arbitrary color
24. **color.neutral ramp** — 1:1 alias of `color.grey`; gives `status.neutral` a same-named primitive ramp like every other status (grey itself untouched, still used directly everywhere unrelated to status)

No general semantic layer over spacing/radius yet (component-scoped exceptions: `Semantic.button.*`, `Semantic.nav.background-active`, `Semantic.header.*`); motion has two durations but no full scale.

### Primitives

All in `design-systems/xops/components/`, matching Storybook story per component in `stories/xops/`.

- **button** — `Button.tsx`
- **icon** — `Icon.tsx`, shared masked-SVG primitive, token-colored
- **count** — `Count.tsx`
- **sidebar** — `Sidebar.tsx`, nav shell
- **global header** — `GlobalHeader.tsx`, top nav-bar
- **page header** — `PageHeader.tsx`, title/count/meta, canonical final version
- **grid** — `Grid.tsx` (`Grid` + `GridItem`), built from the confirmed `Grid` token tier, not Figma-audited
- **table** — `Table.tsx`, data-driven (`columns` + `data`) semantic `<table>`; structure audited, content/columns/styling not final
- **button `text` variant** — clickable-cell-value style — `Button.tsx`
- **control-height scale** — `small`/`medium`/`large`, shared across Button/Dropdown/Input; `Button` has a `size` prop wired to it
- **menu** — `Menu.tsx` (`Menu`/`MenuOption`), extracted for multiple consumers — not Figma-audited, no open-state reference existed
- **dropdown** — `Dropdown.tsx`, trigger + `Menu` panel, `size` off control-height, click-outside/Escape close
- **pagination** — `Pagination.tsx`, pins inside `Table`'s scroll area via its `pagination` prop (height measured live, applied as bottom padding)
- **logo tile** — `LogoTile.tsx`, bounded image container with its own `logoTileSize` tier; grey.100 border; nullable `src` → `code_blocks` empty-state glyph for logo-less publishers
- **tag** — `Tag.tsx`, single size, `status` success/warning/danger/neutral; no icon slot or dismiss variant
- **card** — `Card.tsx`, single variant, title + content slot
- **table `chrome` prop** — `chrome={false}` bare variant for embedding inside `Card`
- **table scroll-fade** — dual-edge gradient overlays signal hidden overflowed columns — `Table.tsx`
- **stat** — `Stat.tsx`, chrome-optional label/value/meta tile, splits its row evenly with siblings; default 24px/14px
- **legend** — `Legend.tsx`, swatch/label/value/meta row stack, generic `color` prop
- **donut chart** — `DonutChart.tsx`, hand-built SVG ring, live-data-ready `segments: {value, color}[]`
- **filter tabs** — `FilterTabs.tsx`, pill radiogroup with `size` scale; `variant="large"` is the stat-card-shaped tab (div-radio + Enter/Space so its info icon can be a real `Tooltip` trigger); full ARIA radiogroup pattern deferred
- **table fixed-width truncation** — `data-width="fixed"` columns ellipsize instead of wrapping, native `title` as the reveal fallback — `Table.tsx`
- **tooltip** — `Tooltip.tsx` (Figma 666:2200), hover-triggered, portaled with viewport-aware flip positioning; wired into every Utilization column
- **table `Column.tooltip`** — optional info icon in headers; sortable headers split into label + sort-icon buttons, `aria-sort` on the `<th>`
- **button `link` variant** — `text` variant recolored to `brand.primary`; both got `padding-inline: spacing-12`
- **status tooltip copy** — Unassigned/Assigned/Active/Inactive/Opportunity copy confirmed and wired everywhere via `Column.tooltip`; "Unused License Waste" renamed to "Opportunity" throughout
- **side panel** — `SidePanel.tsx`, generic slide-out shell, right-anchored at 5-of-12 grid columns via `Grid`, `elevation.1-left`, slides at `motion.duration.default`; close wired, `expand_content` decorative (see Deferred)
- **stat extended** — optional `icon`, `tag` slot, `valueSize` axis (`medium`/`small`), `spaceBetween` — all additive
- **software profile** — `SoftwareProfile.tsx`, fully built end to end matching Figma 471:11491 (see Patterns)
- **Lifecycle Stage tab tooltips** — In Evaluation/Rollout/Operational/Renewal copy confirmed, wired via `FilterTabs`' `tooltip` prop
- **Assigned `Stat` tooltip** — License Utilization's Assigned stat carries the shared Assigned copy via `Stat`'s `tooltip` prop
- **stat `surface` prop** — `filled`/`white`; first use: Summary Card 1 waste tiles
- **bar chart** — `BarChart.tsx`, horizontal segmented bar, `segments` + optional `total` (leftover shows track color)
- **ranked bar chart** — `RankedBarChart.tsx`, horizontal ranked bar list, scroll-capped at 10.5 rows
- **toggle** — `Toggle.tsx`, segmented pill switcher with a measured sliding thumb
- **dropdown `openDirection` prop** — `up`(default)/`down`, for panels opening near a card's top
- **legend extended** — optional per-item `tooltip`; sizing untouched
- **card extended** — optional `headerValue` + `titleSize` (`subheading-16`/`body-14`); doc fix: radius was always `radius.12`, not the `radius.6` this file previously claimed
- **chart tooltip** — `ChartTooltip.tsx`, portaled hover panel (category + rows + optional divided `opportunity` row + secondary-button `action`); used by `DonutChart`/`RankedBarChart`
- **chart hover hook** — `useChartHover.ts`, shared 200ms show/hide-with-cancel-on-re-enter state machine, used by `DonutChart` and `RankedBarChart` instead of each hand-copying it
- **ranked bar chart hover** — `RankedBarChart.tsx` gained per-row `ChartTooltip` wiring + all-around hover outline (6px, 35% tint — same formula as `DonutChart`'s halo)
- **magic surface** — `MagicSurface.tsx`, shared blob-background primitive extracted from Summary Card 1; `scale` prop lays out a fixed reference canvas then shrinks it as a unit, for proportional smaller instances
- **stat `magic` surface** — `Stat.tsx` gained `surface="magic"` (built on `MagicSurface`) + `magicScale`
- **employee breakdown view** — `EmployeeBreakdownView.tsx`, drill-down screen (Back to Profile/Export CSV roadmap stub, Opportunity + metric `Stat` pair, sortable `Table`); inactive and terminated modes, opened from `ChartTooltip`'s action button
- **side panel resize** — `SidePanel.tsx` gained drag-to-widen via Pointer Events (min = default 580px, max 900px), replacing the old fixed Grid-colSpan width
- **global header border fix** — dropped redundant `border-left` that doubled against `Sidebar`'s own `border-right`
- **ranked bar chart `valueFormat` prop** — per-chart value formatter (default count-compact); fixes Count/Opportunity toggle rendering dollar values as counts
- **mini tooltip** — `MiniTooltip.tsx`, single-line hover hint (grey-900 bg/white text), portal-positioned below-left of trigger; lighter than `Tooltip`'s rich info panel
- **ranked bar chart copy-code labels** — optional `code` per row renders the label as a button + `MiniTooltip` ("Copy Code"/"Copied!"), copies to clipboard on click; used only for Cost Center rows
- **Software Profile Cost Center view wired real** — `viewBy` lifted to the page, `inactiveByCostCenter`/`terminatedByCostCenter` added to `metrics.ts`, drill-downs grouped by cost center via `EmployeeBreakdownContext.groupBy`; previously decorative (reused department rows)
- **cost-center master data** — `generate.ts`'s `COST_CENTERS` curated table replaces placeholder `CC-1000`/"Engineering 2" generation with realistic segmented codes + authored names (~30 entries across all departments)
- **table `rowStatus` prop** — optional per-row warning/danger tint via existing status tint tokens, additive
- **table `scrollFade` prop** — optional, defaults on; lets a consumer disable the overflow gradient overlays
- **filter tabs default-variant `stat`/`badge`** — count text + circular alert-count badge on the pill variant, previously large-variant only
- **dropdown `maxMenuHeight` prop** — caps the option panel height with scroll for long option lists
- **donut chart seam fix** — each segment's dash overlaps its neighbor by 1 unit, closing a sub-pixel anti-aliasing gap at segment boundaries
- **legend `hotspotId` prop** — optional per-item `data-hotspot` id, for external overlay targeting (case study's hotspot annotation system)
- **table `dangerHotspotId` prop** — applies a shared `data-hotspot` id to every `rowStatus==="danger"` row, so an external overlay can target them as one group
- **alerts panel portal + `boundsRef`** — `AlertsPanel.tsx` now portals to `document.body` (a transformed ancestor otherwise traps its `position:fixed` backdrop) and optionally matches a `boundsRef` element's edges instead of the full viewport, with the panel inset 32px inside via padding
- **sidebar `onNavigate` prop** — optional; renders the Overview/All Software submenu as buttons that swap an embed's screen state instead of routing, default keeps next/link (for the case-study hero embed)
- **real-screen extraction** — Overview/All Software bodies moved to sibling `OverviewScreen.tsx`/`AllSoftwareScreen.tsx` modules (Next forbids extra named exports in `page.tsx`); route `page.tsx` are now thin wrappers, dev routes unchanged
- **filter tabs `underline` variant** — full-width text tabs sharing a `border-divider` bottom rule, active = `brand-primary` text + brand underline (no pill); first use: legacy Software Profile detail tabs
- **`ProductSummary` owners** — deterministic synthetic `primaryOwner`/`secondaryOwner` keyed off SKU via `ownersForSku()` in `generate.ts` (no owner source table yet), reusing the HR name pools
- **lifecycle timeline** — `LifecycleTimeline.tsx` (Figma 1498:5483), final DS component (not legacy-scoped) composing `TimelineEvent` (date chip + colored stage marker + title/description + info icon), `TimelineNav` (year/month rail, newest year expanded, functional scroll-to-period), `StageFilter` (multi-select colored legend/filter pills) + a search input filtering by title/description text; stage colors mapped to closest existing `chart-*` tokens (`lifecycleStages.ts`), selected-month nav highlight → `surface-selected`; spine connector is a self-authored CSS line (no image asset); events come from a new pluggable seam, `data/lifecycle.ts`'s `lifecycleEvents(ds, sku)` — source-tagged (`procurement`/`hr`/`publisher`/`identity`/`config`) but deterministic-synthetic for now, milestones anchored to the product's real contract-effective date
- **Legacy Software Profile sticky scroll structure** — `SoftwareProfileLegacy.tsx` restructured to a single scroll region (`.content`) containing a sticky header (App Title + Description only, `spacing-16` bottom padding — Ownership scrolls with the rest) and a sticky tab strip whose `top` offset is the header's live-measured height (`ResizeObserver`, same technique as `Table`'s `Pagination` height); matches the source design's own sticky/z-index hints on this sub-tree
- **side panel mount lifecycle** — `SidePanel.tsx` now mounts only while open or animating closed (`transitionend`-gated unmount, double-rAF enter so the slide-in still plays), replacing the always-mounted `position:fixed` overlay that bled past ancestors' `overflow:hidden`
- **banner** — `Banner.tsx`/`.module.css` (Figma 666:559), persistent tinted disclosure; `danger` live in both All Software (org-wide, inside `main` above `PageHeader`, "X Licenses Over-Assigned across Y Products") and Software Profile (`headerSection`, per-product); `risk`/`info`/`neutral`/`success` scaffolded, unused; optional `style` passthrough for one-off layout overrides
- **indicator** — `Indicator.tsx`, `icon` variant only (`dot` throws — unbuilt, no confirmed size yet); wraps `Icon` at `size="18"`, status color off the shared `TagStatus` enum
- **icon `size` prop** — `Icon.tsx` gained `size?: "16"|"18"|"20"` (default `"20"`); existing per-consumer hand-rolled overrides not migrated (see Deferred)
- **All Software Assigned column** — new column (`Opportunity, Assigned, Utilization, ...`), `count (percent%)` via `formatCountWithPercent`; danger text + `Indicator` warning icon (fixed-left, decoupled from text width) only when `excessAssigned > 0`; consumption rows show `—`
- **Renewal Manual/Automatic + Overdue** — `generate.ts`: only `Manual` contracts can lapse into negative `renewalDays` (`Automatic` renews itself, never past due); `formatRenewalDuration` abbreviates (`32d`/`3mo`/`2yr`), negative days render `"Xd Overdue"`
- **Renewal date column alignment** — fixed `12ch` right-aligned date slot + `tabular-nums`, decouples the urgency Tag's start position from date string width
- **status.danger.tint → danger.100** (was danger.200) — affects `Banner` and `Tag`'s danger background together
- **font-weight.semibold** (600) — new primitive, first use: Banner title

- **status icon** — `StatusIcon.tsx` (open/in-progress/warning/exception/complete), inline SVG on tokens, `size` 12|16, optional `color` on the complete disc
- **tag extensions** — `size="small"`, leading `icon` slot, `status="info"` (new `status-info-text`) and `"open"` (new `status-open-tint/text`); `icon-size-12` token
- **indicator `count` variant** — glyph + number, no fill, danger/warning text — exception/warning counts on the request bar
- **button `text-secondary` variant** — `text` shape in `text-secondary` — "Full View" / "View Full Event Log"
- **dropdown `label` prop** — fixed trigger text for action menus ("Actions")
- **stat `size="compact"`** — 12px padding + 12px label; `value` may be a node
- **request status** — `requestStatus.ts`: six parent statuses, tag colors, `deriveRequestStatus` rollup from items (`PLAN.md` 17)
- **request list** — `RequestList.tsx` + `RequestListItem.tsx`: derived status/progress, expandable items, exception/warning counts, single-open accordion
- **event log** — `EventLog.tsx`: lane-colored rows, sticky date bars, item filter, full-log expand, danger/warning row tints; `eventLaneColors.ts`
- **request detail header** — `RequestDetailHeader.tsx`: ID/runbook, Actions menu (Close/Cancel Request, unwired), four compact `Stat` tiles
- **app shell `fillViewport`** — locks the shell to the viewport so only inner regions scroll
- **requests data model** — `data/requests/` (types, runbooks, seeded generator, metrics seam): 200 requests, source-tagged events, derived item/parent status (`PLAN.md` 19)
- **orchestration graph** — `OrchestrationGraph.tsx`: swim lanes, Start→End trunk, staggered branches/merges, hover highlighter + guide + event tooltip, merge-dot "Completed" tooltips (`PLAN.md` case-study section)
- **chart tooltip `event` variant** — `ChartTooltip.tsx` union variant (lane code | name, title, time); below-right, glides and fades
- **event log scope** — `eventLogEvents` shows what has happened plus each lane's next planned event, next in disabled text
- **employee information card** — `Card` + `KeyValueList`, real roster employee per request (`employeeId` on `RequestRecord`)
- **key value list** — `KeyValueList.tsx`, label/value `<dl>`, left-aligned shared column, array value stacks
- **card `divider` prop** — optional header divider without a `headerValue`
- **executive onboarding template** — 8-item template; pinned REQ-901 (complete), REQ-902 (mid-flight), REQ-903 (exception + warning)
- **accordion** — `Accordion.tsx`, remediation-row style (chevron left, hover wash, animated body, `subgrid` option); used by the remediation list and the event log's Up Next group
- **breadcrumb** — `Breadcrumb.tsx`, trail of link buttons with chevron separators, last item is the current page
- **section + section stack** — `Section.tsx`/`SectionStack.tsx`, the spacing standard for request details and Software Profile: 16 padding, 16 gap, divider on each section's bottom edge
- **event log scope** — in-progress events lead the history (today's date, no time), finished events newest first with real times, planned "Up Next" built behind `SHOW_UP_NEXT` (off); `lockedLane` scopes it to one item
- **request list updates** — outlined list, select opens the drawer, hover drops adjacent dividers, 250ms eases, item rows open a drill-down
- **request item drill-down** — header (breadcrumb `REQ › ITM`, runbook name, Actions, tiles hidden) + that item's event log; replaces the request detail

### Patterns

- **License Utilization card** — `Card` + `Stat` pair + `DonutChart` + `Legend` (Figma 471:7567, warning banner deferred); story + real Overview page
- **Security Compliance card** — same composition, 5 segments (Figma 595:2036); story + real Overview page
- **Top Non-Compliant Software card** — `Card` + `Table(chrome=false)`, placed on the Overview page
- **Top Spend By License Model** — one-off header (title + `FilterTabs` + `Stat`) over `Table`; real data for Enterprise Agreements only, height locked to the 3-card row
- **Top Spend non-Enterprise tabs** — Open Source (Component/Version/Users, no logo) and Perpetual (Software + Acquisition Cost/Annual Maintenance/Purchased/Unassigned/Assigned/Inactive/Active/Utilization, shared tooltips carried over) column sets + tab-switch wiring; both render empty pending the source-tagged dataset
- **Lifecycle Stage** — `FilterTabs variant="large"` switching 4 independent tables (In Evaluation/Rollout/Operational/Renewal), real mock data
- **All Software table** — standalone `chrome={true}` `Table` with row-select + real `Pagination`; Renewal cell combines date + urgency `Tag`, durations formatted via `formatRenewalDuration()`
- **Software Profile Summary Cards** — Card 1 (Opportunity + rotating-blob background), Card 2 (Licenses Purchased trio via `Stat`), Card 3 (Utilization Status via `BarChart`+`Legend`) — `SoftwareProfile.tsx`
- **Software Profile Detail Container** — View By `Dropdown` + Metric `Toggle` driving two `Card`+`RankedBarChart` blocks, header totals computed live from row data

### Screens

- **Overview (dev-only)** — `app/work/software-observability/xops-overview/`; all data tables (Top Spend enterprise/perpetual/OSS tabs, License Utilization card, 4 lifecycle-stage tables) now read live from `getDataset()` + `metrics.ts`; security/compliance cards stay decorative; progress bar + pipeline strip still unbuilt; not the live route yet
- **All Software (dev-only)** — `app/work/software-observability/xops-all-software/`; the `Table` renders all 88 `productSummaries` (consumption products show "—" in seat columns via `seatBased`); `Pagination` over the full set; profile panel + inactive/terminated drill-downs computed live per-product from the seam
- **Software Profile side panel** — opens on All Software row click, fully built (Figma 471:11491); now genuinely real for **every** product (counts + department/employee drill-downs are joins over the generated rows, not hand-authored samples)
- **Case-study hero live embed** — the software-observability intro hero renders the real Overview⇄All Software⇄Profile flow live, via portfolio's `SoftwareExperienceEmbed` + `LiveEmbed scroll` (80%-width, internally scrolling window); Overview⇄All Software swaps in-place through Sidebar `onNavigate`, Profile via the side panel — no longer just dev routes
- **Legacy Overview (v1, dev-only)** — `design-systems/xops/legacy/OverviewLegacy.tsx` + `AlertsPanel.tsx`, route `app/work/software-observability/xops-overview-legacy/`; screenshot-only reconstruction (no Figma node, see `DECISIONS.md` 019/024), isolated from the main components tree; stage-scoped table columns for Procurement/Provisioning/Active/Renewal (Deprovisioning removed), decorative per-stage alerts panel with row-tint tie-in to named software
- **Legacy All Software (dev-only)** — `design-systems/xops/legacy/AllSoftwareLegacy.tsx`, route `app/work/software-observability/xops-all-software-legacy/`; built from real Figma node 2031:925 (`DECISIONS.md` 019/024), isolated from the main components tree; reuses `Sidebar`/`GlobalHeader`/`PageHeader`/`FilterTabs`/`Table` with three adjustments — tighter row padding (spacing-8 vertical, scoped CSS override), no logos, no tags; 9 sortable columns (Software/Publisher/Vendor/Category/Total Spend/Licenses Purchased/Utilization/Inactive/Renewal), real dataset via `getDataset()`; row click now opens the legacy Software Profile panel (below)
- **Legacy Software Profile panel (dev-only)** — `design-systems/xops/legacy/SoftwareProfileLegacy.tsx`, opens in `SidePanel` from Legacy All Software's row click (Figma 1498:5483); header (LogoTile+name) / description / Primary+Secondary Owner tiles / Summary Card (Purchased + spend panel + `BarChart` progress + two `Legend` breakdowns [Active/Total Assigned, Inactive/Unassigned] + cost tiles) — every number a live join off `ProductSummary`; palette absorbed into existing XOPS tokens, `#EEF2F7` filled panels → `surface-stat`; detail tabs = `FilterTabs variant="underline"`; **Lifecycle tab now renders the real `LifecycleTimeline`** (see Primitives); Employees/Financial/Devices tab bodies still unbuilt (placeholder)

- **All Requests (dev route)** — `app/work/all-requests/`; request list + detail pane (header, graph, event log) reading the requests dataset; General Details / tables / pagination bar / Filters not built

---

## Deferred

- **Code-reveal toggle** — live-UI ↔ source-code swap, deferred until screens exist
- **Roadmap stub / real-data wiring** — typed prop + mock-data scaffolding on complex pieces for the "make this real" conversation
- **Source-tagged data model** — one synthetic dataset of raw values, each field source-tagged (`procurement`/`identity`/`publisher`/`hr`/`config`), populating all three built views; metrics computed from tagged fields; foundation for the modularity demo (`PLAN.md` 11, absorbs the old CSV→real-fetch item)
- **Modularity demonstration ("Designing for Data Uncertainty")** — case-study-page `<Section>` toggle that adds/removes data sources and reshapes the design via the source-tag dependency graph; depends on the source-tagged data model (`PLAN.md` 12)
- **Column drag-to-reorder** — drag handle in the reserved 24px left padding slot
- **Column-visibility toolbar** — gear icon above `Table` to show/hide columns; toolbar doesn't exist yet
- **Table selection column** — header select-all + row checkboxes; needs a `Checkbox` primitive, pushed to the next case study
- **Table empty state** — no-data placeholder row
- **Table loading state** — skeleton rows
- **Tooltip's "Learn More" link** — footer button exists, not wired
- **Employee Breakdown View Export CSV** — button/icon wired, no real CSV export yet
- **Employee Breakdown View employee links** — names render as `Button variant="link"`, `onClick` placeholder only, real employee navigation not wired
- **Unused Licenses / Over-Assigned tooltips** — copy drafted in conversation only; on hold per user
- **Dropdown open-menu visual confirmation** — `Menu` panel/option styling built with no open-state Figma reference; opens-above placement confirmed, visuals still unaudited
- **Storybook canvas padding** — give `.sb-show-main.sb-main-padded` padding matching `--xops-grid-margin` (32px) so standalone `Grid` stories show margins
- **Table `rowSelected` border seam in scaled `LiveEmbed`** — the highlighted row's box-shadow border shows a hairline gap at cell boundaries only inside `LiveEmbed`'s non-integer `transform:scale` (confirmed: doesn't reproduce at the real 1:1-scale route); a thickened-border attempt looked worse and was reverted — real fix not found yet
- **DonutChart extensions** — center-overlay content + rounded segment caps, both straightforward later additions
- **Table row-selection transition** — `rowSelected` background/border should ease in, not snap
- **`expand_content` icon behavior** — decorative in `SidePanel`; roadmapped to expand the panel to full main-section width
- **Full ARIA radiogroup for `FilterTabs`** — roving tabindex + arrow keys per WAI-ARIA APG; large variant only got a minimal div + Enter/Space fix
- **Button padding review** — small buttons and icon-bearing buttons currently share the same `padding-inline` as all other sizes/variants; revisit sizing for both
- **Migrate existing icon-size CSS overrides to `Icon`'s new `size` prop** — `Stat`/`TimelineEvent`/`StageFilter`/`Legend`/`FilterTabs`/`SoftwareProfile`/`Tooltip`.module.css each hand-roll their own `width/height: var(--xops-icon-size-*)` override class instead of using `Icon`'s new `size` prop (added for `Indicator`); not migrated yet to keep this session's change additive-only
- **`Indicator` `dot` variant** — declared in the type union, throws if used; no real consumer yet, size unconfirmed so left unbuilt rather than guessed

- **Dark mode: request list focus ring** — rows fall back to the browser's default outline (clipped by `overflow`); give `RequestList`/`RequestListItem` the brand ring, inset
- **Exception/warning/count chips (graph)** — status-count chips above the orchestration graph ("In-Progress 2 / Open 2"), designed after the graph
- **Graph tooltip event count (maybe)** — "Event 3 of 7" in the tooltip, counting every lane event incl. faults; wording/placement undecided
- **Event row expansion** — source system / actor / trigger on an expanded log row; unanswered
- **Graph dot → log highlight** — click a dot to highlight its log row; lane click filters the log
- **Actions menu wiring** — Close/Cancel Request do nothing yet; wire in the playable scenario
- **Playable scenario** — agent proposes a fix for the exception, manager approves via Actions, request unsuspends and completes
- **Parent-status gaps** — Day-One Readiness completes while an item is stuck; approvals-as-gates, SLA clock pause, exception ownership not modeled
- **Detail pane sections** — software table, General Details

---

## Resume Context

Active mid-build or about-to-build state, keyed by keyword. Remove an entry once complete and folded into `## Built`.

### `xops-component-builder` skill fork
Not created — deliberately deferred; revisit once there's a real registry worth a pre-build checklist.

### Foundations audit
Typography + color locked; spacing/radius/elevation full scales still open — resume when enough cross-screen layout data exists.

### Per-screen transform classification
Not started for Overview or All Software (Software Profile confirmed structural-dominant, see `DECISIONS.md`).

### Source-tagged data model (built + verified)
`design-systems/xops/data/` complete — `types.ts` / `catalog.ts` (105 products) / `generate.ts` (seeded, 3K employees) / `metrics.ts` (join-and-count seam via `getDataset()`). Three paths by license model: seat-based (enterprise/perpetual) → contracts+assignments+activity; consumption → spend-only (`seatBased:false`, no seats); open-source → separate Component/Version/Users list. Smoke-verified: 88 contracts + 15 evals + 2 OSS, ~48K assignments, totals reconcile, drill-downs real, 85% logo coverage. **Views rewired + verified** — Overview and All Software (incl. Software Profile + drill-downs) both read the seam; enterprise tab shows real seat counts, consumption shows "—"; efficiency rate = active÷purchased; `ProductSummary` extended with `acquisitionCost`/`annualMaintenance` for the Perpetual tab; the three metrics summary types are `type` (not `interface`) so they satisfy `Table`'s `Record` constraint. Next chunk: config-as-YAML view + "plugs into" visual (`PLAN.md` 11a) + `PLAN.md` 12 modularity toggle.

### Catalog logo work (roadmap)
16 new publishers wired to empty-state (`PUBLISHER_LOGOS` nulls in `catalog.ts`): Snowflake, Databricks, Datadog, MongoDB, Notion, Asana, Box, Miro, HubSpot, Palo Alto Networks, Fortinet, Coupa, Anaplan, Smartsheet, GitLab, Elastic. Empty-state is now live (`code_blocks` glyph via `LogoTile`). Source a subset for ~85% coverage — some stay empty-state on purpose (100% reads too clean); confirm source before fetching; wire added logos into the map as files land.

### All Requests — built this session, awaiting review (do not move to Built until confirmed)
- **device table** — `DeviceTable.tsx` under Device Deployment/Recovery item logs: photo, Asset, Make, Model, Tracking # ("Pending..." until shipped), Warranty End (recovery only), Serial; devices per persona in `data/requests/devices.ts`, images in `public/xops/images/`, new `productImageSize` token (64px)
- **request list date header** — heading shows the date of the top request (Today/Yesterday/full date), "Load Older" adds 3 date groups, no pagination bar; `dateGroup` on list rows; `DateBar` extracted from the event log (now only the event log uses it)
- **requests data regen** — 400 requests over ~8 weeks, today mixed (no open at the top); ids renumbered in creation order after generation, so the hero is `dataset.scriptedRequestId` (was REQ-232), pinned 901–903 renumbered too
- **item row chevron** — right chevron on each item row in the request list
- **text trial** — graph labels + ITM codes at body-14; header request name body-14 with 4px gap under the id (keep or revert)
- **check on review** — event log date bars unchanged after the `DateBar` extraction; device photo shows (max-width fix); stale ids in PLAN.md 19 / Built list; picker now spans the data but still doesn't filter the list; older requests carry past-dated planned events (graph tooltip only)

### All Requests item drill-down (in progress)
Header and event log are built (`AllRequestsScreen.tsx` item branch, `RequestDetailHeader` `breadcrumb`/`showTiles`, `EventLog` `lockedLane`); the device table for Deployment/Recovery is built but awaiting review (above); every other runbook still shows nothing below the log.
**Undecided (ask before building):** stage stepper like the old screen (needs a stage name per runbook step; start with Device Deployment/Recovery) and a "Sidekick Management" actions panel (Step In for Employee, Resend Last Message) tied to the playable scenario; event log's first column still shows the lane name (redundant here — stage name, nothing, or keep); Deployment/Recovery Events checkboxes from the old design.
**Pressure test:** `/work/all-requests?stress=1` (and stories `FourteenItems`/`FourteenItemsNarrow`) swap in 14-lane data from `data/requests/stress.ts`.
**Open:** hover-intent delay on the graph; tooltip time format ("4:06 PM" vs Figma "4:06PM"); only a lane's first cross-lane trigger drawn; x is event order, not time; persona on the employee card is derived from department org; onboarding start dates predate request creation; in-progress events have no recorded start time (shown "-"); `Accordion` not yet used by `RequestListItem` (own drawer copy); trial values `--graph-*`, request-list 250ms.

### All Requests graph + list refinements, 2026-10-29 — awaiting review (do not move to Built until confirmed)
Every item is a live trial; none has been checked in the browser. Decisions and reasoning are in `gitgraph-case-study.md`.
- **request list + detail look** — list/detail 1px grey-100 border, 12px radius; heading no fill, 16px padding; scroll area grey-50 with an 8px gutter and centered 4px grey-400 scrollbar thumb; items flush, no dividers; top fade hidden
- **request item look** — ID/time 12px secondary, runbook name 14px primary with ellipsis + native title, default-size tag, 24px min gap, 12px padding, progress bar 6px (new `bar-height-6` token + `ProgressBar` `"6"`)
- **request item behavior** — expanding another request selects it; clicking an item selects its request; the open item row gets the selected surface (`selectedItemId` threaded screen → list → item)
- **expanded item rows** — top border only, 4px gap, rows 8px padded, 6px radius, 2px apart, `max-height` recalculated for four rows
- **lane colors** — no orange/green/red for lanes; new `chart-9` #4B5BD6 (Badge), `chart-10` #E0509A (Software), `chart-11` #6B7A99 (Payroll); event log shares the mapping; `?stress=1` and stories still use chart-1 to chart-7 by position
- **graph look** — min height 200px, lane line 1px, elbow stub/radius set by you on disk
- **flowing lens** — in-progress item lanes get a pointed lens (32px) sliding the last stretch (last dot → head), ease-out curve, 1s pass + 1s rest (remounts per cycle), grey-100, hidden under reduced motion; grey `surface-track` 2px stretch under it, colored line stops at the last finished dot
- **per-lane position** — a lane's events split the width evenly (event k of n at k/n) so the head's distance to the edge is that lane's remaining share; branches still land after their trigger; dots keep a one-margin minimum gap
- **names** — "US" dropped from request names ("VIP Onboarding", "Employee Offboarding"); PLAN 19 and the stories still say "US …"
- **check on review** — flow lens spill at both ends, tooltip/hover with the new x positions (REQ-901 to 903, `?stress=1`), trunk spacing, selected-item and expand-selects behavior, scrollbar centering, event-log dots after the color change
- **loose ends** — `RequestDetailHeader` still takes an unused `runbookName` prop; Hero.tsx import typo ("reçact") fixed

### All Requests trunk cleaning + graph polish, 2026-10-29 (session 2) — awaiting review (do not move to Built until confirmed)
Rule and reasoning are in `gitgraph-case-study.md` §4. All unchecked in the browser.
- **trunk events** — rule: a trunk event stays only if it triggers another lane or closes the request; dropped Start Date Set, Manager Notified, Manager Approval (VPN's own approval now waits on Request Created); runbook lanes untouched
- **closing steps** — Day-One Readiness / Exit Checklist Complete land after the last item event and complete only when every item has (`closing` flag, `runbooks.ts` + `generate.ts`)
- **Account Enabled** — now waits on Background Check Cleared only (receipt gates the device, not the account)
- **merge lines** — a pushed landing slides the departure along the lane instead of tilting, so merges stay parallel and don't cross
- **layout order** — a lane's trigger lane is laid out first (fixes a branch starting at x=0 in the stress view)
- **width reserve** — chains of lane-from-lane triggers add their climb to the reserve (stops branches running past the ITM codes in `?stress=1`)
- **head label box** — icon + label in one `headLabel` span: 4px/2px padding, blurred layer (1px blur, pill, `--graph-label-feather` 2px) behind it, no fill; `--graph-head-gap` 24px from the last dot
- **flowing lens** — now a stack of 6 SVG dash layers following the lane's whole path (trigger dot → branch → row → head), taper stepped; 1s pass / 1.5s rest
- **test list order** — executive-onboarding test requests lead the request list (temporary, in `AllRequestsScreen.tsx`)
- **check on review** — REQ-901 to 903 and `?stress=1`; closing steps stay planned while an item is stuck; merge slide looks right; lens taper/banding and speed on long lanes; head blur edge; positions after the event count changed
- **open** — scroll for the graph (fixed ITM codes, scrollable plot, open left; labels maybe centered in the last third) if the reserve squeezes crowded graphs; tooltip "Event 3 of 7" (Deferred)

### All Requests graph visual pass, 2026-10-29 (session 3) — awaiting review (do not move to Built until confirmed)
Reasoning in `gitgraph-case-study.md` §14–16. All unchecked in the browser; all in `OrchestrationGraph.tsx` / `.module.css`.
- **events** — diamonds (8px square turned 45°); hover indicator diamond; in-progress head gets a placeholder diamond (white, `text-disabled` outline) with a matching hover indicator
- **lines** — only events carry lane color; lines between events, branch/merge connectors and the stretch into a head are the 2px grey track; a complete lane's connectors and between-event line are `brand-300` (`CONNECTOR_COMPLETE`); trunk stays brand primary, now 2px
- **remaining track** — head remainder hidden (trunk's kept); each unfinished lane draws a predicted grey line along its row then rising to its own trunk landing (`remaining`; approximate, shifts when an exception resolves)
- **flow dash** — one flat dash with 35% fades at each end (stacked layers, linear ramp), 50% group opacity, brand primary, 1.5s pass + 1s rest; length 64px / weight 1.5px set by you on disk; connector/row split lets the dash still follow the whole lane
- **head badges** — pill container, 1px `border-subtle` outline on its own layer outside the blur, regular weight, in-progress label `text-secondary`; in-progress badges have no icon, 12px side padding, 8px clear of the diamond; exception/warning keep the icon, 12px both sides, head distance computed so the gap to the last diamond matches
- **badge focus** — hover fills the badge and hides its outline: exception/warning = Tag tint (replaces the hover diamond), in-progress = lane color at 35% (hover diamond kept)
- **tooltip** — in-progress event shows "Up Next" instead of a time (no recorded start)
- **removed** — `--graph-line-width`, exception/warning line classes, `pathAlert`
- **check on review** — dash fade smoothness and 50% over the track; predicted rising lines in `?stress=1` (clutter, collisions, less room before ITM codes); badge outline visible at `border-subtle`; head label start vs frontier; hover target for the whole badge (only nearest-by-x today); tooltip offset vs diamond corners
- **open** — rename In Progress to something the data supports (graph only so far); what the event log's hidden Up Next group is called now (§14); solid vs 35% lane fill; keep the hover diamond on in-progress; PLAN.md 19 still says 200 requests/REQ-232 and "US …" names

### Overview Legacy scoped filters, 2026-11-06 — built, awaiting review (do not move to Built until confirmed)
Rules in `PLAN.md` 22. All unchecked by you in the browser; numbers check (regions add up to the company totals, within rounding) was run by script only.
- **scope layer** — new `data/scope.ts`: filtered copy of the dataset (people-linked rows by employee, seats/spend split by share of assignments, usage-billed products drop out, owner-less installs get a made-up fixed owner, evaluations get a made-up requester, open-source users scale by in-scope share); no filter returns the original data
- **dropdowns wired** — `OverviewLegacy.tsx` Region / Business Unit / Department / Cost Center drive it; org lists depend on each other; `LifecycleStagePanel` / `CompliancePanel` take an optional `dataset` prop; table page resets on change
- **open source** — 31 new OSS titles appended to `catalog.ts` (33 total, ~27% of titles, ~21% of licenses)
- **compliance rate** — extra installs and over-assigned seats toned down in `generate.ts` (11.8% to 5.8% non-compliant); spend moved slightly
- **check on review** — filters in the standalone route and all three case-study embeds (hard refresh), very small slices (one cost center) for empty charts/tables, License Overview OSS bars, Compliance donut proportions
- **skipped** — alerts button and row tints untouched (your call)

### Legacy Overview fixes, 2026-11-05 — awaiting review (do not move to Built until confirmed)
- **legacy route logos** — `xops-overview-legacy` now passes `showLogos={false}` like the case-study embed
- **Prototype 02 route** — new `xops-overview-prototype-2` (final Overview with the case-study embed's props; no `lockTableScroll`, opens on In Evaluation)
- **Top Non-Compliant height** — card fitted to Compliance's measured height via `.fitCard` (content clips inside the card, border kept); also affects the Prototype 1 embeds

### Dark mode — moved to Nexus (2026-11-05)
XOPS is light-only and frozen (case studies depend on it). All dark work (ramp, `Semantic-Dark`, dark rules, dark logo, `/work/all-requests-dark`) was removed from XOPS; dark lives in `design-systems/nexus/`. See `.claude/projects/nexus/progress.md`.

### All Requests homepage embed + animated walkthrough (after trunk cleaning)
Embed All Requests on the homepage (same live-embed approach as the software-observability hero), animate it in with GSAP, then a scripted walkthrough like the software one: auto-open the first Complete request → click into the next In-Progress request → open its Device Deployment item. Ask first: embed placement and framing, how the walkthrough is scripted (look requests up by status/runbook, never hardcode ids), hotspots or not.

### All Requests item views for the other runbooks (after the embed)
Design what each remaining runbook shows under its event log (Badge Access, Software Deployment, Mobile Line Assignment, Email, VPN, Payroll, Training, and the offboarding badge/license/mobile ones); ask per runbook, nothing is decided.

### All Requests parked
Stage stepper (re-evaluate; needs a stage name per runbook step), Sidekick Management panel (after the item views), Device Refresh = deploy + recovery runbook pair (not now), Filters, date range picker wired to filter the list, playable scenario.

### Next up
Standing principle: **build the final/real design-system version first, always** — legacy/prototype versions are deferred throwaway one-offs.

**Next session starts here (XOPS All Requests — keep tweaking the graph: see `## Resume Context` → "graph visual pass, 2026-10-29 (session 3)", then the older "trunk cleaning + graph polish" and the review entries above it; then the homepage embed, then the other runbooks' item views; `PLAN.md` 17–20):** first confirm the four unreviewed entries with the user as you go, then the homepage embed with GSAP and the scripted walkthrough, then the item views for the remaining runbooks. Earlier thread, if returning to the software case study: `LifecycleTimeline` is built (final DS component, see Primitives) and wired live into Legacy Software Profile's Lifecycle tab — event log, year/month nav (functional scroll-to-period), stage filter/legend (functional multi-select), and search (functional text filter) are all real. Events come from `data/lifecycle.ts` — deterministic-synthetic today, but source-tagged and shaped to swap in real per-system event feeds later; stage icons (`procurement`/`license_management`/`activation`/`security`/`support`) are in `public/xops/icons/`. Open thread: Employees/Financial/Devices tabs on the profile are still unbuilt (placeholder). Then, in order: config-as-YAML view + "plugs into real systems" visual (`PLAN.md` 11a); modularity toggle (`PLAN.md` 12); source a subset of the 16 logos (`## Catalog logo work`). Security/compliance cards stay decorative pending removal.
