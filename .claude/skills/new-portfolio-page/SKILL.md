---
name: new-portfolio-page
description: Adds docs for a new page in the main portfolio site (case study, About, Resume). Uses the shared portfolio design system. Triggers on explicit /new-portfolio-page invocation.
---

# New Portfolio Page

1. Get the page name if not given. If `.claude/projects/portfolio/<page>/` exists, stop and ask.
2. Create `.claude/projects/portfolio/<page>/progress.md` with a title and an empty `## Resume Context`.
3. Ask whether a `PLAN.md` is wanted. If yes: one-paragraph goal and a `## Finish list`. Don't invent items.
4. Add the page to the table in `CLAUDE.md`.
5. Report and stop. Building the page is a separate ask.
