"use client";

import { useMemo, useState } from "react";
import ImgCard from "@/components/ImgCard";
import LiveEmbed from "@/components/LiveEmbed";
import { SoftwareProfileLegacy } from "@/design-systems/xops/legacy/SoftwareProfileLegacy";
import AllSoftwareLegacy from "@/design-systems/xops/legacy/AllSoftwareLegacy";
import { TooltipProps } from "@/design-systems/xops/components/Tooltip";
import { getDataset } from "@/design-systems/xops/data/generate";
import { productSummary } from "@/design-systems/xops/data/metrics";
import { lifecycleEvents } from "@/design-systems/xops/data/lifecycle";
import { AnnotationHotspotData } from "./AnnotationConnectorHotspot";
import type { ColumnTooltip } from "./OverviewPrototype1QuestionsMap";
import ProfileDrawerFrame from "./ProfileDrawerFrame";
import { QUESTION_LABELS } from "./SoftwareSystemMap";
import PrototypeTabs from "@/components/PrototypeTabs";
import styles from "./OverviewPrototype1QuestionsMap.module.css";
import { CASE_STUDY_SKU } from "./caseStudyProduct";

// Same status-tooltip copy as SoftwareProfileLegacyHotspots — this embed
// mounts SoftwareProfileLegacy standalone, not through AllSoftwareLegacy's
// SidePanel.
const activeTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Active",
  description:
    "Assigned licenses that have recorded user activity within the last 90 days, showing they are delivering value.",
};
const assignedTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Assigned",
  description:
    "Purchased licenses designated to a specific employee, reserving the seat for their use.",
};
const inactiveTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Inactive",
  description:
    "Assigned licenses that have recorded zero user activity within the last 90 days, making them primary targets for cost-saving reclamation.",
};
const unassignedTooltip: Omit<TooltipProps, "children" | "className"> = {
  title: "Unassigned",
  description:
    "Purchased license seats remaining in the inventory pool that are available to be distributed to users.",
};

const NO_INSIGHT = { label: "", insightLabel: "", insight: "" };
const hs = (id: string) => `[data-hotspot="${id}"]`;

// One tooltip set per question, same order as QUESTION_LABELS (own, cost,
// used, compliant). Bodies are the original Profile Prototype 01 design-intent
// copy where one applies (trimmed to the part that answers the question when
// an original is shared); bodies with no original are new draft copy.
// Placement is a blind pass — tooltips alternate left (flip) / right so they
// don't collide; tune in-browser.
const QUESTION_HOTSPOTS: AnnotationHotspotData[][] = [
  // What do we own?
  [
    {
      ...NO_INSIGHT,
      targetId: "product-identity",
      flip: true,
      flipVertical: true,
      title: "What is this title, and who makes it?",
      role: ["SAM", "IT OPS"],
      body: "Aside from providing product identification at a glance, publisher logos strengthen the overall product polish and visual clarity of the platform.",
    },
    {
      ...NO_INSIGHT,
      targetId: "ownership",
      flip: true,
      title: "Who is accountable for it?",
      role: "IT OPS",
      body: "Ownership fields established a clear chain of custody, maintaining consistency with ownership patterns used across other asset profiles.",
    },
    {
      ...NO_INSIGHT,
      targetId: "purchased-licenses",
      flip: true,
      flipVertical: true,
      title: "How many licenses do we hold for this title?",
      role: "SAM",
      body: "Presents entitlement scale upfront as baseline context before usage performance is reviewed.",
    },
  ],
  // What does it cost?
  [
    {
      ...NO_INSIGHT,
      targetId: "total-annual-spend",
      flipVertical: true,
      title: "What is the annual commitment?",
      role: "FINANCIAL SPECIALIST",
      body: "Presents contract spend upfront as baseline context, helping stakeholders understand investment size before reviewing usage performance.",
    },
    {
      // Own tooltip + cutout — not adjacent to Cost per License (the
      // utilization bar sits between), so it can't share that tooltip's cutout.
      ...NO_INSIGHT,
      targetId: "cost-per-active-license",
      flip: true,
      flipVertical: true,
      title: "What do we pay for each license that's actually used?",
      role: "FINANCIAL SPECIALIST",
      body: "Spreads annual spend across active licenses only.",
    },
    {
      ...NO_INSIGHT,
      targetId: "cost-per-license",
      flip: true,
      title: "What does each license cost us?",
      role: "FINANCIAL SPECIALIST",
      body: "Cost per License and Cost per Active License sit side by side, so the gap between what we pay and what we get is visible.",
    },
    {
      ...NO_INSIGHT,
      targetId: "cost-impact",
      title: "What are we paying for licenses nobody uses?",
      role: ["FINANCIAL SPECIALIST", "IT OPS"],
      body: "Translates unused licenses into financial impact to drive fast, data-backed renewal and optimization decisions.",
    },
  ],
  // How is it used?
  [
    {
      ...NO_INSIGHT,
      targetId: "utilization-summary",
      flip: true,
      // Bar + the four legend rows only — the `.breakdown` wrapper shares this
      // data-hotspot id but also contains the cost tiles, which must stay dimmed.
      targetSelectors: [
        `${hs("utilization-summary")}:not([class])`,
        hs("legend-active"),
        hs("legend-assigned"),
        hs("legend-inactive"),
        hs("legend-unassigned"),
      ],
      title: "Are the licenses we assigned actually being used?",
      role: ["SAM", "FINANCIAL SPECIALIST"],
      body: "Prioritized as the first actionable data type as it immediately reveals waste, enabling quick identification of reclaim opportunities without deep system dependency.",
    },
    {
      ...NO_INSIGHT,
      targetId: "assigned-vs-unassigned",
      targetSelectors: [hs("legend-assigned"), hs("legend-unassigned")],
      flip: true,
      title: "How many licenses are assigned vs. unassigned?",
      role: ["SAM", "IT OPS"],
      body: "The Assigned and Unassigned legend shows each as a share of purchased licenses.",
    },
    {
      ...NO_INSIGHT,
      targetId: "idle-seats",
      targetSelectors: [hs("legend-inactive"), hs("legend-unassigned")],
      flip: true,
      flipVertical: true,
      title: "Which seats are idle and can be reclaimed?",
      role: ["SAM", "IT OPS"],
      body: "Enables quick identification of reclaim opportunities without deep system dependency.",
    },
  ],
  // Are we compliant?
  [
    {
      // Separate cutout for the Assigned row — a union with Purchased Licenses
      // would also light up the spend/cost rows between them.
      ...NO_INSIGHT,
      targetId: "legend-assigned",
      cutoutOnly: true,
      title: "",
      body: "",
    },
    {
      ...NO_INSIGHT,
      targetId: "purchased-licenses",
      flip: true,
      title: "Do we hold enough licenses for what's deployed?",
      role: ["SAM", "FINANCIAL SPECIALIST"],
      body: "Purchased vs. Assigned puts entitlement and deployment on one card. Assigned above Purchased would flag over-deployment.",
    },
  ],
];

// The tooltips in Overview Prototype 1's side-column + connector style, built
// from QUESTION_HOTSPOTS: the question is the tooltip's text, a short label
// from the target's id is its title, and the role tags carry over. A tooltip
// whose hotspot is flipped goes in the left column, the rest on the right. The
// design-intent bodies aren't shown here. Placement is a first pass.
const labelFor = (id: string) =>
  id.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const COLUMN_TOOLTIPS: {
  left: ColumnTooltip[][];
  right: ColumnTooltip[][];
  centerMiddleLeft?: boolean;
  centerMiddleRight?: boolean;
}[] =
  QUESTION_HOTSPOTS.map((group, qi) => {
    const left: ColumnTooltip[] = [];
    const right: ColumnTooltip[] = [];
    for (const h of group) {
      if (h.cutoutOnly || !h.title) continue;
      const tip: ColumnTooltip = {
        id: `profile-${qi}-${h.targetId}`,
        title: labelFor(h.targetId),
        question: h.title,
        role: h.role,
        target: h.targetSelectors?.[0] ?? hs(h.targetId),
        // Ownership: dot sits left of the "Primary Owner" label, not the box.
        ...(h.targetId === "ownership" && {
          target: `${hs("ownership")} > :first-child > :first-child`,
          anchor: "left" as const,
        }),
        // Utilization: connector lands on the summary card's top border, which
        // gets a line spanning it (16px in from each side).
        ...(h.targetId === "utilization-summary" && {
          spanLine: {
            from: hs("mixed-metrics"),
            to: hs("mixed-metrics"),
            axis: "top" as const,
          },
        }),
        // Are we compliant?: dot sits left of the "Purchased Licenses" label.
        ...(qi === 3 &&
          h.targetId === "purchased-licenses" && {
            target: `${hs("purchased-licenses")} > :first-child`,
            anchor: "left" as const,
          }),
        // Cost per Active License: dot sits left of its label.
        ...(h.targetId === "cost-per-active-license" && {
          target: `${hs("cost-per-active-license")} > :first-child`,
          anchor: "left" as const,
        }),
        // Product identity: dot sits left of the logo.
        ...(h.targetId === "product-identity" && {
          target: `${hs("product-identity")} > :first-child > :first-child`,
          anchor: "left" as const,
        }),
      };
      (h.flip ? left : right).push(tip);
    }
    // What does it cost?: all four tooltips in one group, centred in the left
    // column.
    if (qi === 1) {
      const all = [...left, ...right];
      const pick = (...ids: string[]) =>
        ids.map((i) => all.find((t) => t.id.endsWith(`-${i}`))!);
      return {
        left: [
          pick(
            "total-annual-spend",
            "cost-per-license",
            "cost-per-active-license",
            "cost-impact",
          ),
        ],
        right: [[]],
        centerMiddleLeft: true,
      };
    }
    // How is it used?: Utilization pinned to the top of the left column, the
    // other left tooltips centred in it.
    if (qi === 2) {
      const top = left.filter((t) => t.id.endsWith("-utilization-summary"));
      const rest = left.filter((t) => !t.id.endsWith("-utilization-summary"));
      return {
        left: [top, rest],
        right: [right],
        centerMiddleLeft: true,
        centerMiddleRight: true,
      };
    }
    return { left: [left], right: [right] };
  });

export default function SoftwareProfilePrototype1Map() {
  const [questionIndex, setQuestionIndex] = useState<number | null>(0);

  const ds = useMemo(() => getDataset(), []);
  const row = useMemo(() => productSummary(ds, CASE_STUDY_SKU), [ds]);
  const events = useMemo(() => lifecycleEvents(ds, CASE_STUDY_SKU), [ds]);

  if (!row) return null;

  const columns =
    questionIndex === null ? null : COLUMN_TOOLTIPS[questionIndex];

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
      <ProfileDrawerFrame
        columns={columns}
        page={<AllSoftwareLegacy hideRegionFilter finalFilterButton />}
      >
        <ImgCard variant="embed" allowOverflow>
          <div style={{ position: "relative" }}>
            <LiveEmbed nativeWidth={580} disableCanvasTransition>
              {/* SoftwareProfileLegacy is a side-panel body — this reproduces
                SidePanel.module.css's `.panel` chrome around it, as in
                SoftwareProfileLegacyHotspots. */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "var(--xops-spacing-16)",
                  backgroundColor: "var(--xops-white)",
                  border:
                    "var(--xops-border-width-1) solid var(--xops-border-divider)",
                  borderRadius:
                    "var(--xops-radius-12) var(--xops-radius-12) var(--xops-radius-12) 0",
                  boxShadow:
                    "var(--xops-elevation-1-left), 0 32px 64px color-mix(in srgb, var(--xops-brand-800) 12%, transparent)",
                }}
              >
                <SoftwareProfileLegacy
                  row={row}
                  lifecycleEvents={events}
                  activeTooltip={activeTooltip}
                  assignedTooltip={assignedTooltip}
                  inactiveTooltip={inactiveTooltip}
                  unassignedTooltip={unassignedTooltip}
                  showDetail={false}
                />
              </div>
            </LiveEmbed>
          </div>
        </ImgCard>
      </ProfileDrawerFrame>
    </>
  );
}
