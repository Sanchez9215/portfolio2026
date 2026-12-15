# Software case study — progress

Current work only. Anything older or section-specific: `backlog.md`.

## Resume Context

### `software-observability` — live; after-launch fixes (PICK UP HERE, branch `software-1.3`)

Launched 2026-12-08. Production is `master`: push `software-1.3`, then `git push origin software-1.3:master`. Only when the user asks.

**Next**
1. Calculating Cost: improve the section; no blue "Inactive" label.
2. Make copy more concise, the page intro's Impact points included.
3. Tooltips (`backlog.md`, "After production launch: tooltips").
4. Cleanup (offered, not yet asked for): unused old versions in `components/case-studies/software-observability/` (`InactiveLicenseDistributionHotspots`, `SoftwareProfileFinalHotspots`, `SoftwareProfileLegacyHotspots`, `LifecycleTimelineHotspots`, `AllSoftwareLegacyHotspots`, `GeneratingEventsContent`) and hidden pieces inside visible sections (`RowAnatomyMap`, `anatomyNotes`, `BridgeLens`, `PageCenterLine`, `ThresholdDropLine`); styles of deleted sections in the page's CSS module.

**Unreviewed:** What Shipped, the spacing between its text and the clickable prototype now inside the section.

**Open**
- Next Steps: hidden for now.
- Offered, unanswered: "Because we surfaced the requirement early, the team was ready when we picked it up." in Lifecycle Timeline Prototype 1.

**Traps**
- Flanking callout text stays 12px; the user tried 14px and had it undone.
- The new label weight and smaller page title belong to this case study only (set on its page). About and Data Health Monitor keep the old ones (user).

**Intro rewrite (unreviewed):** title, description (now visible), label "Software Observability" and "A New Revenue Line" body live in `introContent.ts` and the Impact section's matching step in `page.tsx`; intro title 32px semibold; section bodies grey 650 (were grey 50): check readability; no line under Company / Role / Timeline.

**Loose ends:** "Cost-First Framing" / "Cost Breakdown" titles are agent wording; `work/nexus` copies untouched; registry not updated for new pieces until reviewed.
**Earlier:** Hero walkthrough need not open the shared product.
