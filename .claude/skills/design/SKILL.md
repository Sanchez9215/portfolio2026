---
name: design
description: The design rules for every visual change in this repo — components, page sections, layout, CSS, tokens, Figma-to-code — in the portfolio, XOPS and Nexus. Load before changing any .tsx, .css or token file, however small the change. Not for process diagrams (process-diagram-builder) or animation APIs (gsap-*), which add to these rules.
---

# Design

## Which system

| | Portfolio | XOPS | Nexus |
|---|---|---|---|
| Code | `components/`, `app/` | `design-systems/xops/`, its screens in `app/work/` | `design-systems/nexus/`, `app/work/nexus/` |
| Tokens | `design-system/tokens.json` + `styles/globals.css` | `tokens.json` + `tokens.css` (`--xops-*`) | `tokens.json` + `tokens.css` (`--nexus-*`) |
| Registry | `components/built-components.md` | `components/built-components.md` | `components/built-components.md` |

Never mix systems. XOPS is light-only; dark mode goes in Nexus. XOPS components render inside case-study embeds: check who uses a shared component before changing it.

## Before writing code

1. Grep the registry for every named piece (don't read it whole). Match → reuse it and read its real props. Near match → list what matches and what doesn't, and let the user choose: extend or build new.
2. Grep the stylesheet for the layout pattern. Reuse an existing class before proposing a new rule.
3. Resolve every value to a token.
4. No design source (Figma, sketch, existing component)? Ask what to build from. Hotspot experiences always build on live components, never Figma.
5. New component or section: send a short list (structure, reused pieces, tokens, anything unresolved) and wait for a yes.

## Decisions belong to the user

- Ask before any look, structure or behavior that wasn't specified. There is no "too small to ask". Telling them afterwards doesn't count.
- Change only the property named. If it needs a second change to look right, ask.
- A new variant or state with no design: ask whether it follows its closest sibling's mechanic.
- Keep existing conventions unless the design says otherwise. Never shorten names.

## Tokens

- No hardcoded color, spacing, radius, type or border. Use the CSS variable.
- Semantic tokens first. If none fits, ask; don't reach for a primitive silently. (XOPS spacing and radius are primitives by design.)
- **Every new token value is proposed with a reason and confirmed before it's written**: ramp step, px, opacity, duration, even when copied from Figma or backed by precedent.
- Change the JSON and CSS files together.
- Type: match family + weight + size + line-height together, never one value alone. Set `font-family` explicitly.
- CSS transitions use motion tokens; none fits → ask. GSAP timings are named constants at the top of the file. Read the relevant `gsap-*` skill first.

## Layout and CSS

- Tailwind for layout only (`flex`, `grid`, `relative`, `overflow`, `z-index`). Everything visual lives in the component's CSS module.
- Put shared layout on the parent (`> *`), not each child. No wrapper elements just for layout.
- Don't replace the grid's column template without asking.
- No `!important`; use a more specific selector. A class from another CSS module can't be targeted: pass a CSS variable.
- Never invent a size, placeholders included. Widths come from the container (`100%`, `%`, flex). Heights come from what the shape stands for (line-height or control tokens). No source → ask.

## Page sections

- Use `<Section>` (12-column `.cs-grid`). Placement goes in the page's CSS module under `/* ── section.name ── */`, classes named `{section}{Component}{n}`.
- New sections go at the bottom of the page unless told otherwise.
- Content fills 100vh by default, set by the section's own component. Exception: pinned hotspot sections stay `height: auto`.
- Freeform (absolute) layout only for spatial diagrams, and only after asking.

## Figma

- Read structured data (design context, metadata, variables). Ask before taking a screenshot, with the reason.
- Only the top-level component name is authoritative, not its inner layers.
- Layer prefix = element: `div.x`, `a.x` (needs `href`), `button.x`, `p`, `h1`–`h4`, `nav`, `label` → `<span>`, `icon` → `<span aria-hidden>`. Unknown → ask.
- Hover variants are one element with `:hover`.
- Icons: `public/icons/` (XOPS: `public/xops/icons/`). Missing → fetch from Figma after asking.

## Files

One component per file: `Name.tsx` + `Name.module.css`.

## Before saying it's ready

1. Recheck the diff against this file and fix what fails.
2. Don't verify visually (no screenshots or curl) unless asked. Say what changed and where to look.
3. After the user approves, add new components to the registry: name, one clause, file.
