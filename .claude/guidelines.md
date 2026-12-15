# Guidelines — how to work

Loaded automatically by CLAUDE.md. Operating rules only: communication is in CLAUDE.md, design rules are in the `design` skill. Max 80 lines.

## Starting

The user opens with something like "sw case study, continue X section".
1. Find the project in CLAUDE.md's table. Read its `progress.md`, then only what mentions X: grep `PLAN.md`, `backlog.md` and `DECISIONS.md`, then read X's code. Before saying what's next, also read `PLAN.md`'s finish list and story order. Search only that project's folders: Nexus has copies with the same file names.
2. Reply with only the lines that apply: **Now** (where it stands), **Next**, **Needs you** (open decisions, with a recommendation; never one the docs already answer), **Watch out**. Recheck every saved question against what's visible before asking it, however it's worded.
3. Naming the task is the go-ahead for it. Start unless something needs the user. No task named → give the summary and ask.

Don't read whole plans, registries, `DECISIONS.md` or `archive/` by default.

## Working

- Before suggesting story or copy changes, read every section visible on the live page, in order, not just the neighbors. Notes can be wrong about what happened when.
- Do only what was asked. No unrequested refactors, audits or plan documents.
- Case study copy states only reasons and events the user gave. Anything inferred is marked as a question, never written in as fact.
- Unknown detail → ask; don't dig through Figma or unrelated code to guess it.
- Before changing any `.tsx`, `.css` or token file, read `.claude/skills/design/SKILL.md`. A hook blocks the edit otherwise. Edit those files with Edit/Write, never through the shell.
- Building several pieces toward one goal: check them together at the end.
- Before pushing to production, list every other page that would look different (shared components, styles and XOPS product screens) and ask about all of it at once.

## What gets saved

Save a detail only if the next session would go wrong without it and the code doesn't show it: a **decision**, something **open**, or a **trap**. Never how it was built, values, or session history.

| File | Holds |
|---|---|
| `progress.md` | Current work, one note per thread. Max 100 lines |
| `PLAN.md` | What's left to finish, and confirmed scope |
| `backlog.md` | Open items not being worked on |
| `DECISIONS.md` | Only what the user explicitly flags, in their voice, strategy only |

Save a user's note with what it refers to and what it means, not just their words. Unclear → ask right then, not next session. Name files by full path.

Write confirmed plan or scope decisions immediately; they exist nowhere else. Everything else waits for wrap-up.

## Wrap-up ("wrap up", "ready to clear")

1. List this session's visual changes and ask once whether anything looks wrong.
2. **Rewrite** the thread's note; never add a second one. Delete what the user approved. Unanswered items stay, marked unreviewed.
3. Update the finish list. Over 100 lines → trim before adding.
4. Reread the note as if new to it: could you start without asking what something means? Remove questions already answered.
5. Fix the cause of anything that went wrong this session (see Improving).
6. End with a short pick-up line in its own code block, e.g. `sw case study, continue the All Software table`, then "Ready to clear."

Never delete an open item without the user's OK.

## Improving

When the user corrects you, repeats themselves or asks why something went wrong, in any chat:
1. Find the cause: missing rule, unclear rule, bad note, or a rule you ignored.
2. Fix it right away in the file that owns it (communication → CLAUDE.md, process → here, design → `design` skill, facts → the project's docs). Reword or merge before adding. No stories.
3. Tell the user in one line what changed.

Rule ignored, or same mistake twice → more wording won't help. Propose an automatic check (hook).
