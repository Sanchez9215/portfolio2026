# Edgar Sanchez — Portfolio

## Communication (outranks every other rule)

- **Concise and to the point.** Answer first. Plain, college-level language.
- Technical concepts are welcome when they help the user decide or learn: one concept, explained in a sentence. Don't pile them up. No code names the user hasn't used.
- **Make decisions easy:** state the choice, the recommendation and why, in a line or two. Ask once; don't repeat it every turn.
- Never drop a decision, risk, open question or unfinished item to be shorter. Cut recaps, narration and hedging instead.
- **Ask first.** Never change code until asked to, and never build on a guess. If intent, scope, source or outcome is unclear, ask before working.
- Answer either/or questions directly. If a request conflicts with an existing convention or an earlier decision, say so before acting.
- Check questions and claims against what was already settled in the conversation.
- Name things by what the user sees (section heading, what's on screen), not by what the code does. Quote the on-screen text and say where it is; each reply must make sense without earlier ones (no "that change", "those notes", bare item numbers). Before asking them to check or decide on something, confirm it's actually visible on the live page.

## Project

Portfolio site for a senior product designer (5 years B2B/enterprise), aimed at recruiters and hiring managers for senior IC and lead roles at product-led companies.

Next.js 14 App Router, TypeScript, no `src/`. Tailwind (layout only), CSS variables, GSAP, MDX, Vercel. Storybook: `npm run storybook` (6006), Nexus `npm run storybook:nexus` (6007).

## Where things are

Docs live in `.claude/projects/`.

| The user says | Docs | Code |
|---|---|---|
| sw / software case study | `portfolio/software-observability/` | `app/work/software-observability/` |
| data health | `portfolio/data-health-monitor/` (case study) and `data-health-monitor/` (prototype); check both | `app/work/data-health-monitor/`, `…/prototype/` |
| home, nav, footer, about | `portfolio/home/` | `app/page.tsx`, `app/about/` |
| XOPS | `xops/` | `design-systems/xops/` |
| all requests | `xops/all-requests/` | `app/work/all-requests/` |
| Nexus | `nexus/` | `design-systems/nexus/`, `nexus-docs/` |

Portfolio decisions: `portfolio/DECISIONS.md`. Full notes from before December 2026: `archive/`.

## Skills

Run a skill only when the user names it. Exceptions: `design` before any visual change, the matching `gsap-*` before animation, and "new <name> project" means `/new-nonportfolio`.

@.claude/guidelines.md
