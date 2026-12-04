# Home, Nav, Footer, About — progress

### Home — Deferred (Roadmap)
- `CaseStudyCursor.tsx` (global custom cursor on hover, keyed to `[data-case-study-card]`) no longer triggers on Home once `WorkCaseStudyRow` lands (doesn't carry that attribute) — not wired up, not asked for; flagged for a decision, not fixed.
- Old `CaseStudyCard.tsx`/`CaseStudyCard.module.css` orphaned once `WorkCaseStudyRow` lands (zero consumers) — kept per "don't delete without confirming," fate undecided.
- `outline`/`link` Button variants — type/class scaffolded, no Figma-sourced colors yet.
- Button hover-slide active state not yet built.
- Primary button has no designed focus state — default outline suppressed (`.primary:focus { outline: none }`) as a placeholder until real focus styling is designed.

### Home — Resume Context
- **`WorkCaseStudyRow` for all 4 case studies, video/live embeds (blind).** Open: corner rounding (flush bottom for SW Obs only), DHM embed height/crop, video fit + autoplay timing, impact-row alignment at ≤620px. DHM prototype now at `/work/data-health-monitor/prototype`; branch `sw-observability-rewrite` was renamed `wip`.
- **Tooltip + CompanyLogo.** User feedback not acted on: "the logos need individual tweaking they can all have the same height it doesn't feel balanced" — get per-logo heights and pass `height` in each `introContent.ts`.
- **Live-embed banner + fullscreen expand.** Open: visual pass on the four expand/collapse fixes; older `[embed-expand]` console logs not stripped; ghost-button hover background still open (`built-components.md` `button`).
- **Home responsiveness.** Open: visual check of all tiers incl. button widths, then Hero subline/label, then Nav / `.cs-grid` / case study page.

### Nav / Menu
- `Nav.tsx` — header/logo stays visible; the expand/collapse menu button is currently hidden (`{false && ...}`, "not ready for launch"). Its two states are both mapped to `secondary` variant as a compile-safe placeholder (dead code, not visually relevant until the menu itself is rebuilt).
- No rebuild started yet.

### Footer
- Not yet built/started.

### About — Deferred (Roadmap)
_none yet_

### About — Resume Context
- **new-components-pending-review** — Three components were built new for this page without a Figma source (creative-freedom mandate, flagged for user review): `QuoteMarquee`, `NumberCard`, `SnapshotGallery` — all in `components/about/`, each marked "⚑ NEW COMPONENT (pending review)" in its file header and listed in `components/built-components.md`. User to decide whether to keep/adjust/integrate.
- **first-version-awaiting-visual-review** — Page built as an establish-first draft per user direction ("build and establish, then I will revise"). Content sourced from Figma nodes 476-1477/1302/1265/1373/1339/1427/1408 (content only; styles deliberately ignored). Quote excerpts were condensed from full LinkedIn recommendations — full originals live in Figma node 476-1477.
- **About's button usage** — `app/about/page.tsx` uses `Button variant="outline"` (LinkedIn CTA), which has no colors yet (see Home's Deferred above) — renders unstyled until `outline` is built.
