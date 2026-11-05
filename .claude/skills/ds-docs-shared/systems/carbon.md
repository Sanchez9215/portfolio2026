# IBM Carbon — https://carbondesignsystem.com — lens: A (B2B data) — captured 2026-10-29

Method: WebFetch only (sitemap index, llms.txt, nav, 17 pages). Pages are static-friendly; browser fallback not needed. Fetch output is model-summarized, so section orders below are approximate.

## Unreachable pages
- None failed. Not read: the child sitemaps (index only), spatial and Gantt chart pages, Specifications tab, Choreography tab of motion, Forms/Notifications/Dialogs patterns, Building experiences stages, Carbon for AI foundation.

## Taxonomy
- Header: external IBM sibling sites (brand, language, implementation variants, practices, community).
- Left nav: Getting started (about; designing; developing; MCP; contributing; migrating) · Building blocks · Building experiences · Support.
- Building blocks nests: Foundations (grid, a11y, AI, color, content, icons, pictograms, motion, spacing, themes, type) · Components (~40, flat) · Patterns (18, flat, task-named) · Data visualization (Chart types: simple, flow, spatial, Gantt; Chart design: anatomy, axes/labels, color palettes, legends, dashboards).
- Building experiences: user-journey stages (discover through end use) — journey-based IA, unusual.
- Depth: two to three levels. Data viz is its own top-level peer to components, not nested under them.
- Sitemap is split into seven child sitemaps by section; llms.txt exists.

## Pages sampled
- Complex component: Data table — /components/data-table/usage/ (plus accessibility and code tabs)
- Pattern: Filtering — /patterns/filtering/
- Pattern: Status indicators — /patterns/status-indicator-pattern/
- Pattern: Empty states — /patterns/empty-states-pattern/
- Pattern: Loading — /patterns/loading-pattern/
- Pattern: Common actions — /patterns/common-actions/
- Pattern: Overflow content — /patterns/overflow-content/
- Data viz: Dashboards — /data-visualization/dashboards/
- Data viz: Chart anatomy — /data-visualization/chart-anatomy/
- Data viz: Simple charts — /data-visualization/simple-charts/
- Data viz: Flow charts — /data-visualization/flow-charts/
- Data viz: Color palettes — /data-visualization/color-palettes/
- Foundation: Motion — /elements/motion/overview/
- Foundation: Pictograms — /elements/pictograms/usage/
- Getting started: Carbon MCP overview — /getting-started/carbon-mcp/overview/
- Governance: Product development lifecycle — /getting-started/contributing/product-development-lifecycle/

## Page templates (per sampled type)
- Complex component: tabbed (Guidelines · Specifications · Code · Accessibility). Guidelines order: header with status badge and last-updated date, live demo with theme and variant selectors, overview (when/when not, variants), formatting (anatomy, sizing), content, variants, universal behaviors (one subsection per behavior), modifiers, AI presence, related, feedback.
- Pattern: overview, then one section per decision (e.g. selection method, states, reset), related components and patterns, references, feedback. Some add a considerations checklist.
- Status pattern: overview table of variants, choosing by context, severity tiers, building blocks, one section per variant, accessibility last.
- Empty-state pattern: overview, anatomy, design guidance, types (basic vs in-depth), accessibility, related.
- Data viz chart-type pages: intro, on-page index, then one repeated block per chart (heading, optional description, framework code tabs, link out to demo site with variant count).
- Data viz chart-design pages: intro, anatomy or taxonomy of the topic, annotated example, notes that guidance is in progress.
- Foundation (motion): tabbed (Overview · Choreography · Code); overview covers principles, two styles, easing, duration, implementation checklist, resources.
- Foundation (pictograms): resources, productive vs expressive, sizing, alignment, containers, clearance, color, in-context gallery.
- Always present across types: left nav, on-this-page index, related, references, feedback link to GitHub.

## Teaching techniques
- Interaction taught per behavior, not per component: data table has a subsection each for sorting, selection, batch, expansion, toolbar, pagination, loading. Each states the states the control moves through and what to disable while it is active (row actions off during batch mode).
- Selection methods are taught as a decision between batch-apply and instant-apply, keyed to data-load speed and number of categories. Applied-filter count on collapsed controls; per-category and global reset.
- Severity taught as three attention tiers rather than named levels; teams define their own. Grouped statuses inherit the highest tier. Guidance to prefer plain text when no action is needed (restraint rule).
- Status a11y rule: combine at least two cues (color, shape, symbol) plus text; check grayscale distinguishability.
- Destructive actions taught as impact tiers (immediate, confirm, typed-name confirm), with after-states (animated removal, success notice, failure recovery). Considerations framed as questions teams ask themselves.
- Empty states: typology (no data, after user action, error) plus a content recipe (title, body, primary action, optional secondary doc link) and illustration rules; instruction to replace the table with the empty state so assistive tech doesn't meet an empty structure.
- Loading: decision ladder skeleton to spinner to progress, with explicit exclusions (no skeletons on action components); progressive loading suggested for slow dashboards and post-filter table refresh.
- Dashboards split into two archetypes: presentation (hierarchy, few metrics, consistent color, whitespace) and exploration (search, sort, filter, roll-up, drill-down, linked charts, annotations). Each ends with best practices.
- Chart anatomy via numbered diagram; separate treatment of rectangular vs circular charts, with edge-case rules for tiny slices.
- Do/don't pairs and in-context photos used in pictograms; text-and-screenshot pairs in common actions.
- Pages candidly flag in-progress guidance and point to the repo roadmap.

## Detail depth
- Data table: exhaustive (4 tabs, behavior-by-behavior). Patterns: medium, decision-oriented. Chart-type pages: light on prose, heavy on code tabs and linked demos; most types have no written description. Chart design pages: thin, flagged as in progress. Motion/pictograms: medium-exhaustive with checklist and rules.
- Depth driven by how many behaviors a component has, not by page type.

## Interaction & playgrounds
- Live demo embedded on component pages with theme and variant selectors; note says it shows only part of the functionality and points to Storybook for controls and API.
- Code tab is mostly links to per-framework Storybook (React, Web Components, plus community Angular and Vue), a live preview, and copyable sample data.
- Chart pages: code tabs across five frameworks per chart; demos live on a separate charts demo site (docs site itself shows few live charts).
- Color palettes: swatches in paired light/dark views, discrete/continuous toggles, dropdown palette picker, gallery of palettes applied to real charts.
- Motion page uses curve graphs; a separate online motion generator is linked.

## Status & governance
- Status badge and last-updated date at top of component pages (Stable seen).
- Four-stage maturity model (draft, preview candidate, preview, stable) mapped to lifecycle phases; each asset type has its own definition of done.
- Community-led discovery space (labs) separate from the stable library; core team gates promotion; breaking changes behind flags; usage tracked after launch.
- Contribution via GitHub issues, PRs, and (internal) meetings and office hours; component checklist page.
- Accessibility test status table per component (default state, advanced states, keyboard, screen reader) with tested/manual tags.

## Motion / interaction / illustration foundations
- Motion: present, tabbed (overview, choreography, code). Principles plus an evaluation checklist; two styles (productive for task work, expressive for significant moments); easing split by role (standard, entrance, exit); duration scales with distance; named duration tokens; reduced-motion advice (alternatives for transitions, static equivalents). Choreography tab not read.
- Interaction: no dedicated foundation; taught inside component and pattern pages (hover reveals, state sequences).
- Illustration: no general illustration foundation found; pictograms are the iconographic layer (productive vs expressive, sizing, containers, clearance, contrast, themes, downloads in design file, SVG repo, master files). Empty-state page holds the in-product illustration rules (optional, decorative, empty alt text, text-only in tight space).

## Data viz documentation
- Present and a top-level section. Chart types grouped by purpose (simple, flow, spatial, Gantt); chart design split into anatomy, axes/labels, color palettes, legends, dashboards.
- Strengths: dashboard archetypes, linked-chart rule, palette taxonomy (categorical, sequential, diverging, alert), tooltip and direct-labeling guidance, small-slice edge cases.
- Flow charts give some drill-down technique: expand/collapse all, clustering under parents, zoom/pan tile, axis brushing, hover highlight.
- Gaps: no empty/loading/error guidance for charts; interaction/zoom barely described; no "when not to use" per chart; chart-type pages mostly code tabs; a data-table fallback for charts is a stated goal not delivered.

## AI / agent surface
- llms.txt present (section index).
- Official MCP server with its own docs section (overview, concepts, onboarding, prompts, token conservation); aimed at keeping AI-generated UI current; roadmap includes patterns context and migration help.
- Component pages carry an "AI presence" section and a Carbon-for-AI foundation (labeling AI-generated content); this is about designing AI features, a separate topic from AI tooling.
- Figma kits and Storybook referenced; no token JSON export seen.

## Standout ideas (outliers)
- Two dashboard archetypes (presentation vs exploration) with distinct rules — a clear way to teach different data jobs.
- Attention tiers for status, with group-inherits-highest rule and restraint advice.
- Accessibility tab includes a per-component test-status table (honest maturity signal).
- Destructive-action tiering by impact with after-state guidance.
- Empty-state typology plus rule to replace the structure itself.
- Journey-based "Building experiences" IA beside components.
- Candid in-progress notes on thin pages.

## Also encountered
- Header links out to sibling IBM sites (marketing, event, workplace variants) — one system, many implementation flavors.
- Carbon Labs as incubation area outside the stable library.
- Truncation taxonomy by which end is hidden, with a rule on when not to truncate.
- Guidance to annotate sortable columns in designs because the UI has no persistent cue.
- Per-framework community variants labeled as community-maintained.

## Weaknesses
- Chart docs are thin and partly stale-flagged; interaction (zoom, brush, linked filtering) mostly unexplained outside flow charts.
- Filtering page omits tags and cross-filtering; cross-filtering appears only as a one-line dashboard rule.
- Data table page has no empty-state or error-state specifics, and no bulk-action definition elsewhere; export not covered.
- Guidance that transfers poorly to B2B data products: filtering examples lean to retail-style attributes; pictograms and expressive motion suit marketing/IBM-brand contexts more than dense operational tools; "Building experiences" journey stages assume product-led funnel.
- Fetched summaries could not confirm Specifications and Choreography contents.
