# Nexus Design System — Build State

Nexus = a copy of XOPS (2026-11-05) that carries dark mode and will diverge into the user's own style. **No XOPS names in the Nexus design system itself** (the prototypes keep the XOPS logo, see Built). XOPS stays frozen and light-only. Own doc set is intentionally progress.md only for now (no PLAN/DECISIONS yet).

## Built
- **System** — `design-systems/nexus/` (tokens `--nexus-*`, components, data), `public/nexus/`, `stories/nexus/`; legacy screens not copied. Sidebar has a generic logo slot (`ConnectedNavProvider logo`), empty in the system; the prototypes supply the XOPS mark from `app/work/nexus/layout.tsx` (assets `public/nexus/svg/prototype/`) — XOPS appears only there, until further notice.
- **Prototype twins (all dark, no toggle yet)** — `/work/nexus` (Overview), `/all-software`, `/data-health`, `/data-health/domain`, `/all-requests`; `app/work/nexus/layout.tsx` sets `data-theme="dark"` + `ConnectedNavProvider`. Old `/work/all-requests-dark` deleted.
- **Storybook** — own config `.storybook-nexus/` (`npm run storybook:nexus`, port 6007), Nexus stories/assets only, no portfolio globals; private XOPS Storybook narrowed to `stories/xops`. Chromatic project for Nexus not set up.
- **Docs site** — standalone app `nexus-docs/` (`npm run dev`, port 3100); target domain `nexus.edgarsanchez.design` via its own Vercel project (Root Directory `nexus-docs`, include files outside root). Shell + nav (`nexus-docs/lib/nav.ts`, placeholder item lists) + page templates built; **Color page = wireframe only** (`app/foundations/color/page.tsx`).
- **Master XOPS prototype** — `/work/xops` → Overview; shared Sidebar connects screens only inside `ConnectedNavProvider` (route layouts), embeds unaffected.

## Resume Context
### Nexus docs — Color page wireframe, 2026-11-05 — awaiting review
User has not yet reviewed the site or the Color wireframe. **Next:** user wants to work on the nav first (what to change was asked, unanswered), then fill Color: semantic first, then primitives; no dark pairs yet; swatch detail (name/hex/usage/copy) undecided.
- Nothing checked in a browser this session (typecheck + builds only).
- Old `.claude/skills/ds-docs-shared/README.md` still says docs at `/nexus` and code stays "xops" — outdated (docs are `nexus.edgarsanchez.design`, Nexus is its own copy).
- Not done: Vercel project/domain, Nexus Chromatic project, Nexus `built-components.md`/guidelines rule ("before changing a shared component's default, grep all consumers incl. embeds; make new behavior opt-in" — proposed, unconfirmed).

### XOPS logo in Nexus prototypes, 2026-11-05 — awaiting review
Sidebar logo slot (`ConnectedNavProvider logo`) is empty in the system; `app/work/nexus/layout.tsx` supplies the XOPS mark (light/dark, `public/nexus/svg/prototype/`). Nexus placeholder logos deleted. Not checked in a browser; the Nexus Sidebar story now shows no logo.
