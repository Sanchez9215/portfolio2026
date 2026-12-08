# Software case study — progress

Current work only. Anything older or section-specific: `backlog.md`.

## Resume Context

### `software-observability` — finishing before it goes to production (PICK UP HERE, branch `software-1.3`)

**Story check fixes are applied and approved. Next, in order:**
1. What Shipped: bring the final prototype's frame into the What Shipped section itself (user, next session).
2. Delete all hidden sections except Next Steps, plus component files only they use. Ask for the go-ahead first (their answer implied yes, never said "delete"), and suggest committing before it. `AllSoftwareViewTabs` still uses the profile-issues map: check each file's users.
3. Push to production, replacing the current case study (check branches first: the XOPS link serves `xops-live`). Today's changes are uncommitted; include `OverviewRevisitEmbed.tsx` (untracked).

**Approved:** logo sizes; Overview Revisit animation ("good for now").

**Next iteration, after production:** improve Calculating Cost (no blue "Inactive" label); make copy more concise, page intro Impact points included.

**Open**
- Next Steps: hidden for now.
- Offered, unanswered: "Because we surfaced the requirement early, the team was ready when we picked it up." in Lifecycle Timeline Prototype 1.
- Asked whether "zero waste" and "optimized spend" overlap (Working Backwards); user said ok, kept.

**Trap:** flanking callout text stays 12px; the user tried 14px and had it undone.
**Loose ends:** "Cost-First Framing" / "Cost Breakdown" titles are agent wording; `work/nexus` copies untouched; registry not updated for new pieces until reviewed. `RowAnatomyMap.tsx` is hidden, not marked for deletion.
**Earlier:** Hero walkthrough need not open the shared product.
