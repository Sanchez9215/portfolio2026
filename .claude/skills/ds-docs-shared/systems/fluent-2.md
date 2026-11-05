# Microsoft Fluent 2 — https://fluent2.microsoft.design — lens: B (style & UX) — captured 2026-10-29

Method note: sitemap.xml returned only a generic shell page (no page list); llms.txt is a 404 page. Nav is JS-rendered, so the global sidebar was not readable. Browser pane tools were not available (ToolSearch found none). Pages were found by the home-page links plus guessed top-level paths, all read with WebFetch (clean content, no empty shells).

## Unreachable pages
- Illustration foundation page: guessed /illustration returned 404; true path unknown. Absence of a standalone illustration page is NOT confirmed.
- Data visualization page: guessed /data-visualization returned 404; true path unknown.
- /copilot returned 404; Copilot UI kits are only mentioned inside the get-started/design page.
- Global sidebar/mega-nav for Design foundations could not be read (only each page's "On this page" list). Patterns, status and changelog pages not located.
- Component pages sampled only as text; the live demo area rendered as a loading placeholder, so demo behavior is unverified.

## Taxonomy
- Home-page top nav (5): Design, Develop, Components, Newsworthy, Resources. Header also has search and an employee-only sign-in.
- Get started splits by role: a design page (Figma kits) and a develop page (code, per platform).
- Components are organized per platform (web/react and web components, iOS, Android, Windows); the web index is one flat alphabetical list (~47) with a platform filter and preview thumbnails, no categories.
- Foundations are flat top-level pages: color, typography, layout, elevation, shapes, motion, iconography, accessibility, content design, design tokens.
- Nesting depth: shallow (2 levels, platform then component). Component pages have a usage view (and likely other views) and a platform switcher.
- Home also has an editorial "Newsworthy" strip linking out to articles on other sites, and a Resources strip of Figma plugins (a11y focus order, contrast checker, content reel, icon scaling).

## Pages sampled
- Getting started (design): Start designing — /get-started/design
- Getting started (develop): Start developing — /get-started/develop
- Component index: Web overview — /components/web/react
- Simple component: Progress bar — /components/web/react/core/progressbar/usage
- Simple component: Button — /components/web/react/core/button/usage
- Complex component: Dialog — /components/web/react/core/dialog/usage
- Foundation (motion): Motion — /motion
- Foundation (iconography): Iconography — /iconography
- Foundation (color): Color — /color
- Foundation (type): Typography — /typography
- Foundation (layout): Layout — /layout
- Foundation (elevation): Elevation — /elevation
- Foundation (shape): Shapes — /shapes
- Foundation (tokens): Design tokens — /design-tokens
- Guideline (content/voice): Content design — /content-design
- Guideline (a11y): Accessibility — /accessibility
- Home — /

## Page templates (per sampled type)
- Foundation page: title, one-line definition, hero image, then topic sections with static images, concept-then-rule order; right rail "On this page" anchors; footer with external family links. Some end with link cards to related pages (e.g. color to a11y and tokens) and to Storybook alias lists.
- Component page: title with a preview tag, one-line definition including when to use something else instead, live demo with open-in-sandbox link, Resources (storybook links per framework plus external pattern link), then a fixed spine: Types, Behavior, Layout, Accessibility, Content. Sections are dropped when irrelevant (progress bar has no Types or Accessibility; button has no explicit anatomy).
- Anatomy (dialog) appears inside Layout as a short part list, not a labeled diagram section.
- Getting-started pages: hero, then ordered setup blocks; develop page repeats an identical 5-step block per platform (requirements, migration notes, install, setup/usage, next links).
- Component index: intro, resource links, searchable/filterable card grid.

## Teaching techniques
- Component pages always carry a Content subsection (labels, titles, button wording) with image examples, so microcopy is taught per component, not only in the voice page.
- The definition line steers readers to the neighbouring component ("use a toast for X, popover for Y").
- Do/don't is done as image pairs with short captions; used selectively, not on every section. Motion uses contrasting demo pairs in place of labeled do/don't.
- Types sections each get a small illustration plus a one-line description.
- Accessibility is a per-component section (focus management, contrast ratios, ARIA hints) plus a global page with a closing do/don't summary table.
- Platform divergence is called out inline (e.g. different shadow treatment on one OS, different casing rules per OS, reversed interaction state behavior on one platform).
- Foundation pages link out to Storybook for alias token lists rather than listing values inline.

## Detail depth
- Foundations: medium; prose plus images, sparse tables (type ramp per platform, spacing/breakpoints, corner radius, stroke thickness, shadow ramp use cases).
- Components: medium; behavior and content rules are detailed, but no specs/measurements tables or full code on the page (code lives in Storybook).
- Token page: light; two tiers (global raw values and alias semantic) explained conceptually with images, no value tables.
- Accessibility and content design pages: exhaustive in rules, with summary tables.
- Depth driven by how rule-heavy the topic is, not by page type.

## Interaction & playgrounds
- Component pages embed a live demo with an "open in sandbox" link; framework-specific Storybooks are the real playground (React and web components separate).
- Motion page: play-button demos for every principle, easing curve, and transition (see below). This is the only foundation page found with interactive demos; color, layout, elevation, shapes, typography, tokens are static images.
- Site search in header; platform switcher on type ramp (tabs) and component pages (icon switcher).
- Home hero uses rotating icons as an expressive touch. 404 page uses an emoji illustration.
- No theme toggle found on the docs site itself.

## Status & governance
- Components show a "Preview" tag in the title on sampled pages (button, dialog-class, progress bar).
- Migration notes per platform (v8 to v9 React, tokenized vs non-tokenized on iOS/Android) and release notes referenced on the develop page.
- Feedback link in the footer; employee sign-in gates internal-only content (docs have a public and internal tier).
- No changelog or contribution page located.

## Motion / interaction / illustration foundations
Motion (documented in extra detail, one page, five sections):
1. Principles: four principles each with a short description and a play-button demo (purpose, physicality, consistency across the product family, delight).
2. Duration and easing: guidance that duration scales with element size and travel distance; contrast demo pair (quick/natural vs jarring). Easing: four demos (linear, ease-in, ease-out, ease-in-out) each with a when-to-use rule (linear only for constant-rate motion like rotation).
3. Transitions "in practice": four named patterns, each with a demo: enter/exit, elevation (depth change on state, drag, hierarchy), top-level (quick fade instead of large slides between major pages), container transform (resize/reposition for responsive layouts).
4. Choreography: staggering (preferred for groups; skip for very large sets; text only, no demo) and hierarchy (order and prominence so important elements lead; contrast demo of together-vs-sequenced).
5. Accessible motion: no-motion setting per WCAG, short and natural durations, avoid flashes, confine motion to the focused element, announce dynamic content via live regions.
- Notable: no duration/easing token table or specs on the page; values live in tokens (global layer covers animation). Components pages (dialog) do not document motion at all. The page uses demos as proof, keeps rules short.
Interaction feel:
- Color page has an Interaction States section (rest, hover, selected, with platform reversal note). Elevation doubles as state feedback (pressed/hover depth). Dialog/button pages document focus, dismissal, keyboard behaviors rather than "feel".
Illustration:
- No standalone illustration foundation located (see Unreachable). The content-design page names illustration alongside iconography and words as design materials. Illustration appears in docs as the site's own expressive devices (hero images, per-type illustrations, emoji-based 404).
Iconography (documented as a full foundation): three collections (system, product launch, file types) with Figma and repo links; themes (regular for wayfinding, filled for selected/emphasis); size guidance with contrast demos (too small to interact vs match tool/touch size); scaling rules (simplify below a threshold, scale up by multiples); usage rules: name by object not function, modifiers in a fixed corner, single solid color, localization check.
Content voice: dedicated page with audience questions (who, goal, feeling), tone-by-context (friendlier on dashboards, factual in nav/headers), three style principles, and a do/don't table (tense, voice, casing per platform, jargon, person, punctuation, links, direction words, alt text, structure).

## Data viz documentation
- Not found in reachable pages (guessed path 404). Not confirmed absent. Dense-UI guidance seen only indirectly: layout page (grid types incl. modular grid, responsive techniques incl. re-architect list-plus-detail on large screens, touch target minimums), tokens/density not seen, tree/list/toolbar/tag picker components exist in the index. Progress bar page covers determinate vs indeterminate and "one bar across steps" guidance.

## AI / agent surface
- No llms.txt (404), no MCP or AI mention on the develop page. Copilot UI kits exist as a tier in the Figma kit organization table (design language, Core kits, Copilot kits, Labs kits), signalling an AI-product kit but no reachable docs.
- Figma variables for tokens with light/dark mode toggling; theme provider pattern in code; Figma community plugins for a11y focus order and contrast.

## Standout ideas (outliers)
- Per-component Content section teaching microcopy rules inline with images (single-system finding here, worth brainstorming).
- Motion taught with play-button demos plus contrast pairs instead of labeled do/don't.
- Accessibility spec as a design deliverable: focus order plugin and annotation guidance for designers.
- Two-tier token explanation (raw vs semantic with alias naming rationale) plus a theming note covering high-contrast.
- Role-split getting started (design vs develop), develop page repeating one identical block per platform.
- Cross-platform divergences documented side by side (type ramp tabs per OS).

## Also encountered
- Home page embeds an editorial news strip (links to external blog posts) and a Figma plugin resources strip.
- Docs have an employee-only layer behind sign-in.
- Docs family cross-links to the previous generation of the system, inclusive design site, and a blog.
- Shapes page treats stroke caps and dash patterns as documented rules; elevation page includes a luminosity-based shadow rule for colored surfaces.

## Weaknesses
- Foundation pages mostly static images; hard to compare or copy specifics; values and aliases pushed out to Storybook.
- Motion has no values/specs and no component-level motion documentation (dialog silent on animation).
- No visible status vocabulary beyond "Preview"; no changelog or contribution path found; flat 47-item component list with no categories.
- Heavy reliance on images means text-only readers (and crawlers) lose the examples; no machine-readable surface (llms.txt/MCP).
- Illustration and data-viz guidance not found.
- Transferability to B2B data-heavy: spacing/grid/responsive techniques (esp. list-plus-detail re-architect), a11y and content rules, token tiering and elevation ramp transfer well; motion principles transfer but are consumer-leaning in tone (delight emphasis), icon collections and product-launch/file icons are Microsoft-specific, and no dense-table, chart or filter guidance was found.
