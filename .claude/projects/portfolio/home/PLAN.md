# Home, Nav, Footer, About — plan

_Merged in from the former standalone `portfolio-shell` doc set._

**Scope:**
- Home page — hero section, work-list/case-study-cards section
- Nav / menu
- Footer
- About page (folded in from the former standalone `about` project — see `progress.md`)

**Approach:** Home is being rebuilt from scratch. Old `HeroWithCanvas`/`HeroSection`/`BounceCanvas` are left in the codebase, unused, as reference rather than deleted. New `Hero.tsx` built from Figma (node 214:7415, "Portfolio Cleaning" file).

**Hero rebuild (confirmed scope).** Figma "Portfolio Review" node 724:11, built section by section: left column → right column → prototype section (tab row that grows as more prototypes are added; one prototype for now) → Nav last → small screens at the end. The hero says what the user wants to be hired for. V1 and early-stage work is a strength, not the identity; the user stays open to technical and operations products.

**Finish list (Home).** (1) Work rows are rewritten; left: check all four on the page, then carry each row's copy to its case study intro (Session Replay and Path Analysis have no case study pages yet). Optional: live prototype in the Data Health Monitor case study page, expand button on its Home embed. (2) Hero: disable the prototype's side nav, resolve the tab border, RESUME link. (3) Nav. (4) Small screens, last. (5) Decide the old Button's remaining uses (About, live-embed banner, Nav MENU) against `MonoButton`. (6) Registry entries for `MonoButton`, `HeadingGroup`, `CaseStudyMeta`, `CaseStudyImpact` after approval.

**Next session (confirmed, 2026-12-15).** (1) Make Home and the case study mobile friendly (this is the small-screens step; every case study page). (2) Bring in the resume (the hero's Resume button gets its link and comes back, Work returns to secondary, delete the temporary `.actions` rule; a PDF in `public/` (user's choice; recommended over Google Drive), opened in a new tab through `MonoButton`'s `external` link so visitors read it in the browser viewer and can download it; the user supplies the file). Nav small screens are part of (1): the nav's 128px sides drop to 16px at 785px and below for now.

**Type cleanup (confirmed direction).** The new `headline-*` token set replaces the `display-*` steps over time; case study titles move into `headline-lg` (48px). Label tokens are the mono (Geist Mono) set.

**Work section — one entry-point row per case study.** `WorkCaseStudyRow` (originally built SW-Obs-only, Figma node 641:7270 for layout only) is now content-driven — takes a `CaseStudyIntro` object plus a `visual` render prop, so every case study reuses the same row rather than a bespoke build per entry. Order on Home: Software Observability, Data Health Monitor, Session Replay, Path Analysis (Request Stepper / GitGraph optional, not started). Each row's visual is either a real live embed (SW Obs, DHM) or a real recorded video (Session Replay, Path Analysis) — no static screenshots. See `progress.md`'s Home Resume Context for the current build state and what's still unverified.

**Shared design-system work done in service of this rebuild** (not shell-specific, but triggered by it): the global `Button` component was fully rebuilt to mirror XOPS's token/variant structure (see `components/built-components.md`'s `button` entry for current state) — this affects every portfolio page that uses `Button`, not just the shell.
