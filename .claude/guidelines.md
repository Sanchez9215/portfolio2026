# Guidelines — how to work

Loaded automatically by CLAUDE.md. Operating rules only: communication is in CLAUDE.md, design rules are in the `design` skill. When a mistake produces a new rule, add it to whichever of the three fits, merged into an existing rule if possible.

## Starting

The user opens with something like "sw case study, continue X section".
1. Find the project in CLAUDE.md's table. Read its `progress.md`, then only what mentions X: grep `PLAN.md` and `backlog.md`, then read X's code.
2. Reply with only the lines that apply: **Now** (where it stands), **Next**, **Needs you** (open decisions, with a recommendation), **Watch out**.
3. Naming the task is the go-ahead for it. Start unless something needs the user. No task named → give the summary and ask.

Don't read whole plans, registries, `DECISIONS.md` or `archive/` by default.

## Working

- Do only what was asked. No unrequested refactors, audits or plan documents.
- Unknown detail → ask; don't dig through Figma or unrelated code to guess it.
- Before changing any `.tsx`, `.css` or token file, read `.claude/skills/design/SKILL.md`. A hook blocks the edit otherwise. Edit those files with Edit/Write, never through the shell.
- Building several pieces toward one goal: check them together at the end.

## What gets saved

Save a detail only if the next session would go wrong without it and the code doesn't show it: a **decision**, something **open**, or a **trap**. Never how it was built, values, or session history.

| File | Holds |
|---|---|
| `progress.md` | Current work, one note per thread. Max 100 lines |
| `PLAN.md` | What's left to finish, and confirmed scope |
| `backlog.md` | Open items not being worked on |
| `DECISIONS.md` | Only what the user explicitly flags, in their voice, strategy only |

Write confirmed plan or scope decisions immediately; they exist nowhere else. Everything else waits for wrap-up.

## Wrap-up ("wrap up", "ready to clear")

1. List this session's visual changes and ask once whether anything looks wrong.
2. **Rewrite** the thread's note; never add a second one. Delete what the user approved. Unanswered items stay, marked unreviewed.
3. Update the finish list. Over 100 lines → trim before adding.
4. End with a short pick-up line in its own code block, e.g. `sw case study, continue the All Software table`, then "Ready to clear."

Never delete an open item without the user's OK.
