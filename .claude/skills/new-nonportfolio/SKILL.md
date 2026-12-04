---
name: new-nonportfolio
description: Scaffolds docs for a project that isn't a portfolio page, optionally with its own design system. Triggers on /new-nonportfolio or "new <name> project".
---

# New Non-Portfolio Project

1. Get the project name (kebab-case). If `.claude/projects/<name>/` exists, stop and ask.
2. Ask: its own design system (isolated tokens and components, like XOPS)? A `PLAN.md`? A `DECISIONS.md`? None is automatic.
3. Create `.claude/projects/<name>/progress.md` with a title and an empty `## Resume Context`.
4. If wanted, `PLAN.md`: goal and `## Finish list`. `DECISIONS.md`: copy the format section from `.claude/projects/xops/DECISIONS.md`.
5. If it has its own design system: code goes in `design-systems/<name>/`, and tokens are created only after foundations are audited. Add a column to the table in `.claude/skills/design/SKILL.md`.
6. Add the project to the table in `CLAUDE.md`.
7. Report and stop. Building is a separate ask.
