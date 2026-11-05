---
name: ds-docs-research
description: Phase 1 of the design-system documentation workflow. Studies how leading design-system documentation sites are built — page taxonomy, what each page type contains, how they teach (usage, anatomy, do/don't, live examples), level of detail, interaction, status/maturity signals, and foundations like motion, interaction and illustration — and distills convergent best-practice patterns into ds-docs-shared/. Needs only each site's root URL; discovers and samples pages itself. Output is patterns about the documentation experience, not component decisions or token values. Triggers on explicit /ds-docs-research invocation or when the user shares design-system docs site URLs asking how they document things.
---

# DS Docs Research (Phase 1 of 4)

Part of the `ds-docs-*` set: **research** → audit → fix → fill. This phase answers one question: *what do the best design-system documentation experiences contain, and how do they teach?* Later phases read what this one writes to `.claude/skills/ds-docs-shared/`.

This is **not** `design-system-analysis` (which decides one component's anatomy for a build). Here the subject is the documentation itself.

---

## Never do this

- **Never copy a reference's wording, token names, hex/px values, or font names.** Record structure and technique ("usage page opens with a one-line definition, then a do/don't pair grid"), never their literal copy or values.
- **Never ask the user for page-by-page URLs.** One root URL per system is enough; discover the rest.
- **Never present a single-system finding as a convention.** State convergence ("5 of 6 systems") on every pattern.
- **Never write into the portfolio's `tokens.json`, components, or XOPS docs.** This phase writes only to `ds-docs-shared/`.
- **Never decide for the user.** Patterns are recommendations; the user marks which to adopt (Adopt / Adapt / Skip / Revisit).

---

## Step 1 — Confirm scope (brief)

Ask only what's missing:
1. Which systems? If none given, propose 5–6 spanning different philosophies (e.g. enterprise-heavy, product-led/minimal, open-source component-first, content-design-led) and let the user edit. Documentation breadth benefits from more systems than component analysis; returns diminish past ~6.
2. Any dimension to weight (e.g. data-viz documentation, motion, AI/agent usage)?

**Two research lenses — tag every system with one:**
- **Lens A — B2B data & analysis:** drill-downs (summary → detail), filtering, cross-filtering, dense tables/grids, charts, dashboards, status/severity, bulk actions, empty/loading/error states at scale. Capture both the components and how the docs teach the *interaction*.
- **Lens B — style & user experience:** motion, interaction feel, illustration, content voice, and how expressive the documentation itself is. Capture motion/interaction/illustration documentation in extra detail — the owner will later show their own style there.

Note where a system's guidance doesn't transfer to B2B data-heavy products.

**Capture if you encounter:** anything notable met along the way that isn't in the template (a distinctive pattern, tooling, an AI/agent feature, a docs-site trick) goes in the capture's "Also encountered" section — don't discard it for being off-script.

Read `ds-docs-shared/README.md` first to see what already exists; skip systems already captured unless asked to refresh.

## Step 2 — Discover (per system, root URL only)

1. Try `sitemap.xml`, `llms.txt`, then the nav on the home/docs page. WebFetch handles static sites.
2. If `llms.txt` lists per-page markdown twins (e.g. `<page>/index.html.md`), read those with `curl` — full bodies, no JS needed (this worked for Cloudscape). Otherwise, if the site is JS-rendered and WebFetch returns an empty shell or 404s on a sidebar-listed page, **switch to the browser pane** (see the `anthropic-skills:built-in-browser` skill; load its tools via ToolSearch) to read the nav and pages as text. Don't settle for gaps — list any page still unreachable.
3. Classify every discovered page into a type: Getting started · Foundations (color, type, spacing, layout, motion, iconography, illustration, content/voice) · Components · Patterns/templates · Guidelines (a11y, content, contribution) · Data viz · Resources/tooling (Figma kits, code, AI/MCP) · Governance/changelog.
4. Record the taxonomy (names of categories and how they nest) before sampling.

## Step 3 — Sample

Per system, deep-read 8–12 pages chosen by *structural variety*, not popularity:
- one simple component and one complex/composite component
- one foundation page for each of: color or type, **motion**, **illustration/iconography**, content/voice (where present)
- one pattern/template page, one data-viz page, one getting-started page
- the status/changelog/contribution page if present

## Step 4 — Capture, per system, in parallel

Dispatch **one background agent per system** (Agent tool, so raw pages stay out of the main thread). Give each agent: the root URL, this skill's Never-do list verbatim, and `references/capture-template.md` as the exact return shape. Agents return structured findings only — no prose summaries, no quoted copy beyond a 5-word label.

Save each result as `ds-docs-shared/systems/<name>.md`.

## Step 5 — Synthesize patterns

Read all system captures and write/update files in `ds-docs-shared/patterns/`:

| File | Contents |
|---|---|
| `taxonomy.md` | Common top-level IA and nesting; which categories are universal vs rare |
| `page-templates.md` | Per page type: ordered sections, what each holds, convergence count |
| `teaching-techniques.md` | How systems educate: usage framing, do/don't, anatomy, live demos, code, accessibility notes, edge cases |
| `detail-depth.md` | How much detail per page type; what's always present vs optional |
| `interaction-and-playgrounds.md` | Live examples, controls, theming toggles, copy-code, state demos |
| `status-and-governance.md` | Maturity/status badges, versioning, changelogs, contribution models |
| `foundations-motion-interaction-illustration.md` | How motion, interaction, illustration are documented (sparse is expected — record absence too) |
| `ai-and-agent-surface.md` | llms.txt, MCP, token/JSON exports, Figma-to-code mapping, anything serving AI workflows |

Each pattern line: **pattern** · **systems that do it (n of N)** · **why it helps the reader** · **when it would be overkill**. Mark single-system ideas as "outlier — worth brainstorming" rather than patterns.

## Step 6 — Review with the user

Present a short scannable summary (not the files): top convergent patterns, notable outliers, gaps where no system does something well (opportunities for this portfolio to stand out). Ask which patterns to Adopt / Adapt / Skip / Revisit, record that in `patterns/decisions-so-far.md`, and flag anything strategic as DECISIONS.md-worthy for the user to decide.

Expect adjustments: after the first run, the user may change systems, dimensions or the capture template. Update this skill's references rather than working around them.

## Handoff

Phase 2 (`ds-docs-audit`) reads `patterns/` to audit XOPS. Keep file formats stable and update `ds-docs-shared/README.md` (index of what exists, last updated, which phase reads/writes it).
