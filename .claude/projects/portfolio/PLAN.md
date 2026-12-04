# Portfolio — Plan

**Intent:** Roadmap + rationale for the whole portfolio site. Formerly `Software Observability — Rewrite Plan`; merged with the former `portfolio-shell/PLAN.md` since it's one doc set now (see `progress.md`'s intent line for why).

## Software Observability (case study rewrite)

**Roadmap:** the concise rewrite (`ReviewDoc/Rewritten/SW-observability-web.md`) — 32 target beats replacing the current 68-entry section list, in place, on `sw-observability-rewrite`. Status per beat only; content decisions go in `DECISIONS.md` once made (create when the first one lands).

**Source doc:** `ReviewDoc/Rewritten/SW-observability-web.md` — treat as the spec for copy/structure per beat. Current-section mapping below is a starting read; confirm against `page.tsx` when a beat is actually worked.

**Status legend:** ⬜ not started · 🔶 in progress · ✅ done

---

| # | Beat | Action | Current section(s) | 🔍 Needs you | Status |
|---|------|--------|---------------------|---------------|--------|
| 1 | Intro | keep copy, swap hero visual | `SectionIntroduction` | ~~real impact figure~~ (kept, no hard number available), ~~timeline dates~~ (Q2 2025) | 🔶 content done; hero visual now a real entrance animation + scripted ghost-cursor walkthrough (`software-experience-embed`, `ghost-cursor`) — see progress.md and "Layer Inspect" below. Timing not yet tuned |
| 2 | Brief | unchanged | `section.brief` | — | ✅ verified unchanged |
| 3 | The Problem | unchanged | `section.the-problem` | — | ✅ verified unchanged |
| 4 | User voice | unchanged copy | `section.user-quote` | ~~quote attribution~~ (added: sentiment, not a real single source) | ✅ |
| 5 | Stakes | unchanged | `section.support-metrics` | ~~stat source citation~~ (Nexthink 50%, Zylo $19.8M — replaced $45M) | ✅ |
| 6 | Research | cut 3 empty xs labels | `section.research` | — | ✅ |
| 7 | Insights & Goals | tighten Goal 2 body | `section.insights-and-goals` | — | ✅ |
| 7a | Stakeholders (new beat) | new section, not in the original rewrite doc | `section.stakeholders` | — | 🔶 built this session (`StakeholdersContent`), sits right after Insights & Goals, before Observability First. Figma node `1288:220`. Renumbering beats 8–32 to close the gap is still open — not done yet. Blind pass, see progress.md |
| 8 | Observability First | merge + promote to display beat, cut hedge line | `section.framework-adaptation`, `section.observability-first` | — | 🔶 framework-adaptation trimmed; observability-first is now the `ObservabilityEyes` collage; sections kept separate, joined by a funnel/spine transition motif (`FrameworkFunnelSpine`, blind pass — see progress.md) |
| 9 | Data. Data. Data | unchanged | `section.data` | — | ✅ copy unchanged; reworked into a 100vh sticky-scroll scene (centred context + scroll-scrubbed hub column) — see progress.md |
| 10 | **Designing for Data Uncertainty** (new labeled beat) | merge two one-liners into one thesis beat | `section.modular-design-approach` (absorbed `section.data-ops`) | ~~which data category fell through~~ (proof deferred to XOPS's planned interactive modularity toggle, `xops/PLAN.md` item 12) | ✅ merged + trimmed to one line each |
| 11 | Parallel Prototyping | unchanged | `section.parallel-prototyping` | — | ✅ copy unchanged; reworked into a 100vh sticky-scroll scene (left display block + scroll-scrubbed prototype gallery with sticky top labels + fade-in) — see progress.md |
| 12 | Prototype Validation | elevate glossary as evidence | `section.data-dictionary`, `section.prototype-validation` | — | 🔶 split into two sections this session: `section.data-dictionary` (`DataDictionaryScene`, the pinned scaffold→real-table build, was phases 2–5 of the old combined scene) now sits right after Parallel Prototyping; `section.prototype-validation` (plain full-100vh `LabelBlock` reveal, was phase 1) now sits after it, leading into the first hotspot section; see progress.md Resume Context |
| 13–14 | Overview Prototypes 1 & 2 | superseded — see "Hotspot Annotation System" below | `section.overview-prototype-1`, `section.overview-prototype-2` | — | 🔶 both prototypes now live-embed hotspot experiences (Proto 1: 7 Assumption hotspots; Proto 2: 7 Decision hotspots, blind pass); touch support still open. Sidebar redesign in progress (countdown/button/shortcuts + Timeline restyle, Figma nodes 941:774/941:812/941:810) — direction is to eventually extract a shared reusable "Player" component for the other hotspot experiences (All Software, Profile, Final Lifecycle Timeline, currently on the older `HotspotOverlay` scroll-pin mechanism), deliberately deferred until this instance is built + visually confirmed first; see progress.md Resume Context |
| 15 | All Software View | merge, delete Core Attribute Intent + gaps-identified transition | `section.all-software-view`, `section.core-attribute-intent`, `section.gaps-identified` | — | 🔶 `gaps-identified` superseded — rebuilt as a kept hexagon honeycomb scene (`GapsIdentifiedHexScene`), not deleted; see progress.md. All Software View / Core Attribute Intent merge still open |
| 16 | All Software Prototype 1 | cut to 4 judgment cards | `section.all-software-prototype-1` | — | 🔶 superseded — live hotspot experience built (`AllSoftwareLegacyHotspots`), all 8 cards kept as hotspots instead of cutting to 4; blind pass, see progress.md |
| 17 | Software Profile | delete Utilization & Cost Summary, fold line into Profile Block | `section.software-profile`, `section.software-profile-quote`, `section.utilization-and-cost` | — | ⬜ |
| 18 | Profile Prototype 1 | cut "Product Identity/logos" card | `section.profile-prototype-1` | — | 🔶 superseded — live hotspot experience built (`SoftwareProfileLegacyHotspots`), all 5 cards kept as hotspots instead of cutting Product Identity; absorbs `section.software-profile-quote`; blind pass, see progress.md |
| 19 | Lifecycle Timeline + Generating Events | keep all, rewrite one display line | `section.lifecycle-timeline`, `section.generating-events`, `section.event-iterations`, `section.final-lifecycle-timeline` | — | 🔶 `lifecycle-timeline` rebuilt as a pinned word-reveal scene (`LifecycleTimelineScene`); other 3 sections + the display-line rewrite still open, see progress.md |
| 20 | Unifying Systems | merge with Setting a Blueprint, compress method clause | `section.unifying-systems`, `section.unifying-systems-prototype` | — | ⬜ |
| 20b | Scoping the Flow | split out of Unifying Systems: headline + description + feasibility decision-tree diagram (why end-to-end reclaim was descoped for this iteration) | `section.scoping-the-flow` | — | 🔶 built, awaiting review |
| 21 | Testing the Experience | copy unchanged | `section.testing-the-experience` | — | 🔶 live connected embed (`LegacyExperienceEmbed`) replaces the static image plan, fully interactive, no ghost-cursor here — the ghost-cursor walkthrough actually lives on beat 1's hero embed instead (prior status here was stale, corrected in progress.md) |
| 22 | Validation | merge Two Track Validation + cross-functional sessions, cut résumé line | `section.two-track-validation`, `section.cross-functional-sessions`, `section.phase-one-clarity` | — | ⬜ |
| 23 | All Software: Issues → System Debt → Final | restructure — merge issue/fix cards into before/after pairs | `section.all-software-direction-issues`, `section.direction-issue-annotations`, `section.all-software-experience-issues`, `section.experience-issue-annotations`, `section.design-system-refinements`, `section.refinement-annotations`, `section.all-software-final`, `section.all-software-final-design` | — | ⬜ |
| 24 | Table Anatomy | cut Vendor/Category cards, fold Tooltips in as trust card | `section.table-anatomy`, `section.row-anatomy`, `section.tool-tips`, `section.tool-tips-final-design` | — | ⬜ |
| 25 | A Configurable Surface | merge Customizable Columns + Drag-and-Drop into one beat | `section.custimizable-columns`, `section.custimizable-columns-final`, `section.Drag-and-Drop-Reordering`, `section.Drag-and-Drop-final` | — | ⬜ |
| 26 | Software Profiles: Issues → Final | trim final cards 8 → 4 | `section.software-profile-issues`, `section.profile-issue-annotations`, `section.software-profile-final`, `section.profile-final-design` | one issue card's body doesn't match its label — real observation? | ⬜ |
| 27 | Scope and Trade-Offs | unchanged, lead with the decision | `section.scope-tradeoffs`, `section.descoped-views` | — | ⬜ |
| 28 | Inactive License Distribution | merge 3 chart sections into 1 | `section.inactive-license-distribution`, `section.distribution-overview`, `section.inactive-by-departments`, `section.inactive-by-costCenter` | — | ⬜ |
| 28b | Inactive License Distribution intro | label + headline + description (focus: employees, departments, cost centers; top-ten rationale), same intro block as Unifying Systems | `section.inactive-license-distribution` | — | 🔶 built, awaiting review |
| 29 | Software Overview Revisit | delete completion QuoteBlock | `section.overview-revisit`, `section.overview-final`, `section.completion`, `section.final-design` | — | ⬜ |
| 30 | Product & Business Impact | unchanged structure | `section.impact`, `section.goal-connections` | velocity (ping→ship timeline), Broadcom number, named engineering moment | ⬜ |
| 31 | Reflection | merge 2 cards into 1, add concrete cut-metric example | `section.reflection` | which metric got cut between prototype 1 and 2 | ⬜ |
| 32 | Next Steps | unchanged | `section.next-steps` | — | ⬜ |

---

## Hotspot Annotation System (beat 13, supersedes prior ✅ status)

Replaces the static Assumption/Finding cards under Overview Prototype 01 with a scroll-driven interaction on the live `OverviewLegacy` embed (Figma node `914:5296`, file `C3PsgZV3jZMHgm4bFZJOVP`): the embed grows from small → full-width as the section scrolls into view, then pins to the top of the viewport. While pinned, a spotlight overlay dims everything except the target UI element(s) for the active hotspot; a pulsing circular hotspot marks it, and a yellow-accent (case study's own yellow/500) tooltip card ("Assumption" label) surfaces the original assumption behind that design choice. Scrolling advances the sequence — current hotspot/tooltip fades out, the next fades in — until the pin releases and normal scroll resumes.

**Status — all 7 hotspots built, mechanism complete:** Geographic Filtering, Licensing Model Breakdown, Expiring Licenses, Inactivity Threshold, Compliance Granularity, Lifecycle Stage Terms, Stage-Level Alerting. Over-Assignment intentionally skipped. Every hotspot's body is the original Assumption line from the Assumption/Finding cards, except Geographic Filtering (keeps its own already-final line). The 8 hidden static cards' fate (delete vs. keep as recap) is still undecided.

Two mechanism extensions beyond the original single-target/single-beat design:
- **Multi-target spotlight** — `HotspotOverlay` accepts `targetIds: string[]`; each id gets its own cutout via a single SVG `<mask>` (one dark fill, multiple holes) instead of one box-shadow-spread div per cutout, which compounded darkness across cutouts when a hotspot had more than one target.
- **Multi-beat hotspots** — `useScrollHotspotSequence` flattens hotspots into "slots" (`subBeats`, default 1); Stage-Level Alerting uses 3: highlight (button + flagged rows, via `Table`'s `dangerHotspotId` prop) → modal forced open → modal forced closed, ending the sequence, via `OverviewLegacy`'s `forceAlertsOpen` prop.

**Pinned-viewport panning:** the embed's true content height exceeds one viewport once nothing gets cropped, so `pin:true` alone made anything below the fold unreachable. `LiveEmbed` now supports a fixed `viewportHeight` + `panTargetIds`: the container stays a fixed height (viewport minus nav, measured live) and the canvas pans vertically to center whichever hotspot is active, scrubbed by the same slot-local progress as the spotlight (no independent timer). `AlertsPanel` needed a portal to `document.body` — its `position:fixed` backdrop was getting trapped inside the transformed (scaled + panned) canvas, which becomes the containing block for fixed descendants per spec — plus a `boundsRef` so the backdrop matches the embed wrapper's exact edges, with the panel inset 32px inside via padding.

**Mechanism history:** tried wheel-jacked stepping (capturing `wheel` events, blocking native scroll, one gesture = one step) to guarantee a single scroll gesture never skips past a hotspot — reverted after repeated breakage (pin not engaging, page scroll getting stuck, animations killed mid-flight) traced to GSAP `pin:true`'s async `onEnter`/`onLeave` racing against manual `preventDefault()`. Currently on the scroll-scrubbed `ScrollTrigger` (`scrub` + `snap`) approach in `hooks/useScrollHotspotSequence.ts`: pin holds for a fixed scroll distance per slot (1200px), each grows (15%) → holds → shrinks (15%) with no gap, overlapping directly into the next. Known accepted trade-off: a fast/momentum scroll can still carry through more than one hotspot in a single gesture — not solved, deliberately deprioritized after the wheel-jack rebuild proved worse than the problem it fixed.

**Known gap — touch support:** not started. Needs its own pass.

### Static goal-mapping overlay (Overview Prototype 01, new track)

A second, separate use of `AnnotationConnectorHotspot`: not the scroll-driven Assumption walkthrough above, but a static, all-at-once overlay mapping real stakeholder questions (gathered by the user, tagged SAM/Financial/IT Ops) onto the elements of `OverviewLegacy` that answer them — one annotation set per case-study Goal (1: source of truth for ownership/spend/compliance health; 2: renewal signaling + negotiation leverage; 3: recoverable spend from unused licenses). Lives in its own new section on the case study page (`section.overview-prototype-1-questions`, directly below the new `section.overview-prototype-1` display-only intro block), separate from the hidden `section.prototype-validation` walkthrough. Revives `OverviewPrototypeHotspots.tsx`'s old dead `ANNOTATION_HOTSPOTS` static-render pattern (no step state, no player) rather than building new step machinery.

**Direction (confirmed, supersedes the Goal-by-Goal split above):** the same 4 question buttons as `SoftwareSystemMap` sit above the embed; clicking one shows that category's tooltips, built role by role (SAM → Financial → IT Ops), each tooltip pointing at the element that answers it and carrying one role tag. Only questions the dashboard genuinely answers get a tooltip; unanswered ones are held for a review with the user. "What do we own?" is done for all three roles; What does it cost? / How is it used? / Are we compliant? not started. Tooltip layout: question, 8px, role tag, connector line, reason. Multi-target questions use a `branch` connector (first pass — redesign deferred, see progress.md).

### Overview Prototype 1 → 2 narrative (Learnings → Decisions) — plan, confirmed in conversation

**Built (blind, unreviewed):** `section.overview-prototype-1-limitations` ("Learnings" LabelBlock) → `section.overview-prototype-1-learnings` (`OverviewPrototype1LearningsMap`, legacy Overview + learning tooltips) → `section.overview-prototype-2-decisions` (`OverviewPrototype2DecisionsMap`, real `OverviewScreen` + decision tooltips). Both embeds show all tooltips at once, no role tags, title = element, body = learning/decision. Stage-Level Alerting is deliberately excluded everywhere here — user's call, do not circle back to it.

**Intro section:** built (`section.overview-prototype-2-intro`). Open: transition line into the rest of the experience.

**Decisions update — direction not yet picked: a tooltip on the Decisions embed OR an improved section** (user undecided). Content to carry, all confirmed in conversation:
- **Column changes P1 → P2, by stage** (Procurement→In Evaluation, Provisioning→Rollout, Active→Operational, Renewal): stages got their own columns for context + key data; Renewal stopped inheriting Active and became contract-shaped (Notice Period Deadline, Auto Renew, Estimated Renewal Value, Efficiency Rate). Stage rename is already explained by the org-agnostic Lifecycle Stages tooltip — don't repeat.
- **Counts gained a % of Licenses Purchased** (Assigned/Inactive/Active etc.) — the baseline, so each number has scale.
- **Opportunity = seat price × inactive licenses** (reclaimable). Chosen because, once integration work started, we didn't know how much financial data we'd get or how complete it was.
- **MVP scope cut to SaaS only** (where most spend is). Open Source + Perpetual tabs stay visible for marketing only, disabled at launch.
- **Timeline note (SaaS-only timing superseded — see "Wrap-up: storyline review" → Answered A): the SaaS-only scope and the Opportunity calculation came AFTER Profile Prototype 1 was finished** — don't present them as part of the original Overview P2 thinking.
- **Compliance scope cut: only over-assignment** — other non-compliance types' data would be hard to get; over-assignment is the one we'd have visibility into. Like SaaS-only and Opportunity, this happened LATER in the project, once integration work started — it is NOT Overview P2 thinking, so don't apply it to the Overview P1/P2 embeds or their compliance copy; it belongs to the later part of the story.
- Org context + Total Spend were dropped from P2 stage tables then restored (expert lens: Opportunity/Estimated Renewal Value need spend as denominator; B.U Owner routes who acts). Category kept.

**Column-consistency pass (done):** labels unified to Est. Annual Cost / Assigned / Total Spend; P2 "Vendor" bug fixed (P2 had relabelled publisher as Vendor — now Publisher + Vendor (reseller) like P1); Category, B.U Owner, Total Spend restored in P2 Rollout/Operational/Renewal; In Evaluation + Procurement Vendor populated per-SKU (`resellerForSku`, own hash — shared rng untouched).

**Overview P1 Questions embed (built, blind):** landing = bare embed; selecting a category shows its tooltips + two note cards above the lifecycle card ("Lifecycle Stage Visibility", "Baseline Columns", 3 cols each, 32px gap/offset) + a stage-question column 32px left of the card showing only the entry for the open stage tab. Compliant has no stage questions (table has no compliance column — deliberate gap).

**Analysis (agreed):** P1 answered "what do we have" (counts, filters, 90-day renewals, status-ratio compliance). P2 answers "where is money lost or at risk" — an action view. Question evolution: spend by vendor → spend by *license model* (+ cost to own per model); license expirations → *contract-level* renewal (end/notice dates, auto-renew, estimated value); assigned/unassigned counts → *reclaim/underuse* (utilization, Opportunity); compliance status ratio → *cause* of non-compliance; lifecycle stage tabs → *defined* stages (tooltips). Per-role critical answers — SAM: what can be reclaimed, exposure by model, what's due at renewal + notice; Finance: where spend concentrates by model, cost to own, renewal value + auto-renew; IT Ops: what stage each title is in and what it means, security signals. Intent improvements to fold in: each question maps to an action (reclaim/renegotiate/renew/patch); the contract, not the license, is the unit of truth; context shown where the decision is made (richer columns); org-agnostic language; honesty about data uncertainty (compliance, stages stayed open to fine-tuning).

**Notes the user flagged:** (1) richer columns (Acquisition Cost, Annual Maintenance, Months Since Purchase, Notice Period, Auto Renew, Estimated Renewal Value, Efficiency Rate) and the new Renewal approach need their own tooltips — the new renewal approach explains the shift to contracts; the license-model columns are the result of that focus, giving contextual data. (2) The embed hides Opportunity and the utilization tags (`showOpportunity=false`, `showUtilizationTags=false`) because they weren't final. (3) **Compliance mismatch, keep noted:** Decision #5's copy says compliance surfaces "shadow IT, version and edition mismatch, duplicate assignments", but `OverviewScreen`'s card is "Security Compliance" (Patch Required / Outdated Version / Support Ended / Policy Violation). Copy and screen disagree; user confirmed they want the jargon copy for now — resolve which is the intended P2 direction before this ships. (4) Lifecycle decision credits the CPO (user confirmed CPO, though recalled CIO earlier). (5) User wants plain language a recruiter/medium-technical reader can follow (e.g. decision #2: goal was to save money and cut waste).

## Trim pass + Bridge (software case study, `software-1.1`)

**Trim (done):** page cut to intro + prototype → findings → final embeds, in build order; everything else is behind `SHOW_CUT_SECTIONS` (`page.tsx`), hidden not deleted, brought back as needed. "Not Ready for Scale" content is permanently out of this story. Kept descoping/limitations material (Data Limitations, Scope and Trade-Offs, SaaS-only, Opportunity, compliance narrowing) is still hidden — restore as needed.

**Bridge (software case study, supersedes the prism plan) — content order, built blind:** opener (burst + "Working Backwards" question, then lists "The Fundamental Questions" Own → Used → Cost → Compliant and "3 roles at the core", SAM first, hung off one scroll-drawn line) → lens block (heading + trimmed detail, 12-col, snake wraps it) → pinned category cards (header label + diamond ride the arc between categories; cards stay; questions change; focus role persists; holds between changes; categories 2–4 lorem) → Insights & Goals (line continues from the focused card's bottom; rows reveal as it draws, one-way) → Success (text + 20×20 licence squares, scripted beam from `satelliteA` of the Framework Adaptation eyes, unused → red; whole sequence 0.5s in/out, reverses on scroll up) → Framework Adaptation / Observability / Framework. Prism approach dropped (files kept, hidden).

**Framework figure → Data Limitations → Data Dictionary (confirmed in conversation):** the old `FrameworkScene` is replaced by a concentric-layer figure (Insights ring ⊃ Overview hexagon ⊃ All Assets cubes ⊃ one Asset Profile cube) with a dashed "Organization Threshold" circle the Insights distortions rise through; Overview/All Assets/Profiles callouts stack on the right, Insights alone on the left. Story continues Framework → Data Limitations (logos = candidate sources) → Data Dictionary, joined by one scrubbed grey-500 line from the hexagon's bottom corner; Starting Design and the Overview P1 intro stay hidden for now.

**Rules agreed this pass:** every large (2xl) detail block uses the display text's word-by-word reveal (`Block reveal`); the opener question is exempt. Insights & Goals animates forward only. Funnel animation removed (`FrameworkFunnelSpine`, `funnel-morph.svg`). Data Limitations / Data Dictionary / Starting Design placement still undecided; the old "Integration work hadn't started…" detail block is hidden in `page.tsx` for now.

### software-1.2 page restructure (confirmed in conversation)
Page cut further to: intro → Opportunity → Working Backwards (role cards, whole section pins, categories scroll-driven) → Overview Prototype 1 (intro text + compliance/lifecycle panel copies + embed) → Focusing the MVP → priority mountain; everything else hidden via `SHOW_INTRO_TO_QUESTIONS` / `SHOW_BELOW_QUESTIONS` (hidden, not deleted). New type styles (14px labels/body, 32px red metric values) are local one-offs on purpose — standardize later. Page-scoped theme: grey-100 page, text grey-750, titles/labels grey-900.

### Question-embed tooltip placement + pointer (confirmed in conversation, `OverviewPrototype1QuestionsMap`)

Replaces the per-tooltip hand-tuned `flip`/`flipVertical`/`placeAbove` placement with computed placement, opt-in via a new `AnnotationConnectorHotspot` prop (other embeds keep their current placement). Modeled on the Data Health Monitor pain-point system: the tooltip's position is the independent variable (fixed gaps from its card), the pointer is derived to reach the target.
- **Card** = the spotlit card of each tooltip group (shared `spotlightId`); a tooltip with none uses its own target's card.
- **Gaps:** 32px tooltip → card, 16px between neighboring tooltips (from the user's sketch). Tooltips never overlap the spotlit card or each other.
- **Sides:** all four. Each tooltip takes the side nearest its target that has room; if that lane is full, the next nearest side. Order within a lane follows target position so pointers don't cross.
- **Allowed area:** the embed plus the page's content edges; tooltips may overlay other dimmed UI, sides without room are skipped.
- **Pointer:** hairline stays on the tooltip's top edge; the pointer leaves from the top-left or top-right corner (whichever faces the target so it never crosses its own tooltip's text), one straight segment at whatever angle reaches the target's nearest corner. If neither corner avoids the tooltip's own body, the tooltip slides along its lane until one does.

## Case Study Context (Software Observability)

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

### Wrap-up: storyline review (current state — start from progress.md's "PICK UP HERE" entry)

**Session goal (user's words):** wrap up the whole case study. (1) Introduce the missing important points and tie sections together so they bridge smoothly and rationally, reviewed through a product design recruiter / hiring manager lens; the storyline must be sane and impactful. (2) Then add the final slides (repeat impact points, reflection, next steps). (3) Then an overall case study sanity / storyline check. Once points are identified, refine copy to be concise. Delete unused things once we finish.

**User clarifications on the brain dump above**
- Bronze/silver/gold and "in my head" were context for the agent, never page copy.
- Point 3 is two separate moments: tags carried back to the Overview (after All Software's final design; one sentence at the end of All Software View) and the Insights cut (final reviews; stays in Overview Revisit at the end).
- Publisher logos: user said "ok" to the assessment (good engineering-partnership story, first thing to cut): one sentence in All Software View if length allows.
- **Focusing the MVP should be only requirements ("what we need" for this version).** Then design work; "how far can we go" belongs in Scoping the Flow; the Core Value Workflow is the concept that comes out of it. The financial opportunity calculation still needs a home (user asked for help).

**Root cause found:** the page runs in time order until Overview Prototype 2, then switches to screen by screen (each screen's final design included), so later pivots appear before the reader learns they happened.

**Timeline problems**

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

**New section: scope + dollar value (proposed, between Overview Prototype 2 and All Software View).** Draft copy, not approved: "Partway through profile design, we learned we couldn't get reliable contract or full financial data. Dropping financials would have stripped out the value, so our Director of Product and I settled on total waste: price per seat × inactive and unassigned licenses." The SaaS-only cut is now proposed for this same section (timing words in the draft still need to cover both).

**Proposed order from the MVP on (walked through step by step; not yet explicitly approved)**
1. Focusing the MVP (needs only): turns research into what this version must do, so each solution can appear later as worked out.
2. Overview Prototype 2: answers those needs, license model breakdown as focal point; sets up the next beat.
3. NEW scope + dollar value: what changed, before the reader sees designs built on it.
4. All Software View: first use of the dollar value to rank software; ends with the tags-carried-back sentence.
5. Software Profile, Lifecycle Timeline, Unifying Systems: which software → why → history → relationships.
6. Scoping the Flow: how far the product can act on its own; why end-to-end reclaim was left out.
7. Core Value Workflow: what remains after the cut (find waste, value it, narrow to who holds it).
8. Inactive License Distribution: delivers the narrowing step.
9. NEW what shipped (Microsoft + ServiceNow): the outcome after the full design.
10. Overview Revisit, Final Experience, closing: back to the start to show the change, then try it.

Data Limitations: add Zscaler + ServiceNow logos as expected sources, which "what shipped" pays off.

**Answered**
- **A.** SaaS-only came after Overview Prototype 2 (assumed "Overview"): license-model tabs designed, reviewed, scoped out.
- **B.** Money terms and table decisions: see `DECISIONS.md` (supersedes "price × inactive" in the brain dump above).
- **C.** Mountain keeps the faded "later" items, worded as needs.

**All Software table + Table Close-Up (confirmed; build state in progress.md's "PICK UP HERE", rationale in `DECISIONS.md`)**
- Columns: Software, Vendor, Renewal, Purchased, Assigned, Inactive (count + % of Assigned), Utilization, Inactive Cost, Unassigned Cost, Total Unused Cost, Total Spend. Sorted by Inactive Cost. Category hidden; perpetual titles left out.
- Renewal: countdown tag, full date on hover. Presented as what shipped.
- "Total Unused Cost" is the term on every screen; the old prototype keeps "Underutilized License Cost".
- Table Close-Up: headline + tooltip cards only (table frame hidden), cards in column order.
- To do: change the tooltip content to only reflect tooltips (user's note; scope to confirm).

**Still open from the first review** (not re-answered)
- Two Track Validation / cross-functional collaboration is hidden; only trace is one line in Blindspots.
- AI-assisted flow: already in Working Backwards + Data Limitations copy; proposed one Reflection card, nothing more mid-page (Parallel Prototyping stays out).
- Software Profile lacks the "system of record" intro idea; jump from All Software is abrupt.
- Design System Refinements hidden: no design-system/scale story.
- Final Experience needs one framing sentence.
- Unifying Systems' Financial "Descoped" card: keep as is, or point to the new beat?
- Compliance copy vs screen mismatch (see Notes the user flagged, above).
- Closing: proposed Impact (outcomes first) → Reflection → Next Steps; confirm whether a separate "repeat impact" recap is wanted. Existing versions are hidden behind `SHOW_CUT_SECTIONS`; the page currently ends on the Final Experience embed.
- Goal cards depend on hidden Insights & Goals / Defining Success: recommended rewriting Impact so it doesn't need them.
- User to supply: velocity, Broadcom number, the metric cut between Prototype 1 and 2, $45M sourcing (this file says Zylo $19.8M).

**Not checked:** rendered screens and text inside images (review covered live page copy and most tooltip/diagram text). Component registry, tokens and `section-builder` skill not read yet — read before building.

## Layer Inspect (hero embed mechanic, beat 1)

**Why this exists:** the case study's audience needs proof of systems thinking and technical building ability, not just product design — a mechanic that lets a visitor "peel back the layers" of a real screen doubles as that proof. Rather than building XOPS's two separate deferred ideas — a code-reveal toggle and a static "plugs into real systems" architecture diagram — as two disconnected features, both are absorbed into one unified interaction: **XOPS `PLAN.md` items #6 (code-reveal toggle) and #11a (config-as-YAML + plugs-into-real-systems visual) are superseded by this and no longer separately planned there.**

**Flow:**
1. The hero embed (`software-experience-embed`) loads on Overview and auto-navigates itself (scripted `ghost-cursor`) to Software Profile — **built this session (prior session)**, see progress.md.
2. Once there, the visitor is offered a choice: use the prototype normally, or enter Layer Inspect — **built this session**, reworked from the original "two-button choice UI" idea into a cursor-and-message-bubble reveal instead (see `software-experience-embed` in `built-components.md` for the full mechanism): cursor parks bottom-left and wiggles, embed dims, 5 message bubbles (exact Figma copy, node `2:2` "Portfolio Cleaning" file) mount progressively bottom-up, ending in a "See how it's built" button. Clicking anywhere on the embed = explore normally (real unlock); clicking the button = enter Layer Inspect (currently a console-log stub, step 3 below not built). Not yet visually confirmed end-to-end — several correction rounds happened but nothing's final.
3. Layer Inspect fades out everything except the selected screen and drops into a stacked-card view (hand-sketched reference: numbered cards fanned behind the front/rendered view) the visitor can step through: **Design System** (component + token boundaries) → **Data** (which source table/join computed this number — ties into `xops/PLAN.md` #11's source-tagged model) → **Systems** (which real-world upstream system this would come from in production — absorbs #11a) → **Code** (the literal source — absorbs #6).
4. **First-pass scope: Software Profile only.** The screen-selector step doesn't offer All Software yet — that's future work once the pattern is proven on one screen.

**Not yet built:** the stacked-layer view itself for any layer, and the All Software variant. The reveal sequence (step 2) and ghost-cursor auto-navigation (step 1) are both built, unverified in-browser.

## Visual storytelling (separate track, build priority order)

Not gating the copy/structure rewrite — tackle after content lands, or opportunistically per beat if cheap.

1. Real hero image/recording (beat 1)
2. Full-prototype capture (beat 21) — already an open Resume Context item
3. Data-uncertainty before/after or live toggle (beat 10)
4. Before/after slider on table redesign (beat 23)
5. Drag-and-drop motion clip (beat 25)
6. Annotated hotspot row anatomy (beat 24)
7. Framework-inheritance entrance animation (beat 8) — nice-to-have

## Deferred

- **Animations from `casestudiesv2`** — revisit after this rewrite's content/images are complete; not part of this plan.

## Resume Context

Active mid-build or about-to-build state. Remove once folded into `progress.md`.

### `SoftwareSystemMap` (beat 7a area) — 3D attempt tried and reverted this session, back to flat 2D
Tried reversing the 2D-only decision `progress.md`'s `CmdbSystemMap` entry documents (3D explicitly ruled out there since its own references had no real depth): rebuilt as a three.js/react-three-fiber scene, iterated through several structures (flat disk → globe of hubs with directional leaf-fans → "molecule" globe with each hub's leaves on their own local sphere), plus per-frame front/back hemisphere color tinting, flat unlit materials, disabled zoom, and a `next/dynamic({ssr:false})` load in `BuildingBlocksMap.tsx` to keep the three.js/fiber/drei bundle out of the main page JS.

**Reverted — back to the original flat 2D SVG circle-map**, at the user's direction (wanted full legibility for every node at all times; a rotating 3D layout with ~70 always-visible labels made that structurally impossible — front/back labels project onto the same screen space every rotation). `SoftwareSystemMap.tsx`/`.module.css` are back to their pre-3D content, `BuildingBlocksMap.tsx`'s import is back to static, and `three`/`@react-three/fiber`/`@react-three/drei`/`@types/three` have been uninstalled (nothing else in the codebase used them). The CmdbSystemMap 2D-only decision stands confirmed for both maps now — a 3D pass isn't ruled out forever, but this session's attempt didn't solve the legibility goal, so a future one would need a genuinely different approach (the "overview + detail on demand" idea discussed but not built) rather than another tuning pass on the same rotating-globe structure.


**Direction change — concept map + question layer (confirmed):** the map is a *mental map of the SAM space*, not data flow. Hub-to-hub connections will be redefined as plain "related to" lines (no labels, hubs connect to each other, Software Identification stays the center); the current data-flow `CONNECTIONS` (feeds/owns/etc.) are placeholders only. A second logical layer overlays the 4 fundamental questions (What do we own? / What does it cost? / How is it used? / Are we compliant?): a row at the top of the map section; hovering a question keeps its hubs, leaves and connectors white and dims the rest to `--color-grey-650` (#96A0B2); all white by default. Hub→question mapping (`QUESTIONS` in `SoftwareSystemMap.tsx`) is a SAM-expert proposal, not yet reviewed: Own = Identification/Record Integrity/Discovery; Cost = Financial/Utilization; Used = Utilization/Discovery; Compliant = Compliance/Record Integrity/Discovery; Governance + Trend apply to all four. User said the next session continues with "the next question categories" (scope not yet defined).
**Still open, not part of the 3D detour:** the `data-dictionary` changes flagged at this Resume Context entry's last hand-off remain the actual next task — see progress.md's Software Observability section.

### `section.data-dictionary` — full rebuild, built this session (blind pass, not yet visually confirmed)
Old `DataDictionaryScene.tsx` (the pinned scaffold-to-real-table build, phases 2-5 of the original combined scene) scrapped entirely — none of its 4 open items (dynamic row count, mask-fade cutoff, phase timing, touch support) carried forward. `DataDictionaryScene.tsx`/`.module.css` fully replaced: a static section (no GSAP/ScrollTrigger, confirmed scope). `LabelBlock` (label="Driving Alignment", body="The data dictionary.") + a sibling detail `Block` (the intent paragraph — not `LabelBlock`'s own `support` slot, matches `BuildingBlocksIntro`'s header pattern). Figma: node `1715:6961`, "Portfolio Cleaning" file — structure/tokens pulled via `get_metadata`/`get_design_context`/`get_variable_defs`, no screenshot.

**Table content — 10 rows, confirmed:** Total Purchased, Unassigned, Inactive, Auto-Renew Status, Renewal Date, Duplicate Assignment, Cost per License, Licensing Model, Total Annual Spend, Expired License — deliberately using `SoftwareSystemMap`'s own leaf names (not `DataGlossaryTable`'s differently-worded rows), picked for what a Fortune 500 SAM would consider load-bearing. Copy per row is a first-pass illustrative draft, not yet reviewed.

**Perspective technique:** static CSS 3D (`perspective` + `rotateX` on both the card and table, sharing one `perspective` parent) — confirmed as "tilting like a tabletop," not `rotateY`, replacing the flat `skew()` Figma's own mock uses. Three.js stays flagged as a future experiment only if the design later wants actual interactive depth. `.card`/`.table`/`.perspectiveWrap` each carry their own `translate()` for live repositioning (user tunes these directly in the CSS module — perspective distance, rotateX degree, transform-origin, and x/y position are all separately tunable, documented inline).

**Connector lines:** two real exported assets (`public/SVG/TableConnector.svg`, wraps from the section's top edge to the perspective wrapper; the user's own replacement `TableBranch.svg` was in turn superseded by the rake below) — raw paths inlined (not `<img>`) so stroke references `--color-grey-650` (no semantic token covers that color in the dark theme; flagged, not resolved). `TableConnector`'s own positioning (`left`/`top`/`width:50%`) is relative to `section.dataDictionary` itself, not the narrower 7-column `.scene` box — it's rendered as a sibling of `.scene`, not nested inside it, which required `position:relative` on the section (an abs-positioned grid child with no explicit `grid-column` uses the grid container's own padding box as its containing block, per spec).

**Rake (replaces the static TableBranch.svg) — real fan-out trapezoid, same shape vocabulary as `DataCertificationTriggers`' branch** (see `components/built-components.md`'s `process-connector` entry), rotated 90° since our targets stack vertically down the table instead of sharing one row. Built via the `process-diagram-builder` skill. Confirmed values: `LEG_ANGLE_DEG`=30°, `BRANCH_WIDTH`=32px (same as the reference, for consistency). Composed from shared `ProcessConnector` `"straight"` segments (`gap:0`, pre-computed insets) — last row excluded from the fan per the user's own ask.

**Load-bearing fix, don't revert:** the shoulder/stub points are NOT flat 2D math on top of the table's already-projected screen coordinates — each row gets a real, invisible `.shoulderMarker` child div (zero-size, positioned via an inline `translate(-BRANCH_WIDTH, verticalOffset)` in LOCAL/untransformed table space), so measuring that marker's `getBoundingClientRect()` gives the TRUE perspective-projected point, including the depth-dependent foreshortening a flat pixel offset can't reproduce (rows further down the tilted table sit deeper in Z, so the same local offset must project to fewer screen px — only the browser's own transform math gets this right). The lead-in to the shoulder attaches to whichever row sits nearest vertical center, via that row's own real marker — not an interpolated midpoint (interpolating two already-projected points isn't the same as projecting the true 3D midpoint).

**Explicitly deferred, not resolved:** header/body/card text sizes are a literal placeholder `11px` (no existing type-scale token matched Figma's scaled-down values cleanly) — confirmed by the user as a stand-in to tune later, not a final value. This whole section also has no responsive/mobile pass yet — every positioning value here is fixed px, first-pass desktop only (flagged directly to the user mid-session).

**Next session starts here:** blind pass, nothing visually confirmed yet — check the rake's trapezoid shape actually reads as perspective-correct now (the whole point of this session's last fix), the connector/branch assets align where intended, the card/table tilt and position, and the 11px placeholder text before deciding on a real token. Scale/responsive pass for smaller screens is the explicitly agreed next step after this.

### Beat 8 (observability-first)
Framework-adaptation trimmed/de-hedged; observability-first is the `ObservabilityEyes` collage. Sections stay separate, joined by the `FrameworkFunnelSpine` funnel/spine transition motif (built, blind pass — full mechanism + verify checklist in `progress.md` Resume Context).

---

## Home / Nav / Footer / About

_Merged in from the former standalone `portfolio-shell` doc set._

**Scope:**
- Home page — hero section, work-list/case-study-cards section
- Nav / menu
- Footer
- About page (folded in from the former standalone `about` project — see `progress.md`)

**Approach:** Home is being rebuilt from scratch. Old `HeroWithCanvas`/`HeroSection`/`BounceCanvas` are left in the codebase, unused, as reference rather than deleted. New `Hero.tsx` built from Figma (node 214:7415, "Portfolio Cleaning" file).

**Work section — one entry-point row per case study.** `WorkCaseStudyRow` (originally built SW-Obs-only, Figma node 641:7270 for layout only) is now content-driven — takes a `CaseStudyIntro` object plus a `visual` render prop, so every case study reuses the same row rather than a bespoke build per entry. Order on Home: Software Observability, Data Health Monitor, Session Replay, Path Analysis (Request Stepper / GitGraph optional, not started). Each row's visual is either a real live embed (SW Obs, DHM) or a real recorded video (Session Replay, Path Analysis) — no static screenshots. See `progress.md`'s Home Resume Context for the current build state and what's still unverified.

**Shared design-system work done in service of this rebuild** (not shell-specific, but triggered by it): the global `Button` component was fully rebuilt to mirror XOPS's token/variant structure (see `components/built-components.md`'s `button` entry for current state) — this affects every portfolio page that uses `Button`, not just the shell.

---

## Data Health Monitor (case study)

**Route:** `app/work/data-health-monitor/page.tsx` — scaffolded, 8 sections in so far (see `progress.md`'s Resume Context for current build state). The final-design prototype embedded/linked from here lives separately at `app/work/data-health-monitor/prototype/`, tracked in its own doc set (`.claude/projects/data-health-monitor/`) since it's the XOPS design-system build, not narrative content.

**Source doc:** `ReviewDoc/Rewritten/data-health-monitor-web.md` — spec for copy/structure per beat, 23 sections below. **Superseded in practice**: the user gave copy/structure directly in conversation instead, so the actual built page's section names and order no longer match this table 1:1 — treat this table as historical intent, not a build checklist; see `progress.md` for what's actually built.

**Status legend:** ⬜ not started · 🔶 in progress · ✅ done

| # | Beat | 🔍 Needs you | Status |
|---|------|---------------|--------|
| 1 | Intro | Team, Year (`introContent.ts` has Company/Role/Timeline filled; Team blank) · verify impact-stat attribution (2 of 3 impact blocks' sourcing needs confirming per the rewrite doc) | ⬜ |
| 2 | The Brief | — | ⬜ |
| 3 | Translating the CMDB Framework | — | ⬜ |
| 4 | The Problem | — | ⬜ |
| 5 | Research → Goals | who first drew the three-way pillar split | ⬜ |
| 6 | A Layered Approach | — | ⬜ |
| 7 | Kicking Off Design | — | ⬜ |
| 8 | The 3 Pillars of Data Health | — | ⬜ |
| 9 | Secondary Optimization Targets | — | ⬜ |
| 10 | Whose Standard Counts? | — | ⬜ |
| 11 | Designing for Density & Scale | — | ⬜ |
| 12 | Health by Domain — Final | — | ⬜ |
| 13 | Health Status Logic | — | ⬜ |
| 14 | Defining a Failure Analysis Model | — | ⬜ |
| 15 | The Fundamental Logic Flaw (centerpiece) | which schema fact broke the models, in the engineering conversation | ⬜ |
| 16 | Validation Failures by Category | — | ⬜ |
| 17 | Certification, Unified | — | ⬜ |
| 18 | Domain-Focused Views | — | ⬜ |
| 19 | From Analysis to Action | — | ⬜ |
| 20 | The Workspace Decisions | real example of the Projected Healthy Records forecast influencing a call | ⬜ |
| 21 | Progress Tracking + Implementation Realities | did user define the Batch ID concept, or engineering | ⬜ |
| 22 | Product & Business Impact | 17-sources mechanism, ServiceNow integration fate, post-pivot afterlife of Layers 2–3 | ⬜ |
| 23 | Reflection (new — study has none) | — | ⬜ |

**Visual storytelling (build priority order, per rewrite doc):** logic-flaw model diagram (beat 15) → CMDB→XOPS mapping diagram (beat 3) → three-layer architecture w/ "shipped" badge (beat 6) → threshold-band diagram (beat 10) → tiles-vs-rows before/after (beat 11) → layout decision tree (beat 20) → pillars triptych with real formulas (beat 8).

---

## Process Diagram / Connector System (cross-cutting, reused across case studies)

**Scope — explicitly excludes system maps.** `CmdbSystemMap`/`SoftwareSystemMap` are a different category — organic, hub-and-spoke "mental maps" (knowledge-graph style, not process-ordered) — and are **not** touched, refactored, or built from by this system. This system is for diagrams showing a **process or framework** specifically (ordered steps, branches, dependencies) — the Data Certification pain-point diagram is the first case.

**Why:** `StakeholdersCards`' `Branch Top`/`Branch Bottom` SVG assets hand-solved this once, for one diagram, as a static fixed-shape asset. Goal: a shared, rule-driven (not asset-based) connector system so future rough Figma process/framework sketches build consistently without re-deciding geometry each time.

**Approach:** `StakeholdersCards`' branch shapes are reference only — approximate context for what a branch connector roughly looks like, not something this system builds from or reuses as an asset. `DataCertificationTriggers.tsx` is the proven first diagram (trapezoid fan-out + single-branch pain-point connectors, both composed from `ProcessConnector`'s `"straight"` segments with manually derived geometry).

**The full ruleset (angle, gap model, anchor rules, shape vocabulary, never-do-this list) now lives in the `process-diagram-builder` skill** (`.claude/skills/process-diagram-builder/SKILL.md`), not here — PLAN.md tracks rationale/decisions, not a technical spec. Use that skill for any future process/framework diagram; update it (not this file) when a new rule gets confirmed.

**Confirmed next-phase decision (not started):** `DataCertificationTriggers.tsx` is still one bespoke component per diagram — every ref/anchor/effect hand-written. The actual goal of this system is a reusable personal tool: describe a diagram as data (steps, forks, merges, pain branches, directions, colors) and a shared generic renderer computes the geometry, instead of hand-wiring new refs/effects per diagram. Scope this properly (data shape for nodes/edges, how per-value confirmation with the user still works once structure is declarative, what stays manual vs. generated) once the current Data Certification diagram is finished — not folded into finishing it.
