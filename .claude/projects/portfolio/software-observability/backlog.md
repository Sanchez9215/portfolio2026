# Software case study — backlog

Read only the entry for the section being worked on. Delete an entry when the user approves it or the section is gone.

**Trap:** all hidden sections except Next Steps were deleted 2026-12-08 (commit `7c18f65`, with their files). Older entries below that call a section "hidden, not deleted" are out of date.

## Deferred (Roadmap)

- **Full presentation version of the case study** (user): add the working sessions with customer success, engineers and advisors. Left off the web version.
- **Table UX fixes** (custom columns, drag to reorder): not needed in this web version.

- **Final Overview tables: clean up columns** (user, revisit later) — way too many columns, Renewal stage especially; the Operational order could be closer to All Software's. The current order (`FINAL_COLUMN_ORDER` in `xops-overview/OverviewScreen.tsx`) is not approved.
- **Focusing the MVP: no orphans** (user, eventually) — fix the mountain labels' body text so no line ends on a single word. The section is otherwise approved.
- **After production launch: tooltips** (user) — fix the swatch and the content of the tooltips, content specifically on the Overview; add tooltips anywhere else they are missing. Swatch: possibly go back to a square swatch everywhere. Overview: maybe add a breakdown of the top 5 titles that make up the data point.
- **Rename `"intent"` internal key** — Timeline milestone label changed to "Early Assumptions" (was "Design Intent"), but the underlying `TimelineMilestone`/`phase` key stays `"intent"` throughout `Timeline.tsx`/`OverviewPrototypeHotspots.tsx`. Rename the key to match down the line, not done now.
- **Prototype card pattern — 1 of 3 resolved** — `section.unifying-systems-prototype` swapped this session to `ImgCard`'s bare `images` row (no longer sticky/scrolling — cards now stack under the label/text block). `section.unifying-systems` and `section.parallel-prototyping` still inline their own copy of the sticky-label/image card CSS — same fold-into-`ImgCard`-or-`PrototypeCard` fix applies whenever those two stop needing the sticky-scroll behavior.
- **Rewrite visual track** (hero image/recording, full-prototype capture, before/after slider, drag-and-drop clip, annotated hotspot row anatomy) — see `earlier-plans.md`'s "Visual storytelling" section; not gating the content rewrite.
- **Redesign the tooltip branch connector** — `AnnotationConnectorHotspot`'s `branch` (two-target tooltip, joins the primary line) is a first-pass fork, no cutout on the branch target. Revisit its look once all Overview Prototype 1 question content (SAM/Financial/IT Ops × 4 categories) is in.
- **Populate "What software has been set for deprovisioning?" (SAM, What do we own?)** — no dashboard element answers it yet; pick a target, then add to `QUESTION_HOTSPOTS` in `OverviewPrototype1QuestionsMap.tsx` (TODO comment marks the spot; reason copy drafted there). Also still to review with the user: SAM questions marked "not answered" (termination clauses, unrecognized software, usage rights, mergers, procurement-vs-inventory gap). Financial's unanswered (auto-renew, long-term vs monthly, owed on contracts, overlapping tools, prepaid credits, minimum spend, entity/region ownership per license) also pending review. IT Ops' unanswered (end-of-life, outdated versions, SSO, vendor support, infrastructure dependencies, unapproved software, in-house vs bought, network coverage, entity changes) too; its provisioning/deprovisioning tooltip only points at the Provisioning tab.
- **Overview 2 tooltips for richer columns + new Renewal approach** — create tooltips (Acquisition Cost, Annual Maintenance, Months Since Purchase, Notice Period, Auto Renew, Estimated Renewal Value, Efficiency Rate); the Renewal one explains the shift to contracts. Embed currently hides Opportunity + utilization tags (not final).
- **Compliance copy vs screen mismatch** — Decision #5 copy (shadow IT / version+edition mismatch / duplicates) doesn't match `OverviewScreen`'s "Security Compliance" card; decide the intended P2 direction.
- **XOPS interactive modularity toggle** — the actual visual proof for the "Designing for Data Uncertainty" beat; lives in `xops/PLAN.md` item 12, depends on the (now built) source-tagged data model.

## Open by section

"Blind" = never visually confirmed.

### `software-observability` — Software Profile → Inactive License Distribution pass (branch `software-1.3`, UNREVIEWED, blind)
**Open:** (1) visual pass (equal frame heights, peek fade, connectors, spacing); `section.overview-revisit`/`-final` un-hidden, copy/layout not reviewed; (2) hero walkthrough's 4th row numbers shifted with the data change (see "Earlier" in the entry above); (3) no over-assigned example in the case-study profile; (4) noted, not made: relabel "Primary / Secondary Owner" by role (business vs technical); (5) Completion … Next Steps still hidden; (6) registry not updated.
**Warning:** label connector targets use fragile structural selectors; the data rules change the shared XOPS dataset (every screen).

### `software-observability` — Overview Prototype 1: column tooltips + connectors (`software-1.3`, UNREVIEWED, blind)
**Open:** (1) tab 2–4 tooltip labels, targets, groups, sides were invented by the agent — need review; (2) dx < dy connector case left as-is; (3) selected-label marker is colour only; hover pill has no button fill; (4) no Clash Medium file in project; (5) visual pass; (6) registry. Old hotspots behind `SHOW_LEGACY_HOTSPOTS=false`; starting-design section and centre lines hidden, not deleted.

### `software-observability` — context section + bridge opener rework (`software-1.3`, UNREVIEWED, blind)
**Open:** (1) visual pass (snake timing vs card stem, snake drop vs question text, burst scale); (2) `$45M`/`27%` unsourced; red block 200px height and metric line-heights skipped; (3) make `.page` hooks (test-only type shrink) global later; (4) registry (MetricCard compact, LabelBlock/Block hooks, `data-bridge-cards`); (5) the software-1.2 entry below is stale (light theme, `BridgeSectionPin` gone) — confirm before removing.

### `software-observability` — Framework section rework (`software-1.3`, UNREVIEWED, blind)
**Open:** (1) visual pass; (2) TEST colour rules still in `CubeLattice.module.css` — decide what stays; (3) 70vh eyes frame overlaps the cube figure; (4) `INSIGHT_*`/`RING_*`/`DOT_*` are first guesses, performance untested at 300 hubs; (5) "save a copy" asked, not done (offered: git commit / copies / outside folder); (6) old Framework Adaptation section has only its text block; (7) registry.

### `software-observability` — software-1.2 restructure (branch `software-1.2`, UNREVIEWED, blind; possibly stale, see context entry)
**Open:** (1) visual pass (whole-section pin clipping, hover flicker, scaled `BridgeCards`, label alignment); (2) categories 2–4 lorem; (3) shared `SectionIntroduction` colour edits are NOT page-scoped and leak to other case studies; (4) contrast: transparent tooltips over dim overlay, grey-750 on grey-200; (5) `$45M` vs PLAN's Zylo $19.8M; (6) `ShiftLabelToTarget` unused; (7) registry.

### `software-observability` — question embed + tooltips + center line + Learnings (`software-1.1`, UNREVIEWED, blind)
**Open:** (1) visual pass; (2) tooltip offset differs rising vs descending — user said skip for now; (3) roll `cardStyle` out to other embeds one at a time; (4) stage notes need shorter copy from user before un-hiding (`SHOW_STAGE_NOTES`); (5) Compliant has only SAM tooltips — deliberate; (6) `autoPlace` built but OFF (earlier-plans.md "Question-embed tooltip placement + pointer"); (7) registry; (8) priority mountain (`MountainTerrain.tsx`): add tier labels (peak = goal, then SaaS only, Opportunity, compliance narrowing; user edits draft), place descoped features after the peak is right, optional scroll-driven climb.
**Next:** bring in the descoping material after Learnings (earlier-plans.md "Trim pass + Bridge", "Decisions update").

### `software-observability` — bridge → insights → success (`software-1.1`, UNREVIEWED, blind)
**Open:** (1) visual pass (pin spacing fix unconfirmed, arc travel, question mosaic/loop speed, beam cone vs 400px square, 0.5s feels compressed?); (2) categories 2–4 lorem; (3) Insights goal bodies long; no line Insights → Success; (4) Data Limitations → Overview P1 embed hidden at the time (partly un-hidden since); (5) `QuestionsRolesPrism*`, `prism.svg`, `burst.svg` unused; eyes and beam duplicate cone math; (6) registry.

### `software-observability` — framework figure + Data Limitations → Data Dictionary (`software-1.1`, UNREVIEWED, blind)
**Open:** (1) visual pass (snake hexagon-x fix unconfirmed); big-eye beam "isn't respecting the rules", cause never found; (2) logo row should be one row — user said "24px", gap or logo height unanswered; (3) `/principal-lens` decisions awaiting user: snake origin; map dictionary Source column to the 4 systems; meaning of "Organization Threshold"; merge/reorder Adaptation/Observability/Framework; cut Intent card paragraph + merge Criticality/Pain Points columns; tighten Data Limitations copy + logo caption + un-hide Overview P1 intro; dictionary fixes (Renewal Date calc, "this case study's core thesis" cell, Duplicate Assignment vs over-assignment); (4) Starting Design + Overview P1 intro hidden at the time; (5) registry.

### `software-observability` — tooltip-embed pass + opening narrative (UNREVIEWED, blind; preview = `ff214fa` on `software-updates`)
Page order and hidden/archived sections live in `page.tsx` comments.
**Open:** (1) pointer-free notes (`AllSoftwareIssuesMap`, `RowAnatomyMap`) show locally but NOT on Vercel preview; fix unconfirmed — run `npm run build && npm start`, DevTools search `stageNote`; (2) tooltip/note placements, Data Dictionary header + image offset, Role Lens image fade, Our Target role titles unreviewed; (3) `section.role-lens` has no label; (4) hidden/archived sections as marked in `page.tsx`;
**Fold into shared code:** text-section recipe (~9 sections), 75% centered image rule ×2, 128px pre-row gap ×2, duplicated notes-row logic.

### `stakeholders` / `building-blocks` / `software-system-map` (ongoing, blind)
**Open:** user will define the next question categories (see `earlier-plans.md` `SoftwareSystemMap`); verify ring fit under question row, arrowhead colour, hover-focus beats question highlight; stale header comment in `SoftwareSystemMap.module.css`. User is hand-tuning the map's spread/gaps/radius — don't treat current values as settled.

### `section.data-dictionary` — connector system + table border + Intent card
**Open:** `11px` text has no token; no responsive/mobile pass (all fixed px).

### `section.framework-adaptation` — eyes-collage hub (blind except layout fix)
**Open:** finalize the light beam (shape, blend, mouse tracking). `section.observability-eyes` is hidden — don't re-enable without asking. **Unreconciled:** this vs the funnel/spine entry below — ask which is current before building on either.
**Warning:** the two halves are one `<Section>` so the blend works; hub y-pin depends on `data-eyes-row`; apply `mix-blend-mode` once on the `<g>`.

### `gaps-identified` — hexagon honeycomb (not visually verified)
**Open:** check field scale/position, even 16px gap, reveal stagger, text not overflowing hexagons.

### `unifying-systems` — sticky scroll-scrub (matches `parallel-prototyping`)
**Open:** verify pin/scrub/release, label parking, card hand-off, fade-in timing, copy still reads correctly. `unifying-systems-prototype` stays static.

### `the-problem` sticky-stage sequence (blind)
**Open:** verify whole sequence, true fullscreen without clipping, clean release into Research, empty space under small card; strip `markers:true` (3 triggers); last message may clamp/fade at card edge.
**Warning:** sticky not GSAP pin; card resizes for real (no `transform:scale`); `messageScreenEl` stays a sibling of the card; explicit text lines, not SplitText. Read the GSAP skills first.

### `section.framework` — pinned spatial diagram (`FrameworkScene`, since hidden)
**Open/unverified:** star `spikes`/`innerRatio` guessed; row positions, margins, paddings, `RISE_LENGTH`, connector styling not matched to Figma.
**Warning:** one pin, one timeline — never two ScrollTriggers pinning one element.

### `testing-the-experience` — `LegacyExperienceEmbed` (no ghost cursor)
**Open:** React key-spread warning + GSAP `<line>` attribute errors from `FrameworkScene.tsx`; deferred exit/restart control for the 4 hotspot embeds.

### `SectionIntroduction` — entrance + ghost-cursor walkthrough
**Open:** no visual pass since the reveal sequence was removed; `TIMING` values experimental (user tuning).
**Warning:** keep `primeScroll()`; no global `gsap.ticker.lagSmoothing` change; `LazyMount` keeps heavy sections off the hero's first load.

### `framework-adaptation` → `observability` funnel/spine (blind; earlier-plans.md says funnel animation since removed)
**Open:** verify seamless stroke, over blob / behind almond, funnel growth, tip meeting.

### `insights-and-goals` — funnel/spine/badge motion
**Open:** reuse the `MorphSVGPlugin` flat→shape technique for `framework-adaptation`; scroll-up should not reverse animations (not built; scope undecided: new system only vs whole section).

### Rewrite content pass
Beats 1–12 done; per-beat status in `earlier-plans.md`. Beats 13–14 superseded by hotspots.

### Hotspot annotation system — 4 live embeds
**Open:** only Overview 1 has had any visual check. Verify Overview 2, All Software (nth-child column targets), Profile P1 (side-panel chrome), Final Lifecycle Timeline (hugged card); `widthFromSelector`, inactivity-threshold pan, utilization-rate auto-scroll (may need instant jump); rect-chase speed; tooltip `placement` per hotspot; touch support not started.
**Warning:** no explicit `height:100vh` on a pinned hotspot section (breaks the pin).

### Overview Prototype 1 — "annotation connector" style (experiment)
**Open:** user wants to add an "annotation player"; concept not yet explained. Prototype 2 and `HoverRevealOverlay` are commented out, not deleted.

### Overview Prototype 1 — question buttons + per-category tooltips (blind)
**Open:** visual pass on placements/overlap; tooltip drop-shadow (element + value awaiting user); SAM "Per Title" tooltip on hold; IT Ops none under Cost/Compliance, Financial none under Compliance (nothing answerable).

### Overview Prototype 1 → 2 — Learnings + Decisions (blind)
**Open, in order:** (1) Decisions update — pick form (tooltip vs short cards vs both), draft copy with user; (2) All Software P1 tooltips as lineage (carried over / reshaped / new); embed is bare; (3) transition line after Decisions embed; (4) user visual pass; (5) compliance copy mismatch (the over-assignment narrowing is later in the project — don't apply it to Overview).
Also open: drop-shadow; tooltips for the richer columns. Overview card player (`section.prototype-validation`) commented out temporarily.

### Overview Prototype 1/2 — card player + Timeline sidebar (blind)
**Open:** visual pass (button pairs, width animation, Escape, tooltip colour/flip/width); shared "Player" component deferred until this is confirmed; internal `"intent"` key rename (see Deferred).
**Warning:** CSS-module class names can't be targeted from another module — use CSS variables.

### `section.lifecycle-timeline` — `LifecycleTimelineScene` (beat 19, partial, blind)
**Open:** visual pass; `generating-events` merge/rewrite not verified.

### `data` + `parallel-prototyping` sticky-scroll scenes (blind)
**Open:** verify pin/release, label parking and hand-off, gallery fade, hub webs unclipped. Confirm: sticky label background, gap tokens, copy kept over Figma tweaks, left text aligned to col 1 (Figma inset 32px).

### `section.data-dictionary` + `section.prototype-validation` split (beat 12)
A later earlier-plans.md entry says `DataDictionaryScene` was since fully rebuilt, dropping its old open items.
**Open:** check both sections render and transition in the new order; touch support.
**Warning:** if pinned `.stage` returns, it sits at `top:0` — no nav offset without asking.
