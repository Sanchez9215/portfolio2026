# Git Graph (All Requests Orchestration Graph) — Case Study Decision Log

**Intent:** Running log of the decisions made while refining the All Requests orchestration graph and its request list, with the reasoning, written to be lifted into the case study. Entries are marked **Kept**, **Trial** (built, awaiting review), **Reverted**, or **Open**. Nothing here is a Built-list entry — all UI below is unreviewed in the browser.

Sections 1–5 are from the 2026-10-29 session (the graph and list refinements). Sections 6–13 come from the earlier sessions that built the request list, its status model, the graph's exception and warning states and the item drill-down's device table, added for the hiring-manager read: how the problem was modeled, how claims were checked, and where judgment and restraint were applied. Companion to `PLAN.md` → "All Requests orchestration graph — case-study material".

---

## 1. Color: identity versus status

**Question:** Do the lanes need color at all?

**Analysis:** Color was doing three jobs — telling lanes apart, following a line through a crossing, linking graph dots to event-log dots. Only the last depended on color; the head label, ITM code, row position and hover tooltip already identify a lane, and hover-dimming already follows a line. Lane colors also competed with the status colors (red, amber, blue).

**Decisions**
- Red and amber are reserved for issues (exception, warning). Lane identity may not use orange, green or red. **Kept.**
- Rather than reusing repeated colors, the chart palette grew by three non-warm, non-green hues (`chart-9` indigo, `chart-10` rose, `chart-11` slate) so an 8-lane request still has distinct lanes. Badge, Software and Payroll moved onto them. The event log shares the mapping, so its dots changed too. **Kept.**
- Tried every lane line in brand blue. **Reverted:** the line is the biggest colored element, so 8px dots in other colors stopped reading as part of it and every lane looked the same. Lesson: a lane's line and its dots must agree.
- Not chosen yet, kept as options: neutral lanes with color only on focus, domain icons as the identity channel, graph-to-log cross-highlighting. **Open.**

## 2. Motion as status

**Decision (revised in §15):** An in-progress item lane gets a pointed, lens-shaped streak that slides along its last stretch (last finished dot to the head). Stuck (exception, warning), finished and unstarted lanes stay still, so motion means "alive" and stillness means "stuck or done" — status carried without color. **Trial.**

**Reasoning and constraints**
- Cost scales with in-progress lanes in the one selected request (1–8, 14 in the stress view), not with request volume. The graph is never drawn for the thousands in the list.
- The streak moves with a `transform` only, in its own SVG layer, so it stays off the paint path of the static lines. No glow or gradient stroke.
- Under `prefers-reduced-motion` it is hidden. Chromatic pauses CSS animations, so snapshots are stable.

**Shape and feel (user-tuned)**
- Started as a plain dash, became a lens tapering to a point at both ends ("spear-like"), 32px long, 2px at its thickest, grey-100.
- Fast off the start, slowing into the head (a custom ease-out curve), one pass per second, then a one-second rest before the next. CSS cannot put a gap between loops while keeping the length a variable, so the graph remounts the streak once per cycle.

**Decision:** The stretch the streak runs on is a grey track — the same grey and weight as an unstarted lane's track — and the lane's colored line stops at the last finished dot. **Trial.**

## 3. Does position mislead?

**Finding:** A head's distance from the right edge looked like "almost done" but encoded where its event falls in the request's whole event order (planned events included), not progress and not time. The leftover grey track made it read like a progress bar. Already on the open list as "x is event order, not time".

**Decision:** Make position honest per lane: a lane's events (planned ones included) split the width evenly, so event k of n sits k/n along and the head's distance to the edge is that lane's remaining share. Dots keep a minimum gap, and a branch still has to start after the event that triggered it. **Trial.**

**Known costs:** a late-triggered lane can start right of where its progress would put it; events that happen at the same time no longer line up across lanes, so "right after" is harder to read.

**Alternatives considered:** write "3 of 7" in the head label or tooltip; fade the track after the head; leave it, since the status icon and the header's "x/y Items Complete" already carry progress.

## 4. Trunk events — expert review (no decision yet)

**Finding:** The trunk is a fixed list per request type (11 onboarding events, 5 offboarding), the same whatever the items are. Several events nothing depends on, so they imply causality that is not there.

**Principle proposed:** a trunk event must start the request, gate or fan out work, wait on a person, or close it out. Attribute changes and FYI notifications do not belong.

**Rule (confirmed):** a trunk event stays only if it triggers another lane, or if it closes out the request. Everything else is a field or an FYI and goes. The rule applies to the trunk only; runbook lanes keep their in-lane steps, since order inside a lane is implicit and those steps are the lane's progress. A literal "remove anything that triggers nothing" was tested first and rejected: it would delete the closing events (Day-One Readiness, Exit Checklist Complete, each runbook's final "Complete"), which item status and the merge back into the trunk depend on.

**Decisions**
- Dropped "Start Date Set" (a field, same moment as Hire Confirmed, nothing depended on it) and "Manager Notified" (an FYI, nothing waits on it). **Trial.**
- "Day-One Readiness" and "Exit Checklist Complete" are closing steps: they land after the last item event and complete only when every item has. **Trial.**
- "Manager Approval" removed from the trunk: it only gated VPN Access (executive onboarding), which already has its own manager approval step, now triggered by Request Created. An approval appears only where it serves a function. **Trial.**
- "Account Enabled" waiting on employee receipt was reality-checked and doubted: receipt gates enrolling the device, not the account; screening is the real gate and the start date is a time. Account Enabled now waits on screening only. **Trial.**

## 5. Request list and detail refinements

All trial values, tuned live with the user. Grouped by intent.

- **Calmer containers:** the list and the detail pane share a white surface, a 1px grey-100 border and a 12px radius; the list heading lost its own background (16px padding, divider kept). The scroll area is grey-50 with a custom 8px scrollbar gutter holding a centered 4px thumb.
- **Easier to scan:** request items drop the divider between them and sit 2px apart. ID and time are small and secondary (12px); the runbook name is the primary line (14px). The tag stays the default size. The name and tag keep at least 24px between them and the name ellipsizes with its full text in a native tooltip. A faster custom tooltip was offered, not chosen.
- **Quieter selection:** a selected request keeps the selected surface and loses its brand border. An opened item row gets the same selected surface (a stronger blue was tried and reverted).
- **Expanded items:** only a top border remains on the list, with a 4px gap below it; rows are 8px padded, 6px rounded, 2px apart, no dividers. The progress bar is 6px (a new `bar-height-6` token).
- **Behavior:** expanding any request other than the selected one selects it, and clicking an item selects its request, so two requests can never both look "open". The selected request can still be folded by hand.
- **Naming:** "US" dropped from request names ("VIP Onboarding", "Employee Offboarding").

## 6. Rebuilding a screen from a PDF, strictly inside the design system

**Constraint:** the original screen only existed as a PDF, plus a Figma node per piece. So it was rebuilt component by component, starting with the request list, rather than guessed whole.

**Decisions**
- Reuse first. Every layer is checked against the component registry and the token files before anything is built, and a new component is only built where nothing fits. The pre-build checklist (layers, reused components, token bindings, anything unresolved) is output and confirmed before any code.
- Where the design file used arbitrary colors, they are mapped to the nearest existing token and shown for approval. Where the file and the tokens disagree, the tokens win.
- Where a new piece diverges from an existing component, the choice is put to the owner as a neutral comparison, not a pre-baked proposal. Two examples: Tag needed a 12px size (decision: add `size="small"` to Tag, not a second tag) and the progress caption (decision: compose it in the request item and keep `ProgressBar` a pure bar, because it is shared and item-count wording shouldn't travel with it).
- The progress bar width follows the registry (164px). The mismatch was first flagged but not fixed; the owner's instruction was to match, so it was fixed.
- Only the request list scrolls. The shell is locked to the viewport so the header and sidebar stay put, like a real operations tool.

## 7. Modeling requests like an ITSM expert

**Decision:** A request (REQ) is a parent made of items (ITM), each running one runbook. Statuses are derived, never stored: five item statuses (open, in-progress, warning, exception, complete) and six parent statuses (Open, In-Progress, Suspended, Closed-Complete, Closed-Incomplete, Closed-Canceled).

**The hard question: should a failing child change the parent?** Two models were weighed.
- **Parent follows the lifecycle:** it says where the request is.
- **Parent reflects the worst child:** it says how healthy it is. Red would be alarming while other work is still moving, and would mix a final state with a fixable one.
- A thought experiment settled it: one item in exception, the rest fine or running. Under the first model the tag misleads once everything else finishes and nothing is moving; under the second it cries failure too early.

**Resolution (provisional, to be pressure tested):**
- While other items are active, the parent stays In-Progress.
- Suspended is set by the system, for example an SLA nearing breach or an employee confirmation outstanding, and also when only an exception remains.
- A parent cannot close complete while any item holds an unresolved exception or warning.
- Warnings don't suspend the parent.
- Closed-Incomplete and Closed-Canceled are explicit outcomes passed in, not derived.
- The tag answers "where is this request"; a separate badge answers "does something need attention".

## 8. Checking claims instead of asserting them

**What happened:** status-color advice was first justified by appeal to ServiceNow and Carbon conventions. The owner asked how they could believe it. The honest answer was that nothing had been checked.

**Decisions**
- The official ServiceNow docs were opened and read. That confirmed only the state mapping (open, work in progress and pending items map to In Progress on the parent; the closed states map to Closed).
- The rollup order (incomplete beats complete) is from community posts, not official, and how a child issue affects an open parent is not documented at all. That was reclassified as a product decision for the designer, not a ServiceNow rule.
- Going forward each claim is labeled as sourced, community or inference, and the colors stayed the designer's own judgment.
- ServiceNow's separate Closed-Skipped state was noted and left open, since Closed-Canceled may already cover it.

## 9. Status language and attention without alarm

**Decisions**
- **Status colors:** red for Closed-Incomplete (finished without completing), the existing yellow for Suspended, grey for Closed-Canceled, and green for Closed-Complete, kept at the existing quiet tint so a finished request doesn't pull the eye from ones needing attention. Open is a light neutral fill and In-Progress is blue. Open and Canceled were later separated with a lighter Open tint so they don't look alike.
- **Accessibility:** the blue tag's text uses the step nearest the brand blue that passes AA on its tint, not a darker default.
- **Item icons:** the status icon uses the same track color as the progress bar, and in-progress is a half-filled ring (half full, clockwise from the top), so the icon and the bar read as one system.
- **Inline SVG, not images:** the icons are drawn in code with token colors instead of image files. A designer-supplied warning glyph that would have overwritten an existing single-color one used by other screens was kept separate, so nothing else in the system changed by accident.
- **The collapsed-list problem:** an exception on an item is invisible while the list is folded. Decision: always show a small count badge for exceptions and warnings on the progress bar row, so the collapsed row tells you what's inside. It is built by extending `Tag` with an icon slot on every variant (not a new component), with a new 12px icon size token and the existing danger and warning colors. A tint-less version was previewed and left as an open choice.

## 10. Designing the failure states on the graph

**Decision:** An exception lane and a warning lane share one mechanic: the lane draws in its color up to its last finished dot, then runs to a head on the problem event with the status icon, and it never merges back into the trunk, so a stalled lane reads as unfinished.

**Choices inside it**
- The line into the icon is a light red (exception) or amber (warning), and the line after the head label stays grey. The head label turns dark red or dark amber. The color marks where the problem is, not the untouched remainder.
- The lane's ITM code stays grey, and the trunk shows nothing extra when the parent is Suspended. Only the lane carries the failure, so the trunk stays calm.
- The line tint started as the exception tag's own background, then went up two steps to a stronger red when it read too faint. It was darkened on that line only, not by changing the shared token, so no other exception tag changed.
- A lane whose first event is the exception, with no finished dot before it, had to be handled as its own case: the whole line into the icon takes the exception tint. It was found by looking at the real scripted request, not by assumption.
- Each branch and merge now has a matching second elbow where it enters its lane, mirroring the exit: a flat stub, a rounded corner, a straight diagonal, a mirrored corner, a flat stub. Entering and leaving a lane use one shape.

## 11. Deferring the hard layout problem on purpose

**Problem:** branches fanning out from the same area overlap and cross (a green branch running through a purple and an orange one).

**Options weighed**
- **Equal split** (each branch exactly midway between its neighbors). It looks best, but it always redistributes. Costs: lines get steeper or the graph wider, dots drift away from true event order, and one lane changing shifts every other lane ("the graph breathes"). It fails when many branches share a fixed width, only works for same-direction fans, and fights the existing dot-versus-line nudge.
- **Minimum gap** (move a line only when it would be too close to a neighbor). Most states stay exactly where the data puts them and only a collision pushes anything. The trade-off is that a branch won't always sit exactly midway.

**Recommendation:** minimum gap, ordering branches so they never cross (deepest lane leftmost), with the gap equal to the dot margin already in use, so no new value. Merge lines would follow the same rule.

**Scalability judgment:** the compute is trivial (pairwise comparisons over 4–5 lanes). The real limits are width (past roughly 8 to 10 lanes, the reserved room squeezes the real events) and readability (ten parallel branches read as a bundle, which no algorithm fixes). The fixes at that scale are product choices, not tweaks: collapse finished lanes into one summary merge, cap visible lanes with a "+N more", or stagger starts into rows.

**Decision:** park it. The graph gets built, then deliberately broken with requests of 4 to 15 items to see where it fails, and only then fixed. The state work (exception, warning) goes first because it's easier to design on a layout that already behaves. Already known and parked: merge lines skip the overlap check, merge landings can stack on trunk dots, a branch can start slightly off a trigger dot that was nudged, and merge dots have no tooltip.

## 12. Restraint: what not to add

- **Status-count chips** ("1 exception, 2 complete") above the graph were dropped. The graph's icons and the header's parent tag already carry that, so chips would repeat it. They only earn a place if they filter or jump to a lane, which is more interaction to build and polish. The real gap was the collapsed request list, so the exception and warning badge on the progress bar was built instead, and chips moved to the revisit list.
- **Tokens only from real recurrence, and never hardcoded.** A requested 20px padding had no token, so a `spacing-20` step was added (the nearest existing step was offered as the alternative). A requested 1px gap between requests would have needed a new `spacing-1`, but the table's own pattern, a divider on each item's bottom edge, gave the same look with no new token and was chosen. The principle: a token should name its purpose, and a border-width token should never drive a gap.
- **Reuse an existing interaction, not a new effect.** Asked for a shadow under the list header "like the final tables", the real reference turned out to be the table's side fade that appears when columns overflow. A vertical, top-only version of that fade was built (32px, scroll-triggered, brand-50 to start and a grey to be chosen) instead of inventing a shadow token.
- **Ambiguity is asked, not guessed.** When a request pointed at something that did not exist in the system (a shadow on the table header, a 20px or 1px spacing step), the answer was to say so and offer options before any change, even for a one-line edit.

## 13. The item drill-down: realistic data, one source of truth

**Decision:** Clicking an item opens a drill-down (breadcrumb, runbook name, that item's own event log). For Device Deployment and Device Recovery items it adds a device table: what is being sent out, or what is expected back. Other runbooks show nothing below the log yet, and the stage stepper and a Sidekick Management actions panel were deferred.

**Choices that matter**
- **Devices follow the employee's persona.** Executives get a MacBook Pro, Sales a MacBook Air, Engineers a Lenovo ThinkPad, Knowledge Workers a Dell Latitude. A designer persona was declined as unnecessary. The persona already came from the department's org, so no new roster field was invented.
- **Believable, not random.** Each device is derived from the employee's id and persona, so the same employee always has the same device and nothing is drawn from the shared random stream, which would have changed the other 400 requests. Purchase years differ by purpose: a deployed device is bought this year, a recovered one 2022 to 2024, with a three-year warranty.
- **Data has to match the picture.** While only two laptop photos existed, the proposal was to give every persona an Apple device, because "Lenovo ThinkPad" beside a MacBook photo would read as a bug to a reviewer. All four photos were then supplied, so the data and images now agree.
- **No status column, on purpose.** A shipment status (awaiting stock, in transit, delivered) was proposed from the ITSM view that asset state lives on the asset record and the shipment on the fulfillment task. The design file had no status column and the event log already tells that story, so the column was dropped to avoid a second source of truth.
- **Derived from the log, not stored.** Tracking # shows "Pending" until the shipment event has actually happened (the number being issued for a deployment, the return kit shipping for a recovery). The table can never disagree with the log.
- **Reuse over a one-off.** The Figma mock was a custom table, but the existing `Table` component (sortable columns, no chrome, inside a `Card` in its own `Section`) was used. Recovery adds one column, Warranty End.
- **A token for a new kind of thing.** The 64px device photo cell got its own product-image-size token instead of borrowing the 60px logo tile, because a product shot isn't a logo.
- **Naming without collisions.** Headings are "Device Being Deployed" and "Device Expected Back". The word "items" was avoided because it already means the ITM lanes.
- **Scoped out.** A device Refresh is really two runbooks (deploy plus recover). It was parked, not folded in.

## 14. "In progress" is really "next": claiming only what the data knows

**Finding:** the graph's tooltip on an in-progress event showed a timestamp, but nothing records when that step started. The generator marks a started lane's first unfinished event as in-progress, so what it really identifies is the lane's next step, which may be running or may be waiting on a carrier, an approval or the employee. A time beside it implied a start we cannot know. The event log already followed the right rule (only finished events carry a time; in-progress shows "-").

**Decision (trial):** the tooltip says "Up Next" in place of the time. The event has its own marker, a white diamond with a disabled-color outline (the status icon was dropped for in-progress lanes), and its hover indicator matches. Stuck lanes keep their icon. **Trial.**

**Consequence, two kinds of "next":** the event log's Up Next group (built, switched off) lists each lane's first *planned* event, which is the step after the in-progress one. So with the graph calling the frontier "Up Next", the log's group would really be "after next". **Open:** name that group differently when it returns ("Then", "Later") or fold it away, and decide whether the status itself should be renamed from In Progress to something the data can support across the list, tags and log.

**Principle:** label a state with what the data can support, not what the interface implies. A scheduled time is a plan, not a record, and a status that cannot tell running from waiting should not claim to.

## 15. Only the events carry color; lines are the track

**Decision (trial):** lane color moved off every line and onto the events alone. The line between events, the branch and merge connectors, and the stretch into a head are all the one grey track, so a lane reads as a path with colored stops. Events became diamonds, so they read as stops and not as points on a line. A finished lane's connectors and between-event line step up to a light brand blue (`brand-300`); the trunk stays brand primary. The first look had the lane's colored line thinner than the track under it, because the two used different widths; every line now shares the track's weight.

**Remaining track:** an unfinished lane no longer ends in a straight grey run. It draws a predicted line along its row and up to its own trunk landing, so the graph shows how the lane will end. It is a prediction by event order: landings are placed as if the unfinished lanes finish in lane order, and resolving an exception adds an event and shifts it. A stuck lane's prediction is the least reliable.

**The dash, revised (supersedes the lens in §2):** the flowing streak is now a flat dash with a 35% fade at each end (Figma's own gradient stops), brand primary at half opacity. An SVG stroke cannot take a gradient along a curved path, so the fade is a stack of translucent dashes of stepped lengths with opacities set to ramp linearly; more layers make it smoother at the cost of more animated paths per lane.

**Method note:** one line width was misread twice (the code said 2px, the file had changed to 1px) before the screenshot showed the real cause. Checking the file state, not memory, settled it.

## 16. Badges: the container is the focus

**Decision (trial):** the head badge is a pill with a quiet outline on its own layer outside the blur (a border on the box itself sits under the blur layer and disappears). On hover the badge takes the focus itself: exception and warning badges fill with their Tag's tint and stand in for the event diamond, in-progress badges fill with their lane's color, and the outline hides while focused. Status is carried by the badge, so a stuck lane's color is the same one its Tag uses in the list and the header.

**Choices inside it**
- The status icon stays only on exception and warning lanes. In-progress lanes lost it because the moving dash already says "alive"; that left the head with nothing to hover, so the in-progress event gets a placeholder diamond (white with a disabled outline).
- Spacing is by glyph: badges without an icon get 12px side padding so the text clears the pill's curved ends; badges with an icon get the same on both sides. A stuck lane's head sits the same clear gap from the last diamond as an in-progress one, derived from the dot size, outline and padding so it holds if any change.
- Labels are regular weight; in-progress labels use secondary text, stuck labels keep their status text color.
- The tooltip for an in-progress event says "Up Next" and shows no time (§14).

**Open:** whether the whole badge should be a hover target (today the nearest point by x wins), whether in-progress keeps the hover diamond beside the fill, solid versus 35% lane fill, and the lane's remaining-track clutter in the 14-item stress view.

## 17. Dotted means "not yet": the track still to come

**Decision (trial):** the predicted rest of every unfinished lane (along its row, then up to its trunk landing) and the trunk's grey remainder are dotted, a 2px dash with a 4px gap. Everything that has happened stays solid. The stretch under the flowing dash and a stuck lane's line into its head stay solid too, since they are the present, not the future.

**Reasoning:** the prediction (§15) already said "this is where it would go"; the line style now says it too. A solid line asserts a fact, a dotted one a plan. Dotted-lighter was chosen over a longer dash so the predicted lines recede and don't clutter the 14-item stress view.

## 18. Focus belongs to the lane, not the head

**Decision (trial):** a head badge's fill (the Tag tint on stuck lanes, the lane color on in-progress ones) shows whenever its lane is focused, not only when the pointer is on the badge itself. Supersedes the head-hover rule in §16.

**Reasoning:** the graph already treats the lane as the unit of focus (other lanes dim). A badge that lit up only under the pointer made the lane look half-focused.

## 19. A stuck lane ends on a status diamond

**Decision (trial):** an exception or warning lane's last event is a solid red or yellow diamond, like every other event, instead of the badge's icon standing in for it. The badge starts after the diamond, the same 24px clear gap an in-progress lane uses, and keeps its status icon. The fill on focus stays. Hovering the diamond gets the same ringed indicator as any event, in the status color. *(Assumed, not confirmed: the hover indicator.)*

**Reasoning:** every lane now reads the same way: events are diamonds, the head is a diamond plus a badge, and only the diamond's fill says what state it is in (outlined white for "next", red or yellow for stuck). It also removed a special case in the spacing code, since stuck and in-progress heads now share one distance.

**Process note:** the status icon was dropped from the badge while making this change, which was not asked for. It was put back. Related rule below (§23).

## 20. The head's blur stays, its soft edge goes

**Decision (trial):** the background blur inside the head badge is kept, but the feathered fade-out past the pill's edge is removed. The blur is now exactly the pill's size with a hard edge.

**Reasoning:** the blur is what keeps the dotted line from competing with the label text; the soft halo around it read as a smudge. A hard edge keeps the job and drops the artifact.

## 21. Backgrounds tried behind the graph, and dropped

**Tried, in order:** the software profile's Opportunity-card blob surface (held still, with an opacity control for legibility, tuned 0.5, 0.25, 0.2, 0.1); then a solid grey-100; then grey-50; then no background. The 12px radius was removed with the background; the 32px padding stayed.

**Reasoning:** the aim was to give the graph a surface of its own inside the detail pane. Colored blobs under thin grey lines and small badges cost legibility at every opacity that was still visible, and a flat grey panel competed with the pane's own grey-50 scroll areas elsewhere. The graph reads best open on the page, with padding giving it room. The shared blob surface kept two small additive options (blob opacity, still or spinning); nothing uses them yet.

## 22. Event log and tooltip alignment

**Event log dots (trial):** the log's dots became the same 45° diamond as the graph's events, so the two views share one mark. They still take their lane color; the graph's white "next" and red/yellow stuck variants have not been carried over (open).

**Issue tooltip, tried and removed:** a status icon beside the event title and a danger/warning tint on the whole panel were each tried and taken out again. Left as a plain tooltip for now.

**Tooltip swatch becomes a bar (trial):** from the Figma tooltip frame (node 1404:3533). The 12px square swatch is replaced by a 4px-wide pill bar in the lane/category color, in both tooltip variants (event and chart-category). In the event tooltip the bar runs the full height of the text block; in the category tooltip it is one line tall (20px, the body-14 line height, assumed). Gap and padding unchanged. Figma's greys were not copied; the tokens won again.

**Token reasoning:** the bar needs a width, and a width is not a spacing. XOPS names sizes after what they size (`legendSwatchSize`, `logoTileSize`, `barHeight`), so the new primitive is `swatchBarWidth.default = 4px`. A general width scale was considered and declined: there is no semantic layer over spacing or radius either, and one entry with no second consumer does not justify a scale. Revisit if another bar-width appears.

## 23. How the work is being run

- **An instruction changes only what it names.** Two changes slipped extra edits in (the badge icon dropped with the diamond change; a tint and icon added to the tooltip). Both were reverted. The rule already existed in `guidelines.md`; the lesson is adherence, not a missing rule: anything an instruction displaces or implies is asked as a short question first.
- **Trial values are tuned live.** Opacity went 0.5 to 0.1 in a handful of one-line steps by eye. Where an instruction was ambiguous ("reduce opacity by .25" from 0.25, "make 25%") the value was asked before writing.
- **Structured design data, not screenshots,** was the source for the tooltip change.
- Every item in §17–22 is unreviewed in the browser.

## 24. Loading is a wait problem; the entrance is a gift

**Question:** would this graph hold up at Fortune 500 scale, and what is known while it loads?

**Findings:** the graph is one request's data (tens of events), never the whole list, so volume is not the limit; lane count (§11) and slow source systems are. At load time the system knows the item count, ITM codes, runbook names and statuses (from the request header), but not the events, times, cross-lane triggers, merge points or head positions.

**Decisions (confirmed):**
- The loading state shows only what is known: lane rows, codes, grey names, status icons, empty grey tracks. No invented events or branches (same principle as §14: claim only what the data knows).
- It appears only after ~300ms of waiting and holds a minimum time, so fast loads never flash a skeleton.
- A slow or missing source does not block the graph: that lane says "data unavailable", the rest render. This is the "Designing for Data Uncertainty" idea applied to loading.
- The graph renders all at once when events arrive, because positions depend on cross-lane triggers; live updates later add single events instead of replaying the draw.
- The staged draw-in (trunk first, then lanes top to bottom, badges per lane, motion starts once all is drawn) is a showpiece, a gift after the wait: first open, homepage embed and walkthrough only, never every switch, since operators open many requests a day.

**Status:** planned, not built. `PLAN.md` 21.

## Reverted or not pursued this session

- Widening the list to 4 of 12 columns; moving the stat tiles below the graph; a grey-50 grid area; 24px detail padding; removing the detail header's top padding; a square-at-rest item radius.

## Still open

- Which trunk events to trim (section 4).
- Whether lane identity should move to icons and cross-highlighting (section 1).
- Whether the stress view and stories should drop orange and green too (they still pick colors by position).
- Whether the new tokens (`bar-height-6`, `chart-9` to `chart-11`) and the flow trial values stay, then get documented in `progress.md` and `built-components.md`.
- Branch spacing, merge-line overlap and trunk merge landings, parked until the 4 to 15 item pressure test (section 11).
- Whether warnings should ever suspend a parent, and how SLA and awaiting-employee suspension are modeled (the parent-status rules are provisional).
- Item views for the other runbooks, the stage stepper, the Sidekick Management panel, and a device Refresh modeled as a deploy plus recover pair (section 13).
- Whether to adopt a Closed-Skipped state, or whether Closed-Canceled covers it.
- Whether the exception and warning badges keep the tint-less look or get the tint back.
- What the event log's Up Next group is called once the graph's frontier is "Up Next" (section 14), and whether In Progress is renamed.
- Whether the hover indicator on a stuck lane's diamond stays (§19), whether the event log carries the graph's white/red/yellow diamond variants (§22), and the category tooltip's 20px bar height (§22).
- Whether the issue tooltip gets any status treatment back (§22).
