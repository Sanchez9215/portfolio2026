# Red Hat PatternFly — https://www.patternfly.org — lens: A (B2B data) — captured 2026-10-29

Method: sitemap.xml via WebFetch (llms.txt is 404). Browser pane NOT used; WebFetch returns summarized page text, so page-level detail comes from a summarizing model, not raw reading.

## Unreachable pages
- /extensions/component-groups/error-state — body empty via WebFetch (JS-rendered); not retried in browser
- /extensions/data-view/overview — body empty via WebFetch; not retried in browser
- /components/charts/design-guidelines — 404 (guidelines live at /components/charts/overview/design-guidelines)
- Not read at all: toolbar, pagination, data-list, tree-view, topology, notification-drawer, colors-for-charts, skeleton a11y page, dark-theme handbook, motion demo/dev guide, AI guideline pages, release notes beyond first 100k chars

## Taxonomy
- Site chrome groups: Learn (get started, training), Design and develop, Connect (help, community, contribute)
- Top-level paths (sitemap order): extensions, get-started, developer-guides, accessibility, components, content-design, foundations-and-styles, patterns, releases, ai, get-help, get-involved, about-us
- Components: flat A-Z list of ~70, plus 4 subgroups (forms, menus, date-and-time, file-upload) and a charts subgroup (~20 pages: one per chart type plus colors, patterns, legends, tooltips, skeletons, resize observer)
- Every component/pattern/layout page has a tab-like set of sub-pages: Overview (React) · React demos · HTML · HTML demos · CSS variables · Design guidelines. Design guidance is split from implementation by sub-page, not by section
- Foundations: overview, typography, spacers, iconography, colors, utility classes, theming (dark / glass / high-contrast handbooks), motion (about / demo / dev guide), layouts (stack, split, level, grid, flex, gallery, bullseye), design tokens (overview / develop / design / all tokens)
- Patterns (13): primary-detail, filters, dashboard, card view, bulk selection, actions, status and severity, component usage and behavior, canvas, password strength/generator, right-to-left
- Extensions: separate tier for higher-level/optional packages (log viewer, topology, catalog view, data view, quick starts, chatbot, "component groups" of ~28 composed recipes such as error state, severity, status, bulk select, skeleton table, stale data warning, column management modal, responsive actions)
- Content design is its own top-level section (voice, grammar, writing guides incl. error messages, tooltips, truncation, numerics)
- Accessibility is its own top-level section (overview, design, develop, test, product scorecard)
- AI is its own top-level section (dev tooling and AI-UI guidelines)
- Nesting depth: 3-4 (section / group / page / sub-page)

## Pages sampled
- Component (complex): Table design guidelines — /components/table/design-guidelines
- Component (simple-ish): Empty state design guidelines — /components/empty-state/design-guidelines
- Component (loading): Skeleton design guidelines — /components/skeleton/design-guidelines
- Pattern: Filters (demo page + design guidelines) — /patterns/filters, /patterns/filters/design-guidelines
- Pattern: Primary-detail design guidelines — /patterns/primary-detail/design-guidelines
- Pattern: Dashboard design guidelines — /patterns/dashboard/design-guidelines
- Pattern: Status and severity — /patterns/status-and-severity
- Pattern: Bulk selection — /patterns/bulk-selection
- Data viz: Charts overview + overview design guidelines — /components/charts/overview, /components/charts/overview/design-guidelines
- Foundation (motion): /foundations-and-styles/motion
- Foundation (iconography): /foundations-and-styles/iconography
- Getting started: Design — /get-started/design
- Guideline (a11y): Accessibility overview — /accessibility/overview
- Resources/AI: PatternFly MCP — /ai/ai-assisted-development/patternfly-mcp
- Governance: Release highlights — /releases/release-highlights

## Page templates (per sampled type)
- Component design-guidelines sub-page: title + one-line definition + links to other sub-pages → in-page contents list → Elements (numbered annotated anatomy diagram) → Usage (general rules, "X vs Y" comparisons with sibling components, overflow handling) → Variations (each with a short when-to-use) → Spacing (density options, mobile reflow) → Placement. Always present: Elements, Usage, Variations
- Empty state guidelines: definition → anatomy (5 numbered parts) → variants table (variant, relative size, icon, guidance; ~8 rows) → do/don't copy pairs → content rules (capitalization, punctuation, tone) → call-to-action rules → alignment/spacing
- Pattern design-guidelines: opening definition of the pattern → structural anatomy → "when to use" → behavior (desktop vs mobile) → variations → do/don't lists. Filters page: types → features matrix → per-type when-to-use → validation → layout/mobile → example copy
- Pattern "demo" page (e.g. Filters): heading + toolbar of live variants over one shared sample dataset, each linking to a React demo; no prose. Rules live on the separate guidelines sub-page
- Dashboard pattern: elements → standard card types (5) → dashbar → six-step design process → layout rules → customization → do/don't
- Status/severity: intro defining the two concepts → content considerations → icon set tables (name, color role, usage) → single vs aggregated display rules → do/don't
- Foundation (motion): principles (4) → anatomy of an animation (trigger, duration, easing, properties) → types of animation → named reusable patterns (3) → per-component examples; split into About / Demo / Development guide
- Iconography: migration note → inline vs standalone → colors → dev imports → full gallery table (icon, name, React name, usage note)
- Getting started (design): kit install → what's in it → where to start → stay current → FAQ; branches by audience (employee vs community vs old-version teams)
- Release highlights: per-release block: contents → promoted package versions → themed sections → optional "what's next"

## Teaching techniques
- Anatomy via a numbered, annotated diagram near the top of component pages (9 parts on table)
- Sibling disambiguation: "X vs Y vs Z" decisions written into the component page (table vs data list; accordion vs tree table vs tree view)
- Quantitative thresholds as rules (e.g. popover for few overflow items, searchable modal for many; typeahead when list is long; 3-6 icons for aggregated severity; 2-5 donut categories) — convergent-looking but only one system observed
- Variants tables map situation → size → icon → message intent (empty states); content rules per variant (copy do/don't pairs, tone, no blame)
- Drill-down taught as "primary-detail": list stays visible, detail opens in a drawer; explicit desktop vs mobile behavior (one pane at a time, back path); explicit conflicts (don't show one item's details while several are bulk-selected; show a guidance empty state in the detail pane when nothing selected)
- Filtering taught as a decision guide: single-attribute vs multi-attribute types, feature support matrix, logic stated explicitly (AND across categories, OR within), chips/labels rules, clear-all placement, placeholder phrasing, validation tooltip
- Bulk selection taught as semantics: select none / page / all, partial-state checkbox, count across pages, selection persists after global action, toolbar control preferred over header checkbox when a toolbar exists
- Dashboard taught as a process: list cards → classify into standard card types → size by surface area → prioritize by use-case coverage → iterate; plus failure mode warnings (growing card pushes neighbor; zero-value exceptions)
- Loading taught as a decision between skeleton and spinner: skeleton only when final structure is predictable; spinner when structure unknown or action may fail/empty; progressive load (static text first)
- Status vs severity kept as two separate vocabularies, with a rule against swapping; icons always paired with text or tooltip; aggregate displays carry counts, optionally linked to act
- Do/don't is inline prose lists and copy pairs, not always paired images; several pages have none and imply rules
- A11y: mostly absent from individual pattern pages (they defer to the separate accessibility section or per-component a11y sub-pages); the overview page lists standards with how each is tested (automated vs manual) and screen readers used
- Code: implementation split into separate sub-pages; design pages show images, not code

## Detail depth
- Components: exhaustive on structure/variants (table), medium on others
- Patterns: medium to exhaustive; filters and primary-detail are rule-dense, bulk selection and charts overview are thin
- Foundations: motion conceptual (qualitative, numbers deferred to dev guide); iconography exhaustive gallery
- Depth driven by the number of variants and by whether a behavior has cross-component implications

## Interaction & playgrounds
- Live demos live on separate "React demos" / "HTML demos" sub-pages; pattern "Demo" pages are toolbars over a shared sample dataset (seven filter variants side by side)
- Dark theme documented via handbooks; chart docs state dark theme needs an extra stylesheet import
- Iconography gallery: click an icon to download SVG, click React name to copy
- Not confirmed: theme toggle on the docs site itself, per-example copy-code, state demos

## Status & governance
- Labels used: Beta, Deprecated, Demo, Requires opt-in (seen in release highlights and page headers)
- Semantic-ish minor versions (6.x) with dated release highlights; core packages share the version, extensions version independently
- Upgrade guide, release notes, codemods (opt-in animation codemod), CLI for scaffolding/upgrade
- Contribution split into docs / designs / code; "edit on GitHub" and feedback links on every page footer; community: Slack, mailing list, Discussions
- Accessibility "product scorecard" section exists (not read)
- Design kit updates delivered every other week to community, automatic to internal staff

## Motion / interaction / illustration foundations
- Motion: present and substantial. Principles (intentional, consistent, engaging, inclusive); anatomy (trigger, duration, easing, properties); user- vs system-initiated triggers; duration framed qualitatively (short for subtle, long for large-scale); easing framed as quick-start/slow-finish; types (container placement, expansion, feedback, progression); three named reusable patterns (button ripple, error jiggle, expansion fade-slide); reduced-motion fallback stated per pattern (fade replaces jiggle/slide); some animations opt-in; separate Demo and Development guide sub-pages
- Interaction: no dedicated foundation; interaction guidance lives in patterns/components (above). Utility classes and layouts exist as foundations
- Illustration: ABSENT as a foundation (iconography page explicitly has none). AI section has chatbot avatars and AI iconography/color/animation guidelines (not read) — closest to expressive style docs
- Iconography: inline vs standalone usage, semantic color roles, gallery table with usage notes

## Data viz documentation
- Present: ~20 chart pages under components/charts; overview with Overview + Design guidelines tabs
- Guidelines structure: elements (title, axes, legends, tooltips) → chart-type selection (one line per type: area, bar, stacked bar, bullet, donut, donut utilization, line, pie, sparkline) → charts in cards (title moves to card header) → brush/zoom → interactive legends (hover isolates, click toggles)
- Separate pages for colors, patterns (stripes/lines for non-color distinction), legends, tooltips, skeletons for charts, resize observer
- Depth: type-selection medium; no a11y or do/don't on the overview; palette rules deferred to colors page (not read). React-only charts; library detail exposed
- Related: sparkline/trend/utilization appear as dashboard card types; toggle-group filter used to show/hide chart data points

## AI / agent surface
- No llms.txt (404)
- Official MCP server: search-docs tool plus fetch-docs tool that attaches prop schemas; resources via a custom URI scheme (context, schemas, docs index); setup instructions for Cursor and Claude Code; example prompts include design-guidance questions
- AI section: AI-assisted dev (MCP, CLI, code-migration, marketplace, rapid prototyping) and AI-UI guidelines (conversation design, transparency notices, legal, avatars, animation, design principles)
- Chatbot extension with its own design-guidelines pages
- Design tokens: overview plus a full "all tokens" table page; Figma kit for design

## Standout ideas (outliers)
- Pattern pages split into "Demo" (variants over one shared dataset) vs "Design guidelines" (rules) — outlier worth brainstorming
- Empty-state variants table keyed by situation with relative size and icon role — outlier
- Dashboard "six-step design process" plus named standard card types — outlier (process-as-doc)
- Explicit decision-guide for skeleton vs spinner vs empty state — outlier
- Explicit conflict rules between interactions (row-select vs bulk-select in primary-detail) — outlier
- Extensions tier: "component groups" are composed recipes (error state, stale data warning, bulk select, skeleton table) — outlier
- Per-pattern named motion patterns with a reduced-motion fallback described alongside
- Audience-branching getting-started page (internal vs community vs legacy-version teams)

## Also encountered
- Glass-mode and high-contrast theming handbooks (beyond light/dark)
- Right-to-left handbook as a developer guide
- Open UI automation guide, product scorecard for accessibility adoption
- Training courses (React, HTML, CSS variables) inside the docs site
- Quick-starts / in-app documentation extension (product tours, writing guides for them)
- Content design includes a grammar section (units, numerics, truncation, terminology)
- Docs pages carry release version label in header

## Weaknesses
- Inconsistent depth: bulk selection, charts overview thin; many pattern pages lack do/don't and a11y
- Empty/loading/error not unified: empty state page has no loading; skeleton page defers a11y; error state sits in extensions (unread)
- Filter empty-results guidance absent; filtering on table page only a toolbar mention
- Drill-down guidance limited to side-drawer pattern; no guidance on full-page drill, breadcrumbs depth, or summary-to-detail across chart elements (not observed)
- Chart guidance does not cover accessibility, cross-filtering, or dashboard-level interaction
- Guidance that transfers poorly to dense B2B ops products: mobile reflow rules, small-count thresholds (donut, aggregated icons) for dashboards with many series, card-grid dashboards assuming equal-column layout rather than analytic canvases
- Findings come from summarised fetches; wording of numbers and nuances unverified against raw pages
