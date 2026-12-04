# All Requests — progress

**PICK UP HERE:** keep tweaking the graph ("graph visual pass, session 3" below). Confirm the awaiting-review entries with the user as you go. Then, in order: homepage embed with GSAP entrance + scripted walkthrough; item views for the remaining runbooks.

Every "awaiting review" entry is unchecked by the user. Delete an entry once approved.

### All Requests — built this session, awaiting review
- **device table** — `DeviceTable.tsx` under Device Deployment/Recovery item logs: photo, Asset, Make, Model, Tracking # ("Pending..." until shipped), Warranty End (recovery only), Serial; devices per persona in `data/requests/devices.ts`, images in `public/xops/images/`, new `productImageSize` token (64px)
- **request list date header** — heading shows the date of the top request (Today/Yesterday/full date), "Load Older" adds 3 date groups, no pagination bar; `dateGroup` on list rows; `DateBar` extracted from the event log (now only the event log uses it)
- **requests data regen** — 400 requests over ~8 weeks, today mixed (no open at the top); ids renumbered in creation order after generation, so the hero is `dataset.scriptedRequestId` (was REQ-232), pinned 901–903 renumbered too
- **item row chevron** — right chevron on each item row in the request list
- **text trial** — graph labels + ITM codes at body-14; header request name body-14 with 4px gap under the id (keep or revert)
- **check on review** — event log date bars unchanged after the `DateBar` extraction; device photo shows (max-width fix); stale ids in PLAN.md 19 / Built list; picker now spans the data but still doesn't filter the list; older requests carry past-dated planned events (graph tooltip only)

### All Requests item drill-down (in progress)
Header and event log are built (`AllRequestsScreen.tsx` item branch, `RequestDetailHeader` `breadcrumb`/`showTiles`, `EventLog` `lockedLane`); the device table for Deployment/Recovery is built but awaiting review (above); every other runbook still shows nothing below the log.
**Undecided (ask before building):** stage stepper like the old screen (needs a stage name per runbook step; start with Device Deployment/Recovery) and a "Sidekick Management" actions panel (Step In for Employee, Resend Last Message) tied to the playable scenario; event log's first column still shows the lane name (redundant here — stage name, nothing, or keep); Deployment/Recovery Events checkboxes from the old design.
**Pressure test:** `/work/all-requests?stress=1` (and stories `FourteenItems`/`FourteenItemsNarrow`) swap in 14-lane data from `data/requests/stress.ts`.
**Open:** hover-intent delay on the graph; tooltip time format ("4:06 PM" vs Figma "4:06PM"); only a lane's first cross-lane trigger drawn; x is event order, not time; persona on the employee card is derived from department org; onboarding start dates predate request creation; in-progress events have no recorded start time (shown "-"); `Accordion` not yet used by `RequestListItem` (own drawer copy); trial values `--graph-*`, request-list 250ms.

### All Requests graph + list refinements, 2026-10-29 — awaiting review
Every item is a live trial; none has been checked in the browser. Decisions and reasoning are in `../gitgraph-case-study.md`.
- **request list + detail look** — list/detail 1px grey-100 border, 12px radius; heading no fill, 16px padding; scroll area grey-50 with an 8px gutter and centered 4px grey-400 scrollbar thumb; items flush, no dividers; top fade hidden
- **request item look** — ID/time 12px secondary, runbook name 14px primary with ellipsis + native title, default-size tag, 24px min gap, 12px padding, progress bar 6px (new `bar-height-6` token + `ProgressBar` `"6"`)
- **request item behavior** — expanding another request selects it; clicking an item selects its request; the open item row gets the selected surface (`selectedItemId` threaded screen → list → item)
- **expanded item rows** — top border only, 4px gap, rows 8px padded, 6px radius, 2px apart, `max-height` recalculated for four rows
- **lane colors** — no orange/green/red for lanes; new `chart-9` #4B5BD6 (Badge), `chart-10` #E0509A (Software), `chart-11` #6B7A99 (Payroll); event log shares the mapping; `?stress=1` and stories still use chart-1 to chart-7 by position
- **graph look** — min height 200px, lane line 1px, elbow stub/radius set by you on disk
- **flowing lens** — in-progress item lanes get a pointed lens (32px) sliding the last stretch (last dot → head), ease-out curve, 1s pass + 1s rest (remounts per cycle), grey-100, hidden under reduced motion; grey `surface-track` 2px stretch under it, colored line stops at the last finished dot
- **per-lane position** — a lane's events split the width evenly (event k of n at k/n) so the head's distance to the edge is that lane's remaining share; branches still land after their trigger; dots keep a one-margin minimum gap
- **names** — "US" dropped from request names ("VIP Onboarding", "Employee Offboarding"); PLAN 19 and the stories still say "US …"
- **check on review** — flow lens spill at both ends, tooltip/hover with the new x positions (REQ-901 to 903, `?stress=1`), trunk spacing, selected-item and expand-selects behavior, scrollbar centering, event-log dots after the color change
- **loose ends** — `RequestDetailHeader` still takes an unused `runbookName` prop; Hero.tsx import typo ("reçact") fixed

### All Requests trunk cleaning + graph polish, 2026-10-29 (session 2) — awaiting review
Rule and reasoning are in `../gitgraph-case-study.md` §4. All unchecked in the browser.
- **trunk events** — rule: a trunk event stays only if it triggers another lane or closes the request; dropped Start Date Set, Manager Notified, Manager Approval (VPN's own approval now waits on Request Created); runbook lanes untouched
- **closing steps** — Day-One Readiness / Exit Checklist Complete land after the last item event and complete only when every item has (`closing` flag, `runbooks.ts` + `generate.ts`)
- **Account Enabled** — now waits on Background Check Cleared only (receipt gates the device, not the account)
- **merge lines** — a pushed landing slides the departure along the lane instead of tilting, so merges stay parallel and don't cross
- **layout order** — a lane's trigger lane is laid out first (fixes a branch starting at x=0 in the stress view)
- **width reserve** — chains of lane-from-lane triggers add their climb to the reserve (stops branches running past the ITM codes in `?stress=1`)
- **head label box** — icon + label in one `headLabel` span: 4px/2px padding, blurred layer (1px blur, pill, `--graph-label-feather` 2px) behind it, no fill; `--graph-head-gap` 24px from the last dot
- **flowing lens** — now a stack of 6 SVG dash layers following the lane's whole path (trigger dot → branch → row → head), taper stepped; 1s pass / 1.5s rest
- **test list order** — executive-onboarding test requests lead the request list (temporary, in `AllRequestsScreen.tsx`)
- **check on review** — REQ-901 to 903 and `?stress=1`; closing steps stay planned while an item is stuck; merge slide looks right; lens taper/banding and speed on long lanes; head blur edge; positions after the event count changed
- **open** — scroll for the graph (fixed ITM codes, scrollable plot, open left; labels maybe centered in the last third) if the reserve squeezes crowded graphs; tooltip "Event 3 of 7" (Deferred)

### All Requests graph visual pass, 2026-10-29 (session 3) — awaiting review
Reasoning in `../gitgraph-case-study.md` §14–16. All unchecked in the browser; all in `OrchestrationGraph.tsx` / `.module.css`.
- **events** — diamonds (8px square turned 45°); hover indicator diamond; in-progress head gets a placeholder diamond (white, `text-disabled` outline) with a matching hover indicator
- **lines** — only events carry lane color; lines between events, branch/merge connectors and the stretch into a head are the 2px grey track; a complete lane's connectors and between-event line are `brand-300` (`CONNECTOR_COMPLETE`); trunk stays brand primary, now 2px
- **remaining track** — head remainder hidden (trunk's kept); each unfinished lane draws a predicted grey line along its row then rising to its own trunk landing (`remaining`; approximate, shifts when an exception resolves)
- **flow dash** — one flat dash with 35% fades at each end (stacked layers, linear ramp), 50% group opacity, brand primary, 1.5s pass + 1s rest; length 64px / weight 1.5px set by you on disk; connector/row split lets the dash still follow the whole lane
- **head badges** — pill container, 1px `border-subtle` outline on its own layer outside the blur, regular weight, in-progress label `text-secondary`; in-progress badges have no icon, 12px side padding, 8px clear of the diamond; exception/warning keep the icon, 12px both sides, head distance computed so the gap to the last diamond matches
- **badge focus** — hover fills the badge and hides its outline: exception/warning = Tag tint (replaces the hover diamond), in-progress = lane color at 35% (hover diamond kept)
- **tooltip** — in-progress event shows "Up Next" instead of a time (no recorded start)
- **removed** — `--graph-line-width`, exception/warning line classes, `pathAlert`
- **check on review** — dash fade smoothness and 50% over the track; predicted rising lines in `?stress=1` (clutter, collisions, less room before ITM codes); badge outline visible at `border-subtle`; head label start vs frontier; hover target for the whole badge (only nearest-by-x today); tooltip offset vs diamond corners
- **open** — rename In Progress to something the data supports (graph only so far); what the event log's hidden Up Next group is called now (§14); solid vs 35% lane fill; keep the hover diamond on in-progress; PLAN.md 19 still says 200 requests/REQ-232 and "US …" names

### All Requests homepage embed + animated walkthrough (after trunk cleaning)
Embed All Requests on the homepage (same live-embed approach as the software-observability hero), animate it in with GSAP, then a scripted walkthrough like the software one: auto-open the first Complete request → click into the next In-Progress request → open its Device Deployment item. Ask first: embed placement and framing, how the walkthrough is scripted (look requests up by status/runbook, never hardcode ids), hotspots or not.

### All Requests item views for the other runbooks (after the embed)
Design what each remaining runbook shows under its event log (Badge Access, Software Deployment, Mobile Line Assignment, Email, VPN, Payroll, Training, and the offboarding badge/license/mobile ones); ask per runbook, nothing is decided.

### All Requests parked
Stage stepper (re-evaluate; needs a stage name per runbook step), Sidekick Management panel (after the item views), Device Refresh = deploy + recovery runbook pair (not now), Filters, date range picker wired to filter the list, playable scenario.
