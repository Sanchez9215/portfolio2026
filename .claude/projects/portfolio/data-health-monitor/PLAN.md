# Data Health case study — plan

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

## Process Diagram / Connector System (cross-cutting, reused across case studies)

**Scope — explicitly excludes system maps.** `CmdbSystemMap`/`SoftwareSystemMap` are a different category — organic, hub-and-spoke "mental maps" (knowledge-graph style, not process-ordered) — and are **not** touched, refactored, or built from by this system. This system is for diagrams showing a **process or framework** specifically (ordered steps, branches, dependencies) — the Data Certification pain-point diagram is the first case.

**Why:** `StakeholdersCards`' `Branch Top`/`Branch Bottom` SVG assets hand-solved this once, for one diagram, as a static fixed-shape asset. Goal: a shared, rule-driven (not asset-based) connector system so future rough Figma process/framework sketches build consistently without re-deciding geometry each time.

**Approach:** `StakeholdersCards`' branch shapes are reference only — approximate context for what a branch connector roughly looks like, not something this system builds from or reuses as an asset. `DataCertificationTriggers.tsx` is the proven first diagram (trapezoid fan-out + single-branch pain-point connectors, both composed from `ProcessConnector`'s `"straight"` segments with manually derived geometry).

**The full ruleset (angle, gap model, anchor rules, shape vocabulary, never-do-this list) now lives in the `process-diagram-builder` skill** (`.claude/skills/process-diagram-builder/SKILL.md`), not here — PLAN.md tracks rationale/decisions, not a technical spec. Use that skill for any future process/framework diagram; update it (not this file) when a new rule gets confirmed.

**Confirmed next-phase decision (not started):** `DataCertificationTriggers.tsx` is still one bespoke component per diagram — every ref/anchor/effect hand-written. The actual goal of this system is a reusable personal tool: describe a diagram as data (steps, forks, merges, pain branches, directions, colors) and a shared generic renderer computes the geometry, instead of hand-wiring new refs/effects per diagram. Scope this properly (data shape for nodes/edges, how per-value confirmation with the user still works once structure is declarative, what stays manual vs. generated) once the current Data Certification diagram is finished — not folded into finishing it.
