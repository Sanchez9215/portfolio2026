# XOPS — backlog

Read only the entry being worked on. Delete it when done.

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

## Open threads

### Foundations audit
Typography + color locked; spacing/radius/elevation full scales still open — resume when enough cross-screen layout data exists.

### Per-screen transform classification
Not started for Overview or All Software (Software Profile confirmed structural-dominant, see `DECISIONS.md`).

### Source-tagged data model (built + verified)
`design-systems/xops/data/` complete — `types.ts` / `catalog.ts` (105 products) / `generate.ts` (seeded, 3K employees) / `metrics.ts` (join-and-count seam via `getDataset()`). Three paths by license model: seat-based (enterprise/perpetual) → contracts+assignments+activity; consumption → spend-only (`seatBased:false`, no seats); open-source → separate Component/Version/Users list. Smoke-verified: 88 contracts + 15 evals + 2 OSS, ~48K assignments, totals reconcile, drill-downs real, 85% logo coverage. **Views rewired + verified** — Overview and All Software (incl. Software Profile + drill-downs) both read the seam; enterprise tab shows real seat counts, consumption shows "—"; efficiency rate = active÷purchased; `ProductSummary` extended with `acquisitionCost`/`annualMaintenance` for the Perpetual tab; the three metrics summary types are `type` (not `interface`) so they satisfy `Table`'s `Record` constraint. Next chunk: config-as-YAML view + "plugs into" visual (`PLAN.md` 11a) + `PLAN.md` 12 modularity toggle.

### Catalog logo work (roadmap)
16 new publishers wired to empty-state (`PUBLISHER_LOGOS` nulls in `catalog.ts`): Snowflake, Databricks, Datadog, MongoDB, Notion, Asana, Box, Miro, HubSpot, Palo Alto Networks, Fortinet, Coupa, Anaplan, Smartsheet, GitLab, Elastic. Empty-state is now live (`code_blocks` glyph via `LogoTile`). Source a subset for ~85% coverage — some stay empty-state on purpose (100% reads too clean); confirm source before fetching; wire added logos into the map as files land.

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

### Software case study screens
Earlier thread, if returning to the software case study: `LifecycleTimeline` is built (final DS component, see Primitives) and wired live into Legacy Software Profile's Lifecycle tab — event log, year/month nav (functional scroll-to-period), stage filter/legend (functional multi-select), and search (functional text filter) are all real. Events come from `data/lifecycle.ts` — deterministic-synthetic today, but source-tagged and shaped to swap in real per-system event feeds later; stage icons (`procurement`/`license_management`/`activation`/`security`/`support`) are in `public/xops/icons/`. Open thread: Employees/Financial/Devices tabs on the profile are still unbuilt (placeholder). Then, in order: config-as-YAML view + "plugs into real systems" visual (`PLAN.md` 11a); modularity toggle (`PLAN.md` 12); source a subset of the 16 logos (`## Catalog logo work`). Security/compliance cards stay decorative pending removal.
