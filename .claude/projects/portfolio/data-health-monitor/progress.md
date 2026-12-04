# Data Health case study — progress

The prototype is separate: `.claude/projects/data-health-monitor/`.

### Deferred (Roadmap)
- **Shared `LabelBlock` `body` prop widened `string`→`ReactNode`** (to allow a literal `<br/>` in the Brief section) — affects every consumer sitewide, not just DHM. No issues found, not yet independently verified elsewhere.
- **Shared `ContentHub` gained 4 new opt-in props this session** (`compact`, `rootAngleDeg`, `hideLeaves`, `onHubTextSize`) — all default-off/unset, SW-Obs's "Data. Data. Data." section (the only other consumer) confirmed unaffected by inspection, not yet re-verified live.
- **`CmdbSunburst` interactions beyond hover** (standard D3-sunburst patterns, hover-highlight already built): breadcrumb trail showing the hovered arc's ancestor path; click-to-zoom (re-center the sunburst on a clicked segment); center-hole label (hovered name/count, or a "back to root" control once zoomed); legend/label hover sync, once a legend exists again (current one is hidden — `SHOW_CALLOUTS`).
- **`CmdbSunburst` inline labels need to be made responsive** — currently a flat `12px` (`.categoryLabel`/`.classLabel`/`.ciLabel` in `CmdbSunburst.module.css`), no scaling for smaller screens. Two fluid-scaling approaches were tried and reverted this session (a chart-size-relative scale that didn't visibly shrink at normal window widths; a per-arc geometric-proportion scale based on each segment's own arc length/ring thickness) — revisit with a clearer spec for what "responsive" should mean here before attempting again.

### Resume Context

**Page scaffolded, nothing visually confirmed.** Order per `page.tsx`: Intro → Brief → Slower Time to Value → Root Cause → Opportunity → Domain & Architecture Immersion (`CmdbSystemMap`) → CMDB Framework → Sunburst → Data Certification → Triggers → XOPS transition → CMDB-to-XOPS → shape sorter. (Older notes say Opportunity was moved to the end; the code doesn't show that — confirm which is wanted.) Copy came from the user; do NOT follow `ReviewDoc/Rewritten/data-health-monitor-web.md`. `.detailBlock` is the page-wide detail width.

### `FrameworkShapeSorter` — cylinder still visually wrong
**Open:** user says the cylinder is off, cause undiagnosed — ask for a description or sketch before changing code. Square, triangle, row alignment reported correct. Eventually scales to all 5 framework layers.
**Warning:** if a change doesn't show, check for duplicate `next dev` processes.

### `CmdbSystemMap` (blind)
**Open:** visual check; ring rotation (together vs per hub undecided); tune radius/arc/gap and `CONVERGENCE_RADIUS_MULTIPLIER` (user wants to keep adjusting); leaf-label collision avoidance. Background clutter declined.

### `CmdbSunburst` (blind)
**Open:** re-derive `AnnotationCallout` anchors and re-enable (`SHOW_CALLOUTS`); responsive labels and more interactions (see Deferred); relationship-connector spacing not checked since last fix. `cmdbData.ts` is a separate illustrative dataset (72 CIs), not the XOPS one.

### Process Diagram / Connector System
Read the `process-diagram-builder` skill before touching (`DataCertificationTriggers` is the reference).
**Open:** visual check of Certification Cycle Closes (merge point, lead-out, 2 pain cards); the other pain cards still sit in grid flow — taking all out of flow offered, not done; after this diagram, scope the data-driven diagram tool (PLAN.md).
