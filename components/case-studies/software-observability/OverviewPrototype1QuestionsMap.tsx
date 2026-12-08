"use client";

import { OVERVIEW_EMBED_NATIVE_HEIGHT } from "./overviewEmbed";
import { useLayoutEffect, useRef, useState } from "react";
import PrototypeTabs from "@/components/PrototypeTabs";
import LiveEmbed from "@/components/LiveEmbed";
import OverviewLegacy from "@/design-systems/xops/legacy/OverviewLegacy";
import AnnotationConnectorHotspot, {
  AnnotationHotspotData,
} from "./AnnotationConnectorHotspot";
import { QUESTION_LABELS } from "./SoftwareSystemMap";
import { DOT_R, MARKER_GAP, roundedPath } from "./connectorPath";
import styles from "./OverviewPrototype1QuestionsMap.module.css";

// One tooltip set per question (same order as QUESTION_LABELS), filled in
// role by role — SAM first, then Financial and IT Operations — as each is
// aligned. title = the question, role = the role(s) that asked it (shown as
// the tag pill), body is left empty (question-only tooltips). label/insightLabel/insight are
// unused (showInsight stays false) but required by AnnotationHotspotData's
// shape. `branch` adds a second connector for questions that answer in two
// places. Tab targets are the individual lifecycle tab buttons — selecting a
// question never switches tabs.
const LIFECYCLE_TAB = (n: number) =>
  `[data-hotspot="lifecycle-stage-terms"] button:nth-of-type(${n})`;
const LICENSES_OWNED = '[data-hotspot="total-licenses-owned"]';

const NO_INSIGHT = { label: "", insightLabel: "", insight: "" };

const QUESTION_HOTSPOTS: AnnotationHotspotData[][] = [
  // What do we own?
  [
    {
      // One spotlight over the whole License Overview card, shared by the
      // three tooltips below via spotlightId — listed first so it defines the
      // cutout.
      ...NO_INSIGHT,
      targetId: "license-overview",
      cutoutOnly: true,
      title: "",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "sam-licenses-purchased",
      spotlightId: "license-overview",
      targetSelectors: [`${LICENSES_OWNED} > :first-child`],
      flip: true,
      title: "How many licenses have we purchased?",
      role: "SAM",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "sam-licensing-model",
      spotlightId: "license-overview",
      // Commercial + Open Source legend rows (first two of the three).
      targetSelectors: [`${LICENSES_OWNED} > :nth-child(3) > :nth-child(-n+2)`],
      flip: true,
      flipVertical: true,
      title: "How are our licenses broken down by licensing model?",
      role: "SAM",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "expiring-licenses",
      spotlightId: "license-overview",
      // Attaches at the banner's bottom-right corner, tooltip down and out to
      // the right.
      flipVertical: true,
      title: "What is expiring soon?",
      role: "SAM",
      body: "",
    },
    {
      // Spotlight over the Assigned + Unassigned stat tiles — listed first so
      // it defines the shared cutout.
      ...NO_INSIGHT,
      targetId: "sam-usage-stats",
      targetSelectors: [
        '[data-hotspot="assigned-licenses"]',
        '[data-hotspot="assigned-licenses"] + *',
      ],
      cutoutOnly: true,
      title: "",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "sam-assigned-unassigned",
      spotlightId: "sam-usage-stats",
      // Connector attaches at the Unassigned stat's top-right corner (default
      // attach, no flip) — the spotlight (above) still covers both tiles.
      targetSelectors: ['[data-hotspot="assigned-licenses"] + *'],
      title: "How many licenses are assigned vs. unassigned? (Overall and Per Title)",
      role: "SAM",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "sam-provisioning-tab",
      targetSelectors: [LIFECYCLE_TAB(2)],
      flip: true,
      flipVertical: true,
      // Exception to the shared 32px diagonal — lengthened so the tooltip
      // clears the tab row.
      placeBelow: true,
      title: "What software is being set up or assigned to users?",
      role: "SAM",
      body: "",
    },
    {
      // Spotlight over Region + Cost Center + Business Unit + Department — listed first
      // so it defines the shared cutout.
      ...NO_INSIGHT,
      targetId: "sam-org-filter-fields",
      targetSelectors: [
        '[data-hotspot="geographic-filtering"] > :first-child',
        '[data-hotspot="geographic-filtering"] > :nth-child(n+3)',
      ],
      cutoutOnly: true,
      title: "",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "sam-org-filters",
      spotlightId: "sam-org-filter-fields",
      // Connector attaches at the Region field alone (1st child), tooltip to
      // its left; the spotlight covers all four filter fields.
      targetSelectors: ['[data-hotspot="geographic-filtering"] > :first-child'],
      flip: true,
      title: "Where are our licenses held across regions and organizational units?",
      role: "SAM",
      body: "",
    },
    // ── Financial ──
    {
      ...NO_INSIGHT,
      targetId: "fin-active-tab",
      targetSelectors: [LIFECYCLE_TAB(3)],
      title: "What software is missing a business unit owner?",
      role: "FINANCIAL SPECIALIST",
      body: "",
    },
    // ── IT Ops ──
    {
      ...NO_INSIGHT,
      targetId: "it-provisioning-tab",
      targetSelectors: [LIFECYCLE_TAB(2)],
      flip: true,
      title: "What software is in provisioning/deprovisioning?",
      role: "IT OPS",
      body: "",
    },
    // TODO (progress.md Deferred): "What software has been set for
    // deprovisioning?" — SAM, "Ensures licenses are reclaimed for new users
    // instead of raising spend through new purchases." No target element on
    // the dashboard yet; add once one is picked.
  ],
  // What does it cost?
  [
    {
      // One spotlight over the whole Spend panel, shared by the two SAM
      // tooltips below via spotlightId — listed first so it defines the cutout.
      ...NO_INSIGHT,
      targetId: "spend-overview",
      cutoutOnly: true,
      title: "",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "sam-annual-spend",
      spotlightId: "spend-overview",
      targetSelectors: ['[data-hotspot="spend-stats"] > :nth-child(1)'],
      flip: true,
      flipVertical: true,
      title: "How much are we spending per year?",
      role: ["SAM", "FINANCIAL SPECIALIST"],
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "sam-renewal-cost",
      spotlightId: "spend-overview",
      // Anchored at the Est. Renewals (90d) tile (2nd stat).
      targetSelectors: ['[data-hotspot="spend-stats"] > :nth-child(2)'],
      flip: true,
      title: "How much will software renewals cost us?",
      role: ["SAM", "FINANCIAL SPECIALIST"],
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "shared-vendor-concentration",
      spotlightId: "spend-overview",
      // Section label + the table right after it.
      targetSelectors: [
        '[data-hotspot="top-spend-vendor"]',
        '[data-hotspot="top-spend-vendor"] + *',
      ],
      flip: true,
      flipVertical: true,
      title: "What vendors is the majority of our annual spend concentrated with?",
      role: ["SAM", "FINANCIAL SPECIALIST"],
      body: "",
    },
    {
      // Spotlight over Region + Cost Center + Business Unit + Department — listed first
      // so it defines the shared cutout.
      ...NO_INSIGHT,
      targetId: "fin-org-filter-fields",
      targetSelectors: [
        '[data-hotspot="geographic-filtering"] > :first-child',
        '[data-hotspot="geographic-filtering"] > :nth-child(n+3)',
      ],
      cutoutOnly: true,
      title: "",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "fin-org-filters",
      spotlightId: "fin-org-filter-fields",
      // Connector attaches at the Region field alone (1st child), tooltip to
      // its left; the spotlight covers all four filter fields.
      targetSelectors: ['[data-hotspot="geographic-filtering"] > :first-child'],
      flip: true,
      title: "How much is each organizational unit spending on software?",
      role: "FINANCIAL SPECIALIST",
      body: "",
    },
    // ── Lifecycle stages ──
    {
      ...NO_INSIGHT,
      targetId: "fin-procurement-pipeline",
      targetSelectors: [LIFECYCLE_TAB(1)],
      flip: true,
      title: "What new spend is in the pipeline?",
      role: "FINANCIAL SPECIALIST",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "shared-renewal-tab",
      targetSelectors: [LIFECYCLE_TAB(4)],
      flipVertical: true,
      title: "Which software renewals are coming up, and for how much?",
      role: ["SAM", "FINANCIAL SPECIALIST"],
      body: "",
    },
  ],
  // How is it used?
  [
    {
      // Spotlight over the License Utilization label + donut + legend — listed
      // first so it defines the cutout shared by the two tooltips below.
      ...NO_INSIGHT,
      targetId: "sam-utilization-donut",
      targetSelectors: [
        '[data-hotspot="license-utilization"]',
        '[data-hotspot="license-utilization"] ~ *',
      ],
      cutoutOnly: true,
      title: "",
      body: "",
    },
    {
      // TODO (progress.md Deferred): the "Per Title" half of this question
      // (Utilization + Inactive table columns) is on hold, not built.
      ...NO_INSIGHT,
      targetId: "sam-active-inactive-overall",
      spotlightId: "sam-utilization-donut",
      targetSelectors: ['[data-hotspot="license-utilization"] + *'],
      title: "How many assigned licenses are active vs. inactive? (Overall)",
      role: "SAM",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "sam-reclaimable-licenses",
      spotlightId: "sam-utilization-donut",
      targetSelectors: ['[data-hotspot="inactivity-threshold"]'],
      title: "What licenses can be reclaimed and reassigned right now?",
      role: "SAM",
      body: "",
    },
    // ── Financial ──
    {
      ...NO_INSIGHT,
      targetId: "fin-spend-vs-adoption",
      targetSelectors: [LIFECYCLE_TAB(3)],
      title: "What software has the biggest gap between high spend and low adoption?",
      role: ["SAM", "FINANCIAL SPECIALIST"],
      body: "",
    },
    // ── IT Ops ──
    {
      ...NO_INSIGHT,
      targetId: "it-rollout-adoption",
      targetSelectors: [LIFECYCLE_TAB(2)],
      flip: true,
      flipVertical: true,
      title: "Is adoption of newly rolled-out software meeting target?",
      role: "IT OPS",
      body: "",
    },
  ],
  // Are we compliant?
  [
    {
      // One spotlight over the whole Top 10 Non-Compliant card, shared by the
      // two table tooltips below — listed first so it defines the cutout.
      ...NO_INSIGHT,
      targetId: "top-non-compliant",
      cutoutOnly: true,
      title: "",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "sam-over-deployed",
      spotlightId: "top-non-compliant",
      // Type column (header + cells).
      targetSelectors: [
        '[data-hotspot="top-non-compliant"] th:nth-child(3)',
        '[data-hotspot="top-non-compliant"] td:nth-child(3)',
      ],
      title: "What software has over assigned licenses?",
      role: "SAM",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "sam-audit-risk",
      spotlightId: "top-non-compliant",
      // Instances column (header + cells).
      targetSelectors: [
        '[data-hotspot="top-non-compliant"] th:nth-child(2)',
        '[data-hotspot="top-non-compliant"] td:nth-child(2)',
      ],
      flip: true,
      title: "Which software carries the most audit risk?",
      role: "SAM",
      body: "",
    },
    {
      // Spotlight over the whole Compliance card — listed first so it defines
      // the cutout; the tooltip below anchors at the card's left edge.
      ...NO_INSIGHT,
      targetId: "compliance-granularity",
      cutoutOnly: true,
      title: "",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "sam-compliance-stance",
      spotlightId: "compliance-granularity",
      // Attaches at the card's top-left, tooltip running out to the left.
      targetSelectors: ['[data-hotspot="compliance-granularity"]'],
      flip: true,
      title: "What is our compliance stance overall?",
      role: "SAM",
      body: "",
    },
  ],
];

// Static, all-at-once rendering (no card-by-card player) for whichever
// question is selected; nothing selected = a bare, undimmed embed.
// The lifecycle-stage tooltips (every hotspot targeting a lifecycle tab). When
// false, each is swapped for a bare spotlight over the whole lifecycle card.
const SHOW_STAGE_TOOLTIPS = true;

const isStageHotspot = (h: AnnotationHotspotData) =>
  h.targetSelectors?.some((sel) => sel.includes("lifecycle-stage-terms"));

const STAGE_CARD_SPOTLIGHT: AnnotationHotspotData = {
  ...NO_INSIGHT,
  targetId: "lifecycle-stage-scope",
  cutoutOnly: true,
  spotlightPadding: 0,
  spotlightRadius: 12,
  title: "",
  body: "",
};

// The two general notes (why stages matter, how the baseline columns were
// chosen) sit at the tooltips' own level — an overlay row directly above the
// lifecycle card, shown whenever a question is selected (see StageNotes).
// The stage notes are hidden for now (flip to true to restore).
const SHOW_STAGE_NOTES = false;

// The notes now sit inside the lifecycle card, in its top-right corner.
const STAGE_NOTES_INSET_TOP = 16;
const STAGE_NOTES_INSET_RIGHT = 16;

const STAGE_NOTES = [
  {
    title: "Lifecycle Stage Visibility",
    body: "Visibility into what assets exist and how many sit at each lifecycle stage was core to the XOPS observability model. It gave the role accountable at each stage the context to make proactive decisions, cut waste and address risks before they became costly.",
  },
  {
    title: "Baseline Columns",
    body: "Each stage calls for different kinds of decisions, so I asked ChatGPT, Gemini and Claude which attributes matter most to our three roles, then kept the ones all three models agreed on. This became my baseline hypothesis to test.",
  },
];

// Measured against the live lifecycle card and scaled with the embed, same as
// the tooltips, so the type matches them at any embed width.
function StageNotes({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement>;
}) {
  const [box, setBox] = useState<{
    top: number;
    right: number;
    noteWidth: number;
  } | null>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const measure = () => {
      const card = container.querySelector<HTMLElement>(
        '[data-hotspot="lifecycle-stage-scope"]',
      );
      if (!card) return;
      const c = container.getBoundingClientRect();
      const r = card.getBoundingClientRect();
      const scale = c.width / 1440;
      // The card is a 12-col GridItem; its parent Grid's column-gap (native px)
      // gives the width of 3 columns: (W - 3·gap) / 4.
      const grid = card.parentElement?.parentElement;
      const gap = grid ? parseFloat(getComputedStyle(grid).columnGap) || 0 : 0;
      const width = r.width / scale;
      setBox({
        // Everything here is in on-screen px: the tooltips' type isn't scaled
        // with the embed, so neither are the insets; only the card's position
        // and 3-column width follow it.
        top: r.top - c.top + STAGE_NOTES_INSET_TOP,
        right: c.right - r.right + STAGE_NOTES_INSET_RIGHT,
        noteWidth: ((width - 3 * gap) / 4) * scale,
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    return () => ro.disconnect();
  }, [containerRef]);

  if (!box) return null;
  return (
    <div
      className={styles.stageNotes}
      style={{ top: box.top, right: box.right }}
    >
      {STAGE_NOTES.map((note) => (
        <div
          key={note.title}
          className={styles.stageNote}
          style={{ width: box.noteWidth }}
        >
          <p className={styles.stageNoteTitle}>{note.title}</p>
          <p className={styles.stageNoteBody}>{note.body}</p>
        </div>
      ))}
    </div>
  );
}

const VISIBLE_QUESTION_HOTSPOTS: AnnotationHotspotData[][] =
  QUESTION_HOTSPOTS.map((set) => {
    if (!set.some(isStageHotspot)) return set;
    // One spotlight over the whole lifecycle card (listed first so it defines
    // the cutout), shared by every stage tooltip in the set via spotlightId.
    // Each stage tooltip still anchors its connector at its own tab.
    return [
      STAGE_CARD_SPOTLIGHT,
      ...set.flatMap((h) => {
        if (!isStageHotspot(h)) return [h];
        return SHOW_STAGE_TOOLTIPS
          ? [{ ...h, spotlightId: STAGE_CARD_SPOTLIGHT.targetId }]
          : [];
      }),
    ];
  });

// ── Column tooltips (replace the in-embed hotspots) ──────────────────────
// Figma 325:3737. Two columns flank the prototype: left = cols 1–2 + the gap
// after col 2, right = cols 11–12 + the gap before col 11 (placement lives in
// software-observability.module.css). Each column is two groups pinned to its
// top and bottom. Only "What do we own?" is filled in so far; the other tabs
// get their sets later. Connector lines and motion come next.
// `target` = selector (inside the embed) of the element the connector points
// at; tooltips without one keep the plain horizontal stub for now.
export type ColumnTooltip = {
  id: string;
  title: string;
  question: string;
  // Optional: tooltips without a role (e.g. the Learnings map) show no tag.
  role?: string | string[];
  /** Fades the whole tooltip and its connector (0 to 1). */
  opacity?: number;
  /** Muted look: grey-500 connector and dot, subtle title and body text. */
  subtle?: boolean;
  /** Picks the marker's exact end (layer-local px) from the tooltip dot's
   *  position (layer-local px), the layer's rect, and whether the tooltip is in
   *  the left column; return null to use `target` as usual. */
  resolveTarget?: (
    dot: { x: number; y: number },
    layer: DOMRect,
    left: boolean,
  ) => { x: number; y: number } | null;
  target?: string;
  // "below": marker centred on the target's label text, on the target's bottom
  // border (default is beside the target, on the side facing the tooltip column).
  // "left": marker MARKER_GAP left of the target's box, in either column.
  // "right": marker MARKER_GAP right of the target's label text, centred on it.
  // "center": marker exactly on the middle of the target (a zero-size point).
  // "boxRight": marker MARKER_GAP right of the target's box (its right edge).
  anchor?: "below" | "right" | "left" | "center" | "boxRight";
  /** Extra flat line with a dot at each end (selectors inside the embed).
   *  "horizontal": level with the marker, from the horizontal centre of `from`
   *  to that of `to`. "vertical": MARKER_GAP right of the right (outside) edge of `from`, from
   *  `from`'s top edge to `to`'s bottom edge. "top": along `from`'s top border,
   *  SPAN_INSET in from each side; the connector's angled part attaches to
   *  its centre (`to` unused). "left": a vertical line MARKER_GAP left of the
   *  leftmost of `from` and `to`, from `from`'s vertical centre to `to`'s; the
   *  connector attaches to its centre. "right": a vertical line exactly on the
   *  right edge of `from`, over its full height (`to` unused); the connector
   *  attaches to its centre. */
  spanLine?: {
    from: string;
    to: string | ((root: HTMLElement) => HTMLElement | null);
    axis: "horizontal" | "vertical" | "top" | "left" | "right";
    /** "left" only: selector of an element whose left edge the line sits on,
     *  instead of MARKER_GAP left of the leftmost of `from`/`to`. */
    alignTo?: string;
  };
};
type ColumnTooltips = { left: ColumnTooltip[][]; right: ColumnTooltip[][] };

const COLUMN_TOOLTIPS: (ColumnTooltips | null)[] = [
  // What do we own?
  {
    left: [
      [
        {
          id: "org",
          target: '[data-hotspot="geographic-filtering"] > :first-child > :first-child',
          title: "Org & Regional Scope",
          question:
            "How is our software distributed across regions and business units?",
          role: "SAM",
        },
        {
          id: "inventory",
          target: '[data-hotspot="total-licenses-owned"] > :first-child',
          title: "Inventory",
          question: "How many licenses do we own?",
          role: "SAM",
        },
        {
          id: "licensing",
          // Commercial row's colour swatch (legend > row > label group > swatch).
          target:
            '[data-hotspot="total-licenses-owned"] > :nth-child(3) > :first-child > :first-child > :first-child',
          title: "Licensing Models",
          question: "How\u2019s our software broken down by licensing model?",
          role: "SAM",
        },
      ],
      [
        {
          id: "purchases",
          anchor: "below",
          target: '[data-hotspot="lifecycle-stage-terms"] button:nth-of-type(1)',
          title: "Incoming Purchases",
          question: "What software is being purchased?",
          role: "FIN OPS",
        },
        {
          id: "preparing",
          anchor: "below",
          target: '[data-hotspot="lifecycle-stage-terms"] button:nth-of-type(2)',
          title: "Preparing for Use",
          question: "What software is being set up and added to our inventory?",
          role: "IT OPS",
        },
      ],
    ],
    right: [
      [
        {
          id: "seats",
          // The "Assigned" label text (first <p> in the stat tile).
          target: '[data-hotspot="assigned-licenses"] p',
          title: "Seat Distribution",
          question: "How many licenses have been assigned vs. remain unused?",
          role: "SAM",
        },
      ],
      [
        {
          id: "renewal",
          anchor: "below",
          target: '[data-hotspot="lifecycle-stage-terms"] button:nth-of-type(4)',
          title: "Renewal Risk",
          question: "What contracts are coming up for renewal?",
          role: "FIN OPS",
        },
        {
          id: "active",
          anchor: "below",
          target: '[data-hotspot="lifecycle-stage-terms"] button:nth-of-type(3)',
          title: "Active Inventory",
          question:
            "What software do we own, manage, and deploy across the organization?",
          role: "SAM",
        },
      ],
    ],
  },
  // What does it cost?
  {
    left: [
      [
        {
          id: "org-spend",
          target: '[data-hotspot="geographic-filtering"] > :first-child > :first-child',
          title: "Org Spend",
          question: "How much is each organizational unit spending on software?",
          role: "FIN OPS",
        },
      ],
      [
        {
          id: "pipeline",
          anchor: "below",
          target: LIFECYCLE_TAB(1),
          title: "Procurement Pipeline",
          question: "What new spend is in the pipeline?",
          role: "FIN OPS",
        },
      ],
    ],
    right: [
      [
        {
          id: "annual-spend",
          target: '[data-hotspot="spend-stats"] > :nth-child(1) p',
          title: "Annual Spend",
          question: "How much are we spending per year?",
          role: ["SAM", "FIN OPS"],
        },
        {
          id: "renewal-cost",
          target: '[data-hotspot="spend-stats"] > :nth-child(2) p',
          title: "Renewal Cost",
          question: "How much will software renewals cost us?",
          role: ["SAM", "FIN OPS"],
        },
        {
          id: "vendors",
          anchor: "right",
          target: '[data-hotspot="top-spend-vendor"]',
          title: "Vendor Concentration",
          question:
            "What vendors is the majority of our annual spend concentrated with?",
          role: ["SAM", "FIN OPS"],
        },
      ],
      [
        {
          id: "upcoming-renewals",
          anchor: "below",
          target: LIFECYCLE_TAB(4),
          title: "Upcoming Renewals",
          question: "Which software renewals are coming up, and for how much?",
          role: ["SAM", "FIN OPS"],
        },
      ],
    ],
  },
  // How is it used?
  {
    left: [
      [
        {
          id: "active-inactive",
          anchor: "left",
          // Active row's colour swatch (legend > row > label group > swatch).
          target:
            '[data-hotspot="license-utilization"] + * + * > :nth-child(1) > :first-child > :first-child',
          title: "Active vs. Inactive",
          question:
            "How many assigned licenses are active vs. inactive? (Overall)",
          role: "SAM",
        },
        {
          id: "reclaimable",
          anchor: "left",
          // Inactive row's colour swatch.
          target:
            '[data-hotspot="license-utilization"] + * + * > :nth-child(2) > :first-child > :first-child',
          title: "Reclaimable Licenses",
          question: "What licenses can be reclaimed and reassigned right now?",
          role: "SAM",
        },
      ],
      [
        {
          id: "rollout-adoption",
          anchor: "below",
          target: LIFECYCLE_TAB(2),
          title: "Rollout Adoption",
          question: "Is adoption of newly rolled-out software meeting target?",
          role: "IT OPS",
        },
      ],
    ],
    right: [
      [], // empty top group keeps the tooltip pinned to the bottom
      [
        {
          id: "spend-adoption",
          anchor: "below",
          target: LIFECYCLE_TAB(3),
          title: "Spend vs. Adoption",
          question:
            "What software has the biggest gap between high spend and low adoption?",
          role: ["SAM", "FIN OPS"],
        },
      ],
    ],
  },
  // Are we compliant?
  {
    left: [
      [
        {
          id: "compliance-stance",
          target: '[data-hotspot="compliance-granularity"]',
          title: "Compliance Stance",
          question: "What is our compliance stance overall?",
          role: "SAM",
        },
      ],
    ],
    right: [
      [
        {
          id: "audit-risk",
          // Instances column header.
          target: '[data-hotspot="top-non-compliant"] th:nth-child(2)',
          title: "Audit Risk",
          question: "Which software carries the most audit risk?",
          role: "SAM",
        },
        {
          id: "over-deployed",
          // Type column header.
          target: '[data-hotspot="top-non-compliant"] th:nth-child(3)',
          title: "Over-Deployed Software",
          question: "What software has over assigned licenses?",
          role: "SAM",
        },
      ],
    ],
  },
];

// The old in-embed hotspot tooltips (QUESTION_HOTSPOTS above) are kept, not
// deleted, but no longer rendered.
const SHOW_LEGACY_HOTSPOTS = false;

// ── Connector lines ───────────────────────────────────────────────────────
// Each connector runs: start dot (beside the title) → straight horizontal →
// 45° diagonal → marker dot on the target. The diagonal's run equals its rise
// (45°), so its size is fixed by the vertical offset between the two dots
// (dy); the horizontal takes up the rest of the distance, getting the line
// close to the target before the diagonal attaches:
//   horizontal length = |dx| − |dy|   (never below 0)
// Measured live from the DOM (so it follows the embed's scale).
type Elbow = {
  id: string;
  d: string;
  end: { x: number; y: number };
  opacity?: number;
  subtle?: boolean;
  span?: { x1: number; y1: number; x2: number; y2: number };
};

// Inset (px) of a "top" span line from each side of its card.
const SPAN_INSET = 16;

export function ConnectorLayer({ tips }: { tips: ColumnTooltip[] }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [elbows, setElbows] = useState<Elbow[]>([]);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const root = svg?.parentElement;
    if (!svg || !root) return;
    const measure = () => {
      const o = svg.getBoundingClientRect();
      const next: Elbow[] = [];
      for (const tip of tips) {
        if (!tip.target) continue;
        const dot = root.querySelector<HTMLElement>(
          `[data-tip-start="${tip.id}"]`,
        );
        const target = root.querySelector<HTMLElement>(tip.target);
        if (!dot || !target) continue;
        const left = !!dot.closest('[data-tooltip-col="left"]');
        const d = dot.getBoundingClientRect();
        const t = target.getBoundingClientRect();
        const sx = d.left + d.width / 2 - o.left;
        const sy = d.top + d.height / 2 - o.top;
        // Marker: 8px outside the target's near edge, centered on its height.
        const below = tip.anchor === "below";
        // "below": x is the centre of the label text (a bare text node in the
        // tab button); y is the pill's bottom border.
        let tr = t;
        if (below || tip.anchor === "right") {
          const textNode = Array.from(target.childNodes).find(
            (n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim(),
          );
          if (textNode) {
            const range = document.createRange();
            range.selectNodeContents(textNode);
            tr = range.getBoundingClientRect();
          }
        }
        const onPoint = tip.anchor === "center";
        const ex0 = onPoint
          ? t.left + t.width / 2 - o.left
          : below
          ? tr.left + tr.width / 2 - o.left
          : tip.anchor === "left"
          ? t.left - MARKER_GAP - DOT_R - o.left
          : tip.anchor === "boxRight"
          ? t.right + MARKER_GAP + DOT_R - o.left
          : tip.anchor === "right"
          ? tr.right + MARKER_GAP + DOT_R - o.left
          : (left ? t.left - MARKER_GAP - DOT_R : t.right + MARKER_GAP + DOT_R) - o.left;
        const ey0 = onPoint
          ? t.top + t.height / 2 - o.top
          : below
          ? t.bottom - o.top // centred on the pill's bottom border
          : tip.anchor === "right"
          ? tr.top + tr.height / 2 - o.top
          : t.top + t.height / 2 - o.top;
        // A tooltip can pick its own end point from where its dot is (layer-local
        // px), e.g. so the connector can run level.
        const leftA =
          tip.spanLine?.axis === "left"
            ? root.querySelector<HTMLElement>(tip.spanLine.from)
            : null;
        const leftB =
          tip.spanLine?.axis === "left" && typeof tip.spanLine.to === "string"
            ? root.querySelector<HTMLElement>(tip.spanLine.to)
            : null;
        const leftSpan =
          leftA && leftB
            ? (() => {
                const ra = leftA.getBoundingClientRect();
                const rb = leftB.getBoundingClientRect();
                const edge = tip.spanLine?.alignTo
                  ? root.querySelector<HTMLElement>(tip.spanLine.alignTo)
                  : null;
                const x = edge
                  ? edge.getBoundingClientRect().left - o.left
                  : Math.min(ra.left, rb.left) - MARKER_GAP - DOT_R - o.left;
                return {
                  x1: x,
                  x2: x,
                  y1: ra.top + ra.height / 2 - o.top,
                  y2: rb.top + rb.height / 2 - o.top,
                };
              })()
            : null;
        const rightEl =
          tip.spanLine?.axis === "right"
            ? root.querySelector<HTMLElement>(tip.spanLine.from)
            : null;
        const rightSpan = rightEl
          ? (() => {
              const ra = rightEl.getBoundingClientRect();
              const x = ra.right - o.left;
              return { x1: x, x2: x, y1: ra.top - o.top, y2: ra.bottom - o.top };
            })()
          : null;
        const edgeSpan = leftSpan ?? rightSpan;
        const topEl =
          tip.spanLine?.axis === "top"
            ? root.querySelector<HTMLElement>(tip.spanLine.from)
            : null;
        const topRect = topEl?.getBoundingClientRect();
        const resolved = edgeSpan
          ? { x: edgeSpan.x1, y: (edgeSpan.y1 + edgeSpan.y2) / 2 }
          : topRect
          ? {
              x: topRect.left + topRect.width / 2 - o.left,
              y: topRect.top - o.top,
            }
          : tip.resolveTarget?.({ x: sx, y: sy }, o, left);
        const ex = resolved ? resolved.x : ex0;
        const ey = resolved ? resolved.y : ey0;
        const dir = left ? 1 : -1;
        const dy = Math.abs(ey - sy);
        const dx = Math.abs(ex - sx);
        const run = Math.min(dy, dx); // diagonal's horizontal run (= rise at 45°)
        const hx = ex - dir * run; // where the horizontal ends
        const diagEndY = sy + Math.sign(ey - sy) * run;
        let span: Elbow["span"];
        if (edgeSpan) {
          span = edgeSpan;
        } else if (tip.spanLine) {
          const a = root.querySelector<HTMLElement>(tip.spanLine.from);
          const b =
            typeof tip.spanLine.to === "function"
              ? tip.spanLine.to(root)
              : root.querySelector<HTMLElement>(tip.spanLine.to);
          if (a && b) {
            const ra = a.getBoundingClientRect();
            const rb = b.getBoundingClientRect();
            span =
              tip.spanLine.axis === "top"
                ? {
                    x1: ra.left + SPAN_INSET - o.left,
                    x2: ra.right - SPAN_INSET - o.left,
                    y1: ra.top - o.top,
                    y2: ra.top - o.top,
                  }
                : tip.spanLine.axis === "horizontal"
                ? {
                    x1: ra.left + ra.width / 2 - o.left,
                    x2: rb.left + rb.width / 2 - o.left,
                    y1: ey,
                    y2: ey,
                  }
                : {
                    x1: ra.right + MARKER_GAP * 2 - o.left,
                    x2: ra.right + MARKER_GAP * 2 - o.left,
                    y1: ra.top - o.top,
                    y2: rb.bottom - o.top,
                  };
          }
        }
        next.push({
          id: tip.id,
          span,
          d: roundedPath([
                { x: sx, y: sy },
                { x: hx, y: sy },
                { x: ex, y: diagEndY },
                { x: ex, y: ey },
              ]),
          end: { x: ex, y: ey },
          opacity: tip.opacity,
          subtle: tip.subtle,
        });
      }
      setElbows(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    window.addEventListener("resize", measure);
    document.fonts?.ready?.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [tips]);

  return (
    <svg ref={svgRef} className={styles.connectors} aria-hidden="true">
      {elbows.map((e) => (
        <g
          key={e.id}
          className={e.subtle ? styles.connectorSubtle : undefined}
          style={e.opacity === undefined ? undefined : { opacity: e.opacity }}
        >
          <path d={e.d} className={styles.connectorPath} />
          {e.span && (
            <>
              <line
                x1={e.span.x1}
                y1={e.span.y1}
                x2={e.span.x2}
                y2={e.span.y2}
                className={styles.connectorPath}
              />
              <circle cx={e.span.x1} cy={e.span.y1} r={DOT_R} className={styles.connectorDot} />
              <circle cx={e.span.x2} cy={e.span.y2} r={DOT_R} className={styles.connectorDot} />
            </>
          )}
          <circle cx={e.end.x} cy={e.end.y} r={DOT_R} className={styles.connectorDot} />
        </g>
      ))}
    </svg>
  );
}

export function TooltipColumn({
  side,
  groups,
  groupOffsets,
  centerMiddleGroup,
}: {
  side: "left" | "right";
  groups: ColumnTooltip[][];
  /** Centres the column's tooltip group vertically. */
  centerMiddleGroup?: boolean | "bottom";
  /** Extra space (px) above each group, by group index. */
  groupOffsets?: number[];
}) {
  return (
    <div
      className={`${styles.tooltipColumn} ${
        side === "right" ? styles.tooltipColumnRight : ""
      }`}
      data-tooltip-col={side}
      data-center-middle={
        centerMiddleGroup === "bottom" ? "bottom" : centerMiddleGroup ? "" : undefined
      }
    >
      {groups.map((group, i) => (
        <div
          key={i}
          className={styles.tooltipGroup}
          style={groupOffsets?.[i] ? { marginTop: groupOffsets[i] } : undefined}
        >
          {group.map((tip) => (
            <div
              key={tip.id}
              className={`${styles.tooltip}${tip.subtle ? ` ${styles.tooltipSubtle}` : ""}`}
              style={tip.opacity === undefined ? undefined : { opacity: tip.opacity }}
            >
              <div
                className={styles.tooltipHead}
                data-connected={tip.target ? "" : undefined}
              >
                {side === "right" && (
                  <>
                    <span className={styles.tooltipLine} aria-hidden="true" />
                    <span
                      className={styles.tooltipDot}
                      data-tip-start={tip.id}
                      aria-hidden="true"
                    />
                  </>
                )}
                <p className={styles.tooltipTitle}>{tip.title}</p>
                {side === "left" && (
                  <>
                    <span
                      className={styles.tooltipDot}
                      data-tip-start={tip.id}
                      aria-hidden="true"
                    />
                    <span className={styles.tooltipLine} aria-hidden="true" />
                  </>
                )}
              </div>
              <p className={styles.tooltipQuestion}>{tip.question}</p>
              {tip.role && (
                <div className={styles.tooltipRoles}>
                  {[tip.role].flat().map((r) => (
                    <span key={r} className={styles.tooltipRole}>
                      {r}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function OverviewPrototype1QuestionsMap() {
  const embedWrapperRef = useRef<HTMLDivElement>(null);
  const [questionIndex, setQuestionIndex] = useState<number | null>(0);

  const hotspots =
    !SHOW_LEGACY_HOTSPOTS || questionIndex === null
      ? []
      : VISIBLE_QUESTION_HOTSPOTS[questionIndex];
  const columns = questionIndex === null ? null : COLUMN_TOOLTIPS[questionIndex];

  return (
    <>
      <PrototypeTabs
        items={QUESTION_LABELS}
        value={questionIndex}
        onChange={setQuestionIndex}
        deselectable={false}
        slideDuration={0.25}
        trailingDelay={0.05}
        fadeDuration={0.2}
        slideEase="power2.inOut"
        className={styles.tabsRow}
        data-question-row
      />
      {columns && <TooltipColumn side="left" groups={columns.left} />}
      <div className={styles.frame} data-prototype-frame data-prototype-embed>
        <div ref={embedWrapperRef} style={{ position: "relative" }}>
          <LiveEmbed
            nativeWidth={1440}
            nativeHeight={OVERVIEW_EMBED_NATIVE_HEIGHT}
            disableCanvasTransition
            className={styles.liveEmbed}
          >
            <OverviewLegacy showLogos={false} />
          </LiveEmbed>
          {questionIndex !== null && SHOW_STAGE_NOTES && (
            <StageNotes containerRef={embedWrapperRef} />
          )}
          {hotspots.length > 0 && (
            <AnnotationConnectorHotspot
              containerRef={embedWrapperRef}
              nativeWidth={1440}
              hotspots={hotspots}
              accentColor="var(--color-grey-700)"
            />
          )}
        </div>
      </div>
      {columns && <TooltipColumn side="right" groups={columns.right} />}
      {columns && (
        <ConnectorLayer tips={[...columns.left, ...columns.right].flat()} />
      )}
    </>
  );
}
