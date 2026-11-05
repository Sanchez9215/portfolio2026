# Foundations / primitives — documentation patterns

Source: 5 captures in `../systems/` (Carbon, Cloudscape, Fluent 2, PatternFly, Atlassian). **N = 5.** Caveat: captures came from WebFetch summaries; section orders are approximate. Structure and technique only — no copied wording or values.

Format: **pattern** · n of 5 · why it helps · overkill when.

## A. What a foundations section contains

| Pattern | n | Why | Overkill when |
|---|---|---|---|
| Foundations is its own top-level section, separate from Components | 5/5 | Readers learn the visual language before the parts | — |
| Core set: color, typography, spacing, motion, iconography | 5/5 | Universal vocabulary | — |
| Layout/grid as a foundation (Fluent "layout", PF "layouts", Atlassian "grid", Carbon "grid") | 4/5 (Cloudscape: "layout") | Page-level structure before components | Single-layout product |
| Design tokens explained as their own page | 4/5 (Carbon folds under themes) | Bridges design and code | Before tokens are stable |
| Accessibility as a first-class section, not buried per component | 5/5 | Sets rules once, components reference them | — |
| Content / voice as a foundation | 4/5 (Cloudscape does it per component instead) | Copy is part of the UI | — |
| Elevation / depth page | 2/5 (Fluent, Atlassian; Cloudscape/Carbon implicit) | Explains surface hierarchy and stacking | Flat UIs |
| Density as a documented dimension | 1/5 dedicated (Cloudscape page + settings pattern); Atlassian treats density as a token theme; PF as spacing options | Core to data-heavy products | Consumer UIs |
| Illustration as a foundation | 1/5 (Atlassian) — Carbon covers pictograms only | Brand expression governance | No illustration in product |
| **Interaction as a foundation** | **0/5** — all fold it into color states, elevation states, or component pages | — | — |

## B. Page template: a foundation page

| Pattern | n | Why | Overkill when |
|---|---|---|---|
| Concept first, then rules, then role/usage table | 5/5 | Reader understands the system before the values | — |
| "On this page" anchor index on every page | 5/5 | Long pages stay navigable | Short pages |
| Principles named and listed before rules (type, motion, icons) | 4/5 | Rules read as consequences, not arbitrary | — |
| Roles/usage table mapping a role to a token or style | 4/5 (Atlassian color/type, PF, Cloudscape, Fluent type ramp) | Lets readers pick without guessing | Very small scales |
| Naming anatomy: how a token name is composed, with annotated diagram | 2/5 (Atlassian, Fluent two-tier explanation) — outlier-leaning, strong | Reader can derive a name unaided | Opaque/numeric tokens |
| Do/Don't as image pairs, one rule per pair, with short caption | 3/5 (Atlassian consistently; Fluent selectively; Carbon pictograms). Cloudscape and PF use text lists | Visual contrast teaches faster than prose | Rules with no visual consequence |
| Light and dark variants of hero banners and diagrams | 1–2/5 (Atlassian; Carbon via theme selector) | Shows theming works | No dark mode |
| Values pushed to a separate reference (Storybook alias list, "all tokens" table page) | 4/5; PF has a full table page, Fluent defers out | Keeps prose readable | — |

## C. Motion foundation (documented in detail)

| Pattern | n | Why | Overkill when |
|---|---|---|---|
| Dedicated motion page with principles | 5/5 | — | — |
| Easing documented by role (enter / exit / standard / linear) with when-to-use | 5/5 | Choice becomes a rule | — |
| Duration scales with distance or element weight; stated qualitatively or via named steps | 5/5 | Avoids one-size timing | — |
| Reduced-motion rule stated | 5/5 (text only; none shows the reduced state) | A11y baseline | — |
| Live "play" demos on the motion page itself | 4/5 (Atlassian most, Fluent every principle, Carbon curve graphs, Cloudscape embedded preview) | Proof beats description | Static docs |
| Named transition patterns (enter/exit, container transform, expansion, feedback) | 4/5 | Reuse over invention | — |
| Two-tier doc: principles page + "applying it" page/tab | 3/5 (Atlassian, PF About/Demo/Dev, Carbon tabs) | Separates thinking from doing | Small motion set |
| Motion tokens named by component + behavior | 3/5 (Atlassian, Carbon, Cloudscape) | Dev handoff | No tokens yet |
| Choreography (stagger, hierarchy, lead/support) | 3/5 (Fluent, Atlassian, Carbon tab unread) | Groups feel coherent | — |
| Motion documented on component pages | 1–2/5; Fluent dialog is silent | — | — |
| Scope ordering: element-level then experience-level best practices | 1/5 (Atlassian) — outlier | Clear teaching sequence | — |

## D. Iconography / pictograms / illustration

| Pattern | n | Why | Overkill when |
|---|---|---|---|
| Icon gallery with name + usage note, copy/download | 3/5 (PF, Cloudscape, Atlassian browse page) | Faster than asking a designer | Small icon set |
| Visual-style rules (stroke, corners, caps, metaphor, size) | 2/5 (Atlassian most prescriptive, Fluent) | Governs contributions | No contributors |
| Icon types by role: wayfinding vs emphasis vs status | 3/5 | Prevents misuse | — |
| "Productive vs expressive" split for pictograms / motion | 1/5 (Carbon) — outlier | One idea governs both motion and art | — |
| Illustration types with a type-to-use table | 1/5 (Atlassian: spot, low-fi UI sketch, ambient) | Constrains decoration | No illustration |

## E. Gaps no system fills well (opportunities for this portfolio)

- **Interaction as a foundation:** 0/5. Everyone scatters it (color states, elevation states, per-component rules).
- **Reduced-motion demo:** 0/5 show the reduced state beside the full one.
- **Motion on component pages:** nearly absent; motion foundation and components don't meet.
- **Illustration style anatomy** (stroke, palette, perspective) public and browsable: 0/5.
- **Density tied to tokens + a settings pattern:** only Cloudscape documents it end to end.
- **Data-viz foundation beyond color:** Atlassian covers color only; Carbon has the broadest set; Fluent none found.
- **Values in prose:** Fluent motion has none; Atlassian is stronger but still token-linked.

## F. Does not transfer to B2B data-heavy

Delight-led motion tone (Fluent), expressive pictograms (Carbon), brand-moment illustration and Rovo/AI motion (Atlassian), console-specific conventions (Cloudscape), mobile reflow thresholds (PF).
