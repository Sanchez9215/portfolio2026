# AWS Cloudscape — https://cloudscape.design — lens: A (B2B data) — captured 2026-10-29

Method note: WebFetch returned only page chrome for component pages (tabbed, client-rendered). Browser pane tools were not available in this session. Workaround: every page has a markdown twin (`<page>/index.html.md`, listed in llms.txt) plus a JSON API twin for components; those were read via curl. Full page bodies were therefore read. Demo behaviour (live previews) could not be observed.

## Unreachable pages
- None by content. Live interactive demos (/examples/react/*.html) were not rendered, so their behaviour is unobserved.
- /whats-new/ only listed a placeholder story slug in the sitemap; changelog not read.

## Taxonomy
- Top nav: Get started · Foundation · Components · Patterns · Demos · Gen AI · GitHub (+ search, About).
- Get started: for designers, for developers (incl. AI tools support), dev guides (state, charts migration, collection hooks, CSP, z-index, responsive), testing.
- Foundation: core principles (accessibility, bidirectionality, responsive) + visual foundation (colors, data-vis colors, content density, design tokens, iconography, layout, motion, spacing, theming, typography, visual context/modes/style).
- Components: ~110, flat alphabetical sidebar; sub-groups only for families (charts, board, file upload, gen-AI, tutorial).
- Patterns: two buckets. "General" (actions, data-vis, dashboards, errors, empty states, filter patterns, loading/refreshing, density settings, drag-drop, selection, help, onboarding, navigation, timestamps, unsaved changes...) and "Resource management" (create / view / details / edit / delete, each with sub-variants). Nesting depth up to 3.
- Demos: ~30 full-page React examples (table variants, dashboards, wizards, split panel, details hub).
- Gen AI: its own parallel mini-site (components, foundation, patterns, ai-tools) — mirrors the main IA.
- Notable: patterns are organized by user task over a resource lifecycle (CRUD), not by UI element.

## Pages sampled
- Complex component: Table — /components/table/
- Complex component: Property filter — /components/property-filter/
- Simple component: Status indicator — /components/status-indicator/
- Data viz component: Line chart (+ charts overview) — /components/line-chart/, /components/charts/
- Data viz pattern: Data visualization — /patterns/general/data-vis/
- Drill-down pattern: Chart metric drill down — /patterns/general/data-vis/chart-metric-drill-down/
- Collection pattern: Table view — /patterns/resource-management/view/table-view/
- Collection pattern: Table with nested resources — /patterns/resource-management/view/table-with-nested-resources/
- Collection pattern: Split view — /patterns/resource-management/view/split-view/
- Filter pattern: Filter patterns (+ saved filter sets, filter persistence) — /patterns/general/filter-patterns/
- State pattern: Empty states; Loading and refreshing; Errors — /patterns/general/{empty-states,loading-and-refreshing,errors}/
- Action pattern: Actions (global vs in-context) — /patterns/general/actions/
- Dashboard pattern: Service dashboard; Dashboard items — /patterns/general/service-dashboard/
- Foundation: Motion; Content density; Data visualization colors; Iconography — /foundation/visual-foundation/
- Gen AI foundation: Visual affordance — /gen-ai/foundation/visual-affordance/
- AI tooling: AI tools / llms.txt — /gen-ai/ai-tools/

## Page templates
- Component page (consistent across all): title + one-line definition · three link buttons (design library, source code, live demo) · [tabbed body in UI; in markdown: Development guidelines → Testing guidelines + test API → General guidelines (Do / Don't, grouped by anatomy region) → Features (the anatomy; each feature tagged "optional" or default) → States → Writing guidelines (general + per-element) → Accessibility guidelines (general + per-element) → API link]. Do/Don't lists are sub-grouped by component region (header, columns, selection, preferences, cell...), not flat.
- Pattern page: summary · optional demo link · "Key UX concepts" (definitions, behaviours) · building blocks (screenshot with lettered callouts A-K, each described) or "Criteria" comparison table · General guidelines (Do/Don't) · Writing guidelines · Accessibility guidelines · Related patterns/components cards · helpful Yes/No widget.
- Decision pages (filter patterns, actions, dashboards, data-vis): Patterns list (simple to complex) → Objectives → Criteria comparison table → one short subsection per criterion row (complexity, user goal, value selection, operators) → Don't list. Teaches "which one do I choose".
- Foundation page (motion): why · principles · transform patterns · properties (easing, duration with component examples) · use cases · accessibility · implementation (tokens, reduced-motion, disabling in tests).
- Every page: breadcrumb, "On this page" TOC, publish date, feedback widget.

## Teaching techniques
- Interaction taught as rules with consequences, not only visuals. Examples: selection is cleared on sort / page change / filter / page-size change / row collapse (so users never act on invisible rows); header select-all covers only visible page; selected count shown only when non-zero ("n/total" in item counter); default filter set is auto-applied on landing; temporary edits to a saved set must be revertible.
- Choose-the-right-component via a criteria table (data complexity, user goal, multi-value need, operators) then prose per row. Filter picker: text filter < collection select filter < property filter.
- Zero-results vs empty explicitly contrasted side by side with annotated anatomy (heading, optional description, one action); error placement ladder: inline field error / page alert above submit / flash message for failed delete / alert in empty state for fetch failure.
- Escalating state guidance for refresh: keep old data visible, timestamp on success, pending indicator after a few seconds, warning with recovery on failure. Skeleton rows for first table load; spinners only for expandable/progressive loading.
- Numeric/threshold-style rules stated per feature: when to enable sticky header (page size, column count), how many nesting levels for column groups, cap on sticky-column width share, series count per chart type, cap on breakdown items.
- Do/Don't are text bullets, not paired visuals (on the sampled pages); paired with screenshots only in anatomy callouts.
- Writing guidelines at two layers (global voice rules, then per-element copy rules with sample strings, incl. loading/empty/no-match message rules). Accessibility at two layers too, with per-element items for live regions, alt text for sort/selection/inline-edit, keyboard single tab-stop.
- Status never by color alone: icon + text + color triple, with a defined meaning list (error, warning, success, info, stopped, pending, in progress, loading, not started) and a note that a popover can add detail.
- Development guidelines sit on the same page (state management, async options, limitations) — designer and dev guidance co-located.

## Detail depth
- Complex components (table, property filter): exhaustive, 700-1000+ lines of markdown incl. test examples; driven by feature count and cross-feature interaction rules.
- Simple components (status indicator): medium; structure + type list.
- Charts: medium-exhaustive; per-element features (axis, legend, threshold, zero baseline, details popover with hover vs select behaviour).
- Patterns: medium-exhaustive; always include a building-block breakdown or criteria table.
- Chart-metric drill-down page: light (objectives, 3 interaction types, Do/Don't, writing, a11y); no state flow, no live demo — thin for its topic.
- Always present: Do/Don't, writing, a11y, states, optional/default tagging.

## Interaction & playgrounds
- Components link out to separate full-page demos (/examples/react/*) rather than embedding many inline previews; a "View in demo" button per page. Several table variants each have their own demo (server-side, property filter, saved filters, editable, expandable, date filter).
- Foundation and some pattern pages embed live previews with code samples (motion shows a spinner in a table; selection shows progressive disclosure with tsx).
- Components expose a JSON API twin and a playground (referenced from patterns as "playground example").
- Light/dark screenshot pairs on anatomy images. Site search uses a prebuilt client search index.

## Status & governance
- Status per feature is expressed as "optional" vs default in the Features list, not as page badges. A pattern exists for announcing beta/preview features.
- Versioning: migration guides (v2 to v3) for API, base styles, tests, table/cards.
- Publish date on pattern pages; feedback widget on every page with GitHub issue link.
- Open source on GitHub; "Connect" page for contribution/community. What's-new section exists but looked empty in sitemap.

## Motion / interaction / illustration foundations
- Motion: present, dedicated page. Structure: why, three principles, three transform types (scale, fade, slide) each mapped to example components, easing curves and durations mapped to uses, supported use cases (show/hide, state change, drag-drop, loading), reduced-motion section, implementation with tokens and a way to disable in tests.
- Interaction: no standalone "interaction" foundation; interaction lives in patterns and per-component feature rules. Density has its own foundation page plus a settings pattern (comfortable/compact, propagates to all components).
- Illustration: absent as a foundation. Iconography present (icon set browser, custom-icon authoring steps, sizing relative to type, action vs status vs symbol icon rules). Gen-AI visual affordance page covers colour/shape for AI features.

## Data viz documentation
- Present and deep. Layers: data-vis pattern (chart types, four user objectives, criteria table by data type / time period / series count) → per-chart component pages (anatomy features: axes, zero baseline, legend, threshold, details popover, responsive sizing) → data-vis colors foundation (status/severity palette, categorical palette, threshold colors, error-bar colors, building custom palettes, colour-blind safe) → chart metric drill-down pattern.
- Drill-down taught as three types: breakdown inside the hover/pinned popover (nested key-value, link in key vs value, max two footer actions), single-chart drill-down, page-level drill-down; rule not to mix chart and page drill-down; show applied filters and clearing.
- Hover popover pins on select (a11y/touch fallback).
- Chart states: loading, error (with recovery action), no-match (action to reset), empty.
- Dashboards: static vs configurable chosen via criteria table; never mix. Dashboard item anatomy: header, one primary action, ordered action dropdown, preferences, filters (global filter with child filters), content (chart/table/list), "view all" link. Board components give drag-reorder, item palette.
- Split view: table + side panel for identification, monitoring, troubleshooting, comparison; explicitly "not a replacement for details page".
- Nested-resource tables: filtering keeps ancestors for context, sorting applies per level, pagination counts only top-level rows.

## AI / agent surface
- llms.txt generated daily, indexing all pages with a one-line description and links to both a markdown twin and (for components) a JSON API twin of each page.
- Every page available as markdown by appending a path suffix.
- Dedicated "AI tools" pages and a developer guide on AI tools support; Gen AI section with pattern docs (agent management, progressive steps, thinking, user-authorized actions).
- Code Snippets index in llms.txt.

## Standout ideas (outliers)
- Markdown + JSON twin for every page, indexed in llms.txt: AI-readable docs with no scraping.
- "Pairing" rule: every action available globally (header, for bulk) and the common ones also in-context at row level.
- State-clearing rules stated explicitly as safety behaviour (selection resets on any view change).
- Saved filter sets and URL persistence of filters/preferences as documented patterns, including shareable collection views.
- Criteria tables followed by one prose paragraph per criterion row.
- Optional/default tag on every anatomy feature.
- Density as an app-wide setting pattern with a guide on when NOT to offer table-level density.
- Test API and unit/integration test examples inside component docs.

## Also encountered
- Resource-management lifecycle IA (create / view / details / edit / delete) with variants like delete-with-confirmation tiers and one-click delete.
- Collection hooks dev guide (state management for filter/sort/paginate).
- Item counter format conventions (total, unknown total with plus sign, selected/total).
- Tutorial / hotspot / annotation components for in-product onboarding.
- Guidance specific to AWS console structure (service dashboard as first side-nav item, console hub) does not transfer to a standalone product.

## Weaknesses
- Chart-metric drill-down page is static and lacks flow/state detail; no dashboard cross-filtering guidance found (drill-down is link/popover based, not linked-chart filtering).
- Do/Don't as plain text lists, little paired visual contrast.
- Component pages are client-rendered tabs; WebFetch and plain HTML show only a shell, hard for non-AI crawlers.
- Illustration and brand expression essentially undocumented; style is utilitarian.
- Much guidance assumes console conventions (resource, ARN, service) and the vendor's chart library licensing; less relevant to product-led UI beyond cloud/ops.
- Hand-off of status/severity into dashboards is covered only by a short status-indicator page and the palette page, not a combined severity system guide.
