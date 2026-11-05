# Decisions so far — ds-docs pattern review

Dispositions are the user's. Rule applied on 2026-10-29: **Adopt everything observed in 4 of 5 systems or more.** Everything below 4/5 is open and decided in the next pass. Pattern sources: `foundations-primitives.md`, `intros.md`.

## Adopted (≥ 4/5)

### Foundations
- Foundations is its own top-level section, separate from Components (5/5)
- Core set: color, typography, spacing, motion, iconography (5/5)
- Layout/grid as a foundation (4/5)
- Design tokens explained on their own page (4/5)
- Accessibility as a first-class section (5/5)
- Content/voice as a foundation (4/5)

### Foundation page template
- Concept first, then rules, then role/usage table (5/5)
- "On this page" anchor index on every page (5/5)
- Principles named before rules (4/5)
- Roles/usage table mapping a role to a token or style (4/5)
- Values kept in a separate reference, not inline in prose (4/5)

### Motion foundation
- Dedicated motion page with principles (5/5)
- Easing documented by role with when-to-use (5/5)
- Duration scales with distance/element weight (5/5)
- Reduced-motion rule stated (5/5)
- Live "play" demos on the motion page (4/5)
- Named transition patterns (4/5)

### Intros
- Title followed by a one-line definition (4/5)
- Status/freshness signal in every page header (5/5)
- Getting started split by audience/role (5/5)
- Dedicated AI/agent onboarding page (4/5)

## Open — decide next pass
Everything below 4/5, including: elevation (2/5), density (1/5), illustration (1/5), interaction as a foundation (0/5), reduced-motion demo (0/5), two-tier motion docs (3/5), motion tokens (3/5), choreography (3/5), icon gallery (3/5), Do/Don't image pairs (3/5), tab shell per component (3/5), link row to design/source/demo (3/5), naming anatomy (2/5), plus the gaps list in `foundations-primitives.md` section E.

## Not yet researched
- System-level intro (home/about/principles pages) — under-sampled; needs 4–5 targeted reads.
- Material 3 and Apple HIG (Lens B) — launched then stopped; not run.
- Primitive layout components, then patterns — scope order agreed: foundations → primitive layout components → patterns.
