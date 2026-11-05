# Atlassian Design System — https://atlassian.design — lens: B (style & UX), with Lens A data-viz check — captured 2026-10-29 (refreshed, second pass)

## Unreachable pages
- Browser pane tools were not available in this run (no matching tools); WebFetch only (second-hand summaries). Bare component URLs still return empty; tab sub-paths were not re-fetched this pass.
- Sitemap.xml 404s (again). The all-tokens list page path guessed 404; real URL unknown.
- Not read in full: Grid page tail (about 15k chars past first 100k), llms-full.txt beyond the first 100k of ~590k, Logos, Radius, Content sub-pages, Get started Design/Develop, Rovo components (Generative border, Skills tag), AMP detail, Tokens sub-pages other than the concepts page, Applying typography.
- Resolved this pass: Data Visualization color page (real path differs from earlier guesses), Illustrations, Spacing, Grid, Elevation, Accessibility, Tokens hub and concepts page, Border, Color palette, Applying motion, AI interaction guidelines, Rovo motion and illustration.

(Earlier method note follows.)
Method note: sitemap.xml returned 404. llms.txt and llms-full.txt exist. Pages were read via WebFetch summaries (second-hand, not raw HTML). Component pages at the bare URL returned empty; the tab sub-paths (/usage, /examples, /code, /changelog) worked. Home is server-rendered; a few visual widgets (color ramps, token previews) looked client-rendered. Nothing here was guessed. Gaps are marked.

## Taxonomy
- Global top bar: two items only (Design system, News), plus search and theme toggle. No dropdowns; all structure lives in a left sidebar.
- Sidebar order: Get started, Foundations, Components, Rovo UI (AI design layer), Tools, AMP Patterns (agent/multi-player patterns), Release phases, Contact us.
- Get started splits by audience: Design, Develop, With AI, Content design, About the system.
- Foundations (about 14 flat children): Tokens, Accessibility, Content, Spacing, Grid, Color, Typography, Motion, Iconography, Illustrations, Logos, Elevation, Border, Radius. Some have a second level (Color has Accents, swatches, Data Visualization, Palette; Typography has an "applying" page and a typefaces/scale page; Motion has an "applying" page).
- Content foundation is a landing page of five cards: inclusive language, style/grammar, voice and tone, date/time, designing messages.
- Components index: about 14 functional groups (forms/inputs, images/icons, labels, layout, loading, messaging, navigation, overlays, status indicators, text and data display, primitives, libraries, tooling, deprecated). Grouping is by job-to-be-done, not alphabetical. Status badges sit inline in the index.
- Data display lives under "Text and data display": dynamic table, table, table tree, inline edit, code. Lozenge/badge/tag sit under "Labels". Empty state sits under "Messaging". Progress indicator/tracker under "Status indicators".
- Non-component groups sit inside the Components index (primitives, libraries, tooling, deprecated). Code-only packages are documented as "components".
- Pattern layer is not generic UI patterns. AMP Patterns is organised in three pillars (identity and presence, real-time/async collaboration, context and governance) and is agent-collaboration focused.
- Extra layers: News and What's new (dated articles), Rovo UI (AI-specific foundations plus components: generative border, skills tag), Release phases, Contact us.
- Naming: plain functional names; "Foundations" not "Styles"; "Tools" for dev and design tooling; "Release phases" instead of generic "status".

## Pages sampled
- Index: Components — https://atlassian.design/components
- Simple component: Lozenge (usage tab) — https://atlassian.design/components/lozenge/usage
- Complex data component: Dynamic table (examples, code, usage, changelog tabs) — https://atlassian.design/components/dynamic-table/{examples,code,usage,changelog}
- Messaging/state component: Empty state (usage) — https://atlassian.design/components/empty-state/usage
- Foundation (color): Color — https://atlassian.design/foundations/color
- Foundation (type): Typography — https://atlassian.design/foundations/typography
- Foundation (motion): Motion — https://atlassian.design/foundations/motion
- Foundation (iconography): Iconography — https://atlassian.design/foundations/iconography
- Foundation (content): Content landing — https://atlassian.design/foundations/content
- Foundation index: Foundations — https://atlassian.design/foundations
- Pattern: AMP Patterns index — https://atlassian.design/amp
- AI layer hub: Rovo UI — https://atlassian.design/rovo-ui
- Getting started: Get started, With AI — https://atlassian.design/get-started, https://atlassian.design/get-started/with-ai
- Status/governance: Release phases — https://atlassian.design/release-phases
- Changelog/news: What's new — https://atlassian.design/whats-new
- Tools hub — https://atlassian.design/tools
- Machine-readable: https://atlassian.design/llms.txt, https://atlassian.design/llms-full.txt
- Foundation (data viz): Data visualization color — https://atlassian.design/foundations/color/data-visualization-color
- Foundation (illustration): Illustrations — https://atlassian.design/foundations/illustrations
- Foundation (motion, applied): Applying motion — https://atlassian.design/foundations/motion/applying-motion
- Foundation (layout): Spacing, Grid — https://atlassian.design/foundations/spacing, https://atlassian.design/foundations/grid
- Foundation (depth): Elevation, Border — https://atlassian.design/foundations/elevation, https://atlassian.design/foundations/border
- Foundation (a11y): Accessibility — https://atlassian.design/foundations/accessibility
- Foundation (tokens): Tokens hub, concepts page — https://atlassian.design/foundations/tokens, https://atlassian.design/foundations/tokens/design-tokens
- Color sub-page: Color palette — https://atlassian.design/foundations/color/color-palette
- AI guidance: AI interaction guidelines — https://atlassian.design/rovo-ui/ai-interaction-guidelines
- Rovo foundations: Motion for Rovo, Illustration for Rovo — https://atlassian.design/rovo-ui/motion, https://atlassian.design/rovo-ui/illustration
- Not reached: see Unreachable pages.

## Page templates (per sampled type)
- Component page, 4 tabs always: Examples, Code, Usage, Changelog. Every component has the same four. Tab = its own URL.
  - Usage tab order: one-line definition, Usage (when to use), Parts (numbered anatomy diagram, marks required vs optional parts), Best practices (each point a heading with a Do/Don't image pair and short caption), Content guidelines, Accessibility (short bullets), Related links, platform note (Data Center / legacy), feedback widget.
  - Examples tab: shared data model code block first, then a series of sections, each with live preview, "edit in sandbox" link, collapsed code block. Example set for dynamic table covers uncontrolled vs controlled, sorting, loading, empty, pagination, drag and drop, overflow, custom span, highlighted row, interactive row, focus after delete (text only).
  - Code tab: install command, Source/npm/bundle links, props list (name heading, description, type), about 30 props for the table. No subcomponent sections despite referenced types. No import snippet.
  - Changelog tab: version headings newest first, grouped Major/Minor/Patch, entries start with commit link, many patch entries are only a dependency bump, no dates.
- Empty state usage adds: scenario types (blank slate, completion, no results) each paired with a tone, anatomy with one required part, Behavior (two width options), Related resources. This is the only sampled page that names tone per scenario.
- Foundation page: single long article, no tabs. Hero banner (light and dark versions), intro, concepts, role/usage table, Do/Don't, accessibility section, Related, feedback widget.
  - Color order: anatomy (saturated, neutral, alpha), applying via tokens (naming anatomy), roles table (about 10 roles), emphasis levels, interaction states, accessibility contrast, dark mode, related.
  - Typography order: overview, principles (illustrated), brand vs app fonts, text styles and tokens, then one section per role (heading, body, metric, code) each with rules and a token table with live preview cells.
  - Motion order: early-access notice, principles (4), fundamentals (duration, easing, properties), tokens, best practices (element scope, then experience scope, then accessibility, then expression).
  - Iconography order: principles, how to use, visual style (stroke, metaphor, perspective, size, shape, corners, caps, color), contribution checklist, related.
- Pattern page (AMP): grouped by pillar, patterns shown inside collapsible "show N patterns" groups; each pattern has a rationale line, annotated visual, Do/Don't pair, expandable guidance toggle.
- Hub pages (Rovo UI, Tools, Get started, Content): intro, then cards each with title plus one-line summary linking to subpages. No instructional content on the hub.
- What's new: featured post, then reverse-chronological cards with type label, read time, date.
- Always present on every page: feedback yes/no widget, back-to-top, shared footer, search, theme toggle.

- Spacing page: intro (benefit framing, light/dark banners), base unit (text), scale (text), token naming logic with a worked example plus reference table with visual length bars, negative values subsection (points to layout primitive first), usage by small/medium/large range on a color-coded scale diagram with example-application bullets, then five layout principles (group by similarity, proximity, hierarchy, rhythm, optical adjustment), each with explanation plus Do/Don't image pair, related links.
- Grid page: overview (Figma vs code equivalents), basics (columns, gutters, margins anatomy plus span diagrams), content placement, what to align (small elements use spacing, not grid), nested grids, breakpoint table plus diagram, fixed vs fluid with comparison table and Do/Don't per type, applying in Figma with screenshots and scope/breakpoint Do/Don'ts. Very long page.
- Elevation page: intro with layer diagram, applying (surface plus shadow pairing, dark-theme lightness-as-height subsection), types (sunken, default, raised, overlay, plus an overflow-shadow special case; each with description, uses, visual, some Do/Don't), interaction states (hover/pressed, dragged, scrolled with code blocks), token reference link, best practices (4, visual pairs), z-index table mapping component types to stacking order and elevation level.
- Border page: intro, border-as-width-plus-color idea, width table, one diagram section per use (default, selected, focus ring), pairing rules, required focus pairing with code and design component links, accent-contrast note.
- Accessibility page: principles as eight checklists, then "what to consider" by disability type (visual, auditory, mobility, cognitive) with permanent/temporary/situational framing, benefits prose, internal-only tools list. No per-component audit table.
- Tokens hub: intro, library card (search/filter/picker), four cards (concepts, in code, in design, migrate). Concepts page: what tokens are, themes (light, dark, high contrast, density, reduced motion as themes), why, how to read names (three-part anatomy with annotated diagram), find and use, best practices (meaning over appearance, Do/Don't icons), taxonomy by category with examples, next steps.
- Color palette page: expandable ramp groups, light-to-dark numbered steps, some alpha variants, hex and RGB labels per swatch, dark-mode mapping diagrams, no contrast info on page.
- Illustrations page: see Motion / interaction / illustration foundations.

## Teaching techniques
- Usage framed by a one-line definition, then a list of valid use cases (not scenarios with narratives).
- Do/Don't is image-pair based, grouped under a best-practice heading with a short caption. One rule per pair. Not shown as text lists.
- Anatomy is a numbered diagram plus a list that marks required/optional parts. Optional extras tied to a prop name.
- Foundations teach through a naming-convention anatomy (how a token name is composed), then a role table, then emphasis tiers. Teaches the system of the thing before examples.
- Scenario-to-tone mapping (empty state) is a reusable teaching move for state pages.
- Principles are named and illustrated on type, motion and icons, and precede the rules.
- Best practices on motion are scoped from element-level to experience-level, a useful ordering device.
- A11y is a short bullet section on component pages, mostly about labels and focus; on the table it is the longest section. Contrast thresholds stated in one short section on color. Reduced motion is text only, with no demo.
- Edge-case behaviors (focus after deleting a row, long label truncation with a max width) are documented as short rules, not examples.
- Legacy-product callout section exists on component pages (migrate vs new). A useful boundary note, mostly specific to Atlassian's product lines.
- Content guidelines are a distinct section inside component pages (casing, button label verb form) rather than a separate site only.
- Related links connect states (table to empty state, pagination, modal, select) so one component links to its neighbors.

## Detail depth
- Component Usage tabs: medium. Concise, 6 to 9 sections, mostly image-led. Reasoning comes from image captions, not prose.
- Dynamic table specifically is thin on guidance: sorting, loading, empty, density are only listed as capabilities, with no rules. Depth lives in the Examples tab (12 variants) and the Code tab (about 30 props). Usage tab covers editing rows, removing rows, error state and accessibility.
- Foundations: medium to exhaustive, driven by naming rules and tables (color roles, type token tables).
- Iconography is the most prescriptive visual page (stroke, caps, corners), since it governs contribution.
- Motion is the most interactive and most principled page.
- Patterns (AMP) are light: rationale plus Do/Don't.
- Release phases: short, precise definitions.
- Depth is driven by whether it is a code package (props tables, changelog) versus design guidance (image-led).

## Interaction & playgrounds
- Motion pages carry the "Play" button pattern: Applying motion has Play on interaction demos and each transition Do/Don't; Rovo motion has about seven Play demos (overview, inferred motion x2, page choreography, three expression levels). Main motion page: Play beside principles, durations, easing, properties and best practices. No stand-alone motion tool (no curve editor or sandbox).
- Color palette: expandable/collapsible ramp groups. Tokens: separate library page with search, filter and a token picker (not read).
- Spacing and tokens reference tables embed visual bars/previews rather than interactive controls.
- Component Examples tab: live previews per variant, collapsed code, external sandbox link. No in-page prop controls (knobs) observed. Controlled vs uncontrolled both demonstrated.
- State demos exist as toggles inside examples (loading toggle, fixed-size toggle).
- Theme toggle (light/dark) global. Banners and diagrams have light and dark variants.
- Motion page: "Play" controls on duration, easing, property and best-practice demos. Strongest playground on the site.
- Typography token tables use live preview cells.
- Collapsed code ("show more") rather than a copy-code UI (not confirmed either way).
- Search is global. No filter on the components index (only grouping).
- Color page has no interactive tool; palette is a separate page.
- Feedback yes/no widget on every page.

## Status & governance
- Three release phases (early access, beta, general availability) and two deprecation phases (caution, deprecated). Defined with versioning meaning (0.x vs 1.0+), breaking-change rules, support expectations.
- Status shown as badges in the components index and in the sidebar. The component pages themselves (Lozenge) show none when stable. The sidebar and index badges were observed to disagree for some components (e.g. caution on a form and popup).
- Deprecated components stay listed in their own group at the end of the index.
- Early-access notice appears at the top of foundation pages (Motion) and mentions a feature flag.
- Per-component Changelog tab is auto-generated from release tooling; dates absent; no codemod notes in the visible portion.
- Contribution: icons have a checklist plus a link to a contribution guide (employees only). No public contribution path documented in sampled pages. Many resources are internal-only (Figma library, brand font download, agent skills).
- What's new is a separate editorial stream (release roundups, feature deep dives), 2025 grouping.
- Contact us page for support and bug reports.

## Motion / interaction / illustration foundations
### Motion (extra detail)
- Two-tier doc: foundation page (principles, duration bands, named easing curves each with demo, property types, semantic tokens, best practices from element to experience scope, accessibility) plus a separate Applying motion page (task-oriented).
- Applying motion order: how to map a component behavior to a semantic motion token (with token-anatomy diagram for a popup enter), two reference tables (interactions; transitions) each row = token to component, then "composing custom motion" only when no token fits: interactions (duration by frequency, easing, property) then transitions (entrance vs exit, entrance attention, implied exits, duration by element weight, easing by intent, property choice, limit properties per transition), Do/Don't pairs with Play controls, focus/announcement timing, not delaying errors, performance (compositor-friendly properties), tooling (Figma prototype limits, AI prototyping tools, north-star references).
- Choreography rules documented: entrances longer and more expressive than exits; exits quicker with a different curve; elements open from and close toward trigger/edge; same-role components share a pattern; one focal event leads while others support; one or two properties per transition; start immediately on interaction.
- Stagger/sequence: not covered on the foundation or applying page; appears only in the Rovo motion page (page choreography demo) and a staggered-entrance primitive component.
- Reduced motion: text rule only on foundation page (motion off and instant, avoid flashing/oscillation/large sweeps, verify with all motion disabled); not on Applying motion; no demo of the reduced state.
- Semantic motion tokens named by component plus behavior, grouped Interactions/Transitions; enter/exit split; direction variants.
- Rovo motion page (AI-specific): builds on the foundation; character statement (fluid, human); best practices "keep users in the flow" (inferred motion: bubble emerges from prompt, button-to-chat transition; page choreography: staggered entrance); three expression intensity levels each with demo (subtle hover icon, purposeful persistent generative border while generating, expressive spot illustration with full choreography on dedicated surface); accessibility; related. Thinking/streaming states not explicitly documented.
### Illustration (extra detail)
- Foundation page order: intro tying illustration to user context and emotion, light/dark hero, three types (spot, low-fidelity UI sketch replacing screenshots, ambient pattern) each with purpose, example images, brand link, then a quick-reference table (type to best use), best practices (intentional use, Do/Don't overuse vs good use, warning against collage/decorative-only, existing assets by default; custom work for major launches), request process (office hours, no form), other visual aids (avatars, icons, logos, Image component with dark mode and scaling), internal resources.
- No dedicated dark-mode section, no illustration style anatomy (stroke, palette, perspective), no asset gallery to browse publicly. Style governance lives in a brand site.
- Rovo illustration page: short; gallery, rule that branded spot illustrations mark only dedicated AI entry points (moment of arrival), Atlassian-only.
- Empty state page references spot illustrations with rules.
### Interaction and other
- Motion: present, full page, principles (4), duration bands for interactions vs transitions, four named easing curves each with use case and demo, four property types, semantic motion tokens (structure: intent, type, tempo), best practices Do/Don't, accessibility (reduced motion, flashing). Early access, token coverage limited. Applying-motion sub-page exists but not read.
- Interaction: documented through color interaction states (hover, pressed, selected, focused, disabled) with layering rules, and a focus-ring component; no standalone interaction foundation page.
- Illustration: foundation page exists (/foundations/illustrations) but was not read. Empty state page references spot illustrations with rules (relevance, no resizing, omit when unneeded, request process).
- Iconography: full page, see templates above. Icon browse is on a separate component page.
- Elevation, border, spacing, grid now read (see templates). Logos and radius not read.
- Rovo adds AI interaction guidelines: a principles page (eight principles in prose, one illustration each, no Do/Don't, no worked examples, no lifecycle framework; themes: proactive flow, flow state, dynamic content/form, show how it works, collective intelligence, multi-player, brand presence, responsible acceleration with risk communication).
- Rovo UI adds an AI-specific motion treatment (generative border) and AI voice and tone.

## Data viz documentation
- Page exists: color sub-page for data visualization (real path ends in data-visualization-color; earlier guessed paths 404ed). Documentation is color-only; no charts component group, no chart pattern or dashboard page, no chart-type selection guidance in what was read.
- Order: overview (why color affects reading), applying color (chart colors for marks, neutrals for structure like axes, gridlines, titles, legends), types of chart colors (single-color with a de-emphasis neutral; categorical, numbered, capped at about five to six, extra indicators when order cannot be controlled; status/severity with a bold variant; custom hue-based schemes, discouraged in favor of predefined; sequential and diverging explicitly marked not available), interacting with chart data (hover emphasis or fade of non-focused data), chart color accessibility (contrast against surfaces not between marks; separators between adjacent marks; keep text off marks; non-color cues via shapes, patterns, direct labels, data in table/text; color-deficiency note), dark mode (tokens map automatically), Do/Don't image set (separators, text, color-only meaning, color count, unnecessary color), related (full chart token list, picker swatches, external charting library examples).
- Strength: honest "not supported" statement; accessibility treatment is specific and actionable. Weakness: no legend, axis, tooltip, density, or empty/error chart-state guidance; no sequential/diverging for heatmaps.
- Lens A transferable: color-for-structure vs color-for-data split, capped categorical count, status/severity semantics with emphasis variant, hover-fade focus, redundancy cues. Tables: dynamic table, table tree, inline edit, empty state, skeleton, spinner, progress bar; usage guidance thin on sorting, density, loading.
- Metric typography role exists (large-number style), fit for KPI tiles.
- Lozenge/badge/tag/date label/progress tracker cover status; lozenge pairs semantic color with icon and text, max width and truncation, non-interactive by default, dropdown-trigger variant.
- Transfer note: dynamic table is Jira-issue-list oriented (rank/drag, pagination); dashboard and filter patterns not found.

## AI / agent surface
- llms.txt re-read: sections are core packages (tokens, primitives, components, styling standard, accessibility), development tools (linters, codemod CLI, MCP server, internal skill), design tools (Figma plugin), documentation links. Links point to per-set text files (llms-<set>.txt) plus the full file; no .md per-page endpoints. Contains nothing on motion, illustration, data viz, charts or AI interaction guidelines (the docs-for-AI surface covers code packages, not design guidance).
- Full file is ~590k chars, generated per package; chart topics not seen in the first 100k (rest unread).
- Public MCP server listed with a published endpoint and npm package.
- llms.txt present (about 120 lines): index of packages (tokens, primitives, components, styling, accessibility), tooling (linters, codemods, MCP), Figma, doc links. llms-full.txt is huge (about 590k characters): tokens plus auto-generated component sections with props, examples, guidelines per package (marked do-not-edit, so generated from source).
- Public MCP server (remote URL) and CLI with search/docs commands and JSON output.
- Agent skills package (nine skills: components/tokens, content, styling, stack, a11y, visual direction, motion) installed into repos; Atlassian-internal only.
- AGENTS.md guidance step on the With AI page.
- Figma libraries and a Figma plugin listed.
- Rovo UI and AMP Patterns document designing for AI agents as a product surface (a separate concern from the docs' own AI surface).
- No JSON token export confirmed in sampled pages.

## Standout ideas (outliers)
- Identical four-tab component shell on every component: predictable, lets Examples/Code/Usage/Changelog each have a different density. Why: splits learning from API from history.
- Dedicated "With AI" onboarding page with explicit setup steps, CLI, MCP and a repo instruction file. Why: treats agents as a first-class audience.
- llms-full.txt generated from source, so the machine-readable docs cannot drift from code.
- Scenario-to-tone mapping on state pages (empty state). Why: gives writers a decision rule.
- Motion page: scope ordering from single element to whole experience, with live Play demos for every claim.
- Color taught as naming anatomy, then roles, then emphasis tiers, then interaction states. Why: a reader can derive a token name unaided.
- Release phases defined by version number semantics, so status is verifiable.
- Anatomy marks required versus optional parts and links optional ones to a prop.
- Content guidelines embedded per component, plus a separate content foundation with five sub-pages.
- Related links explicitly pair states (table with empty state, pagination).
- Pattern layer reframed around agent collaboration, with pillars rather than UI task types.

## Also encountered
- Sidebar and hero banners ship light and dark variants of every foundation banner.
- Token concepts page treats themes broadly (light, dark, high contrast, density, reduced motion) so motion/density are framed as theme axes.
- Z-index table tied to elevation levels and component types: a compact way to document stacking.
- Elevation includes interaction states (hover, pressed, dragged, scrolled) with code blocks, tying depth to interaction.
- Accessibility page frames permanent/temporary/situational disability and lists internal AI helper agents (a11y and content assistants), Atlassian-only.
- Internal-only resource lists recur at the foot of foundation pages (Figma libraries, office hours), flagged as such.
- Motion page notes Figma prototyping lacks motion variables, honest tooling-limit note.
- Rovo motion and illustration pages are small, scoped add-ons that defer to the main foundations and link back.

## Weaknesses
- Data viz: color only; no sequential/diverging, no legend/axis/tooltip, no chart components or pattern pages.
- Motion: no reduced-motion demo, no stagger guidance on core pages, no motion tokens in Figma.
- Illustration: no style anatomy or public asset browse; governance lives off-site.
- AI interaction guidelines: prose principles only, no Do/Don't or examples, no state patterns (thinking, streaming, error).
- Spacing/Grid/Elevation pages are very long; grid page exceeds 100k characters of text.
- Dynamic table Usage lacks rules for sorting, filtering, density, loading and empty (only capabilities listed); no column alignment or numeric formatting guidance in what was read. Weak for data-heavy products.
- No charts or dashboards component/pattern group found; data viz guidance limited to a color sub-page that could not be reached.
- No filtering/search-in-table pattern found in sampled areas.
- Empty/loading/error: empty state is well documented; error and loading are split across skeleton, spinner, message pages with no unified state-handling pattern page found.
- Changelog undated, with many noise entries ("dependencies updated").
- Index status badges and sidebar badges disagree on some components.
- Examples tab has no prop controls; users read multiple static variants.
- Many resources are employee-only (Figma, fonts, skills, icon contribution), so external readers hit dead ends.
- Component pages return empty at the bare URL for fetchers (tab routes work).
- No sitemap.xml (404).
- Pattern section is narrow (agent collaboration), so generic B2B patterns (forms, filtering, bulk actions) are missing from what was sampled.
- Consumer-oriented transfer notes: Rovo/AMP agent patterns and expressive motion for brand moments are product-specific; expressive illustration and tone guidance in empty states leans consumer-friendly.
