# ds-docs-shared

Shared data for the `ds-docs-*` skills. Not a skill (no SKILL.md) — read and written by the phases below.

Workflow: **research → audit → fix → fill** (audit the whole system first, then fix in one pass).

Scope (current): foundations/primitives and intros first; then primitive layout components; patterns last. Other pattern files are deferred.

| Path | Written by | Read by | Status |
|---|---|---|---|
| `systems/carbon.md`, `cloudscape.md`, `patternfly.md` | ds-docs-research | research (synthesis) | done (Lens A) |
| `systems/atlassian.md`, `fluent-2.md` | ds-docs-research | research (synthesis) | done (Lens B); Material 3, Apple HIG not run |
| `patterns/foundations-primitives.md` | ds-docs-research | audit, fill | draft, awaiting user review |
| `patterns/intros.md` | ds-docs-research | audit, fill | draft, awaiting user review |
| `patterns/decisions-so-far.md` | ds-docs-research | audit, fix, fill | created; ≥4/5 patterns adopted, rest open |
| `audit/` (gap list, per-component status) | ds-docs-audit | fix, fill | not yet created |

Captures are from WebFetch summaries (browser tools were not available to background agents). Treat section orders as approximate.

Skills `ds-docs-audit`, `ds-docs-fix`, `ds-docs-fill` are not written yet.

## Resume Context

**Initiative:** documentation pages for the XOPS design system on the portfolio site, built through the `ds-docs-*` skills (research → audit → fix → fill). The skill `ds-docs-research` (`../ds-docs-research/SKILL.md`) is written; the other three are not.

**Where it stands (2026-10-29):** five systems captured (Carbon, Cloudscape, PatternFly = Lens A, B2B data; Atlassian, Fluent 2 = Lens B, style/UX). Two pattern drafts written. User adopted every pattern seen in 4 of 5 systems or more (see `patterns/decisions-so-far.md`). No project doc set (`.claude/projects/<name>/`) exists yet for this initiative — decide whether it needs one.

**Superseded 2026-11-05: Nexus is now its own copy of XOPS (no xops names); docs are a standalone app `nexus-docs/` at nexus.edgarsanchez.design; progress in `.claude/projects/nexus/progress.md`.**

**Naming and home (confirmed 2026-10-30, outdated):** the initiative is called **Nexus**. The XOPS design system will eventually be renamed Nexus Design System (not yet; code and tokens stay `xops` until then). The docs will live at `edgarsanchez.design/nexus`.

**Scope for now (confirmed 2026-10-30):** core only. Lay the primitives and foundations out as pages the way best practice recommends. Motion, interaction, animation and illustration are parked until the very end, then get their own research-and-decide cycle. The Nexus doc set lives in the portfolio doc set (`.claude/projects/portfolio/`); the `/nexus` route is built last.

**Next, in order:**
1. Decide the open sub-4/5 patterns (Adapt / Skip / Revisit), starting with the gaps list in `patterns/foundations-primitives.md` section E (interaction, illustration, density, reduced-motion demo).
2. Targeted read of 4–5 home/about pages to capture system-level intros (currently under-sampled).
3. Optionally re-run Material 3 and Apple HIG for Lens B.
4. Research primitive layout components, then patterns.
5. Write `ds-docs-audit`, `ds-docs-fix`, `ds-docs-fill` once research settles.

**Limits to remember:** captures are WebFetch summaries (background agents had no browser tools); section orders are approximate. Cloudscape serves per-page markdown twins via llms.txt (`<page>/index.html.md`).
