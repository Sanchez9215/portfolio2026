"use client";

import { useState } from "react";
import PrototypeTabs from "@/components/PrototypeTabs";
import AllSoftwareLegacy from "@/design-systems/xops/legacy/AllSoftwareLegacy";
import { AllSoftwareScreen } from "@/app/work/software-observability/xops-all-software/AllSoftwareScreen";
import type { AnnotationHotspotData } from "./AnnotationConnectorHotspot";
import type { ColumnTooltip } from "./OverviewPrototype1QuestionsMap";
import ProfileDrawerFrame, { type ProfileColumns } from "./ProfileDrawerFrame";
import SoftwareProfileIssuesMap, {
  ISSUES_PROFILE_HOTSPOTS,
} from "./SoftwareProfileIssuesMap";
import SoftwareProfileFinalMap, {
  FINAL_PROFILE_HOTSPOTS,
} from "./SoftwareProfileFinalMap";
import styles from "./OverviewPrototype1QuestionsMap.module.css";

// Second tab row under the profile prototype: picks Issues Identified (the
// legacy profile over the legacy All Software page) or the Final Design (the
// final profile over the final page). Same frame, backdrop and side-column
// tooltips as the question prototype above.
const DESIGN_TABS = ["Issues Identified", "Final Design"];

// The hotspot copy as side-column tooltips: the hotspot's title is the title and
// its body the text. A tooltip whose hotspot is flipped goes in the left column,
// the rest on the right. Placement is a first pass — tune in-browser.
const toColumns = (
  hotspots: AnnotationHotspotData[],
  prefix: string,
): ProfileColumns => {
  const left: ColumnTooltip[] = [];
  const right: ColumnTooltip[] = [];
  for (const h of hotspots) {
    if (h.cutoutOnly || !h.title) continue;
    const tip: ColumnTooltip = {
      id: `${prefix}-${h.targetId}`,
      title: h.title,
      question: h.body,
      target: h.targetSelectors?.[0] ?? `[data-hotspot="${h.targetId}"]`,
      // Issues: No Renewal Context ends 4px right of the category label
      // ("Communication"), the third item in the publisher • category row.
      ...(prefix === "profile-issue" &&
        h.targetId === "product-identity" && {
          target: `[data-hotspot="product-identity"] > :nth-child(2) > :first-child > :nth-child(3)`,
          anchor: "right" as const,
        }),
      // Final design: Opportunity Breakdown gets a vertical line on the right
      // edge of the Unassigned Waste tile; the connector attaches to its centre.
      ...(prefix === "profile-final" &&
        h.targetId === "opportunity-breakdown" && {
          spanLine: {
            from: `[data-hotspot="opportunity-breakdown"] > :nth-child(2)`,
            to: `[data-hotspot="opportunity-breakdown"] > :nth-child(2)`,
            axis: "right" as const,
          },
        }),
      // Final design: Time-to-Insight ends 4px right of the Utilization Rate tag.
      ...(prefix === "profile-final" &&
        h.targetId === "status-tags" && {
          target: `[data-hotspot="status-tags"] > :nth-child(3) [class*="valueRow"] > :last-child`,
          anchor: "boxRight" as const,
        }),
      // Final design: Renewal ends 4px right of its info icon.
      ...(prefix === "profile-final" &&
        h.targetId === "renewal" && {
          target: `[data-hotspot="renewal"] [class*="labelRow"] > :last-child`,
          anchor: "right" as const,
        }),
      // Final design: these four end 4px left of their card's label.
      ...(prefix === "profile-final" &&
        FINAL_LABEL_TARGETS[h.targetId] && {
          target: FINAL_LABEL_TARGETS[h.targetId],
          anchor: "left" as const,
        }),
      // Issues: Mixed Metrics gets a vertical line down the left of the card,
      // from "Total Annual Spend" to the Unassigned swatch; the connector
      // attaches to its centre.
      ...(prefix === "profile-issue" &&
        h.targetId === "mixed-metrics" && {
          spanLine: {
            from: `[data-hotspot="total-annual-spend"] > :first-child`,
            to: `[data-hotspot="legend-unassigned"] > :first-child > :first-child`,
            axis: "left" as const,
            // Left edge shared by the cards and the utilization bar.
            alignTo: `[data-hotspot="utilization-summary"]:not([class])`,
          },
        }),
      // Issues: Low Visibility ends 4px left of the "Underutilized License Cost" label.
      ...(prefix === "profile-issue" &&
        h.targetId === "cost-impact" && {
          target: `[data-hotspot="cost-impact"] > :first-child`,
          anchor: "left" as const,
        }),
      // Issues: the Ownership connector ends 4px left of the "Primary Owner" label.
      ...(prefix === "profile-issue" &&
        h.targetId === "ownership" && {
          target: `[data-hotspot="ownership"] > :first-child > :first-child`,
          anchor: "left" as const,
        }),
    };
    (h.flip ? left : right).push(tip);
  }
  // Issues: No Renewal Context stays at the top of the right column; Mixed
  // Metrics is pinned to its bottom.
  if (prefix === "profile-issue") {
    const top = right.filter((t) => t.id.endsWith("-product-identity"));
    const rest = right.filter((t) => !t.id.endsWith("-product-identity"));
    // Low Visibility (cost-impact) is pinned to the bottom of the left column.
    const lowVis = left.filter((t) => t.id.endsWith("-cost-impact"));
    const leftTop = left.filter((t) => !t.id.endsWith("-cost-impact"));
    return {
      left: [leftTop, lowVis],
      right: [top, rest],
      centerMiddleLeft: "bottom",
      centerMiddleRight: "bottom",
    };
  }
  // Final design: each column's tooltips grouped and centred vertically,
  // except Renewal (pinned top of the right column) and Reclaimable Total
  // (pinned bottom left). Opportunity Breakdown + Time-to-Insight are grouped
  // and centred in the right column.
  if (prefix === "profile-final") {
    // Left column: the rest centred, Reclaimable Total pinned bottom (the
    // empty first group keeps the centred one in the middle row).
    const leftBottom = left.filter((t) => t.id.endsWith("-reclaimable-total"));
    const leftMiddle = left.filter((t) => !t.id.endsWith("-reclaimable-total"));
    const top = right.filter((t) => t.id.endsWith("-renewal"));
    const middle = right.filter((t) => !t.id.endsWith("-renewal"));
    return {
      left: [[], leftMiddle, leftBottom],
      right: [top, middle],
      centerMiddleLeft: true,
      centerMiddleRight: true,
    };
  }
  return { left: [left], right: [right] };
};

// Final Design: the label each tooltip's connector points at (by hotspot id).
const FINAL_LABEL_TARGETS: Record<string, string> = {
  // "Vendor: …" text in the identity block.
  "vendor-contact": `[data-hotspot="vendor-contact"] > :nth-child(2) > :first-child`,
  // The "Opportunity" card title (first paragraph in the card).
  "opportunity-summary": `[data-hotspot="opportunity-summary"] p`,
  // The "Licenses Purchased" card title.
  "licenses-purchased": `[data-hotspot="licenses-purchased"] > :first-child > :first-child`,
  // The "Utilization Status" card title.
  "utilization-status": `[data-hotspot="utilization-status"] > :first-child`,
  // The "Unused Licenses (Inactive + Unassigned)" label.
  "reclaimable-total": `[data-hotspot="reclaimable-total"] > :first-child`,
};

const ISSUES_COLUMNS = toColumns(ISSUES_PROFILE_HOTSPOTS, "profile-issue");
const FINAL_COLUMNS = toColumns(FINAL_PROFILE_HOTSPOTS, "profile-final");

// Marks this frame for the page-center line that starts below it.
const DESIGN_FRAME = { "data-profile-design-embed": "" };

export default function SoftwareProfileDesignMap() {
  const [designIndex, setDesignIndex] = useState(0); // Issues Identified first
  return (
    <>
      <PrototypeTabs
        items={DESIGN_TABS}
        value={designIndex}
        onChange={(next) => next !== null && setDesignIndex(next)}
        deselectable={false}
        slideDuration={0.25}
        trailingDelay={0.05}
        fadeDuration={0.2}
        slideEase="power2.inOut"
        className={styles.tabsRow}
        data-profile-tabs-below
      />
      {designIndex === 0 ? (
        <ProfileDrawerFrame
          key="issues"
          frameProps={DESIGN_FRAME}
          columns={ISSUES_COLUMNS}
          page={<AllSoftwareLegacy hideRegionFilter finalFilterButton />}
        >
          <SoftwareProfileIssuesMap hotspots={[]} drawer />
        </ProfileDrawerFrame>
      ) : (
        <ProfileDrawerFrame
          key="final"
          frameProps={DESIGN_FRAME}
          columns={FINAL_COLUMNS}
          page={<AllSoftwareScreen hideRegionFilter onNavigate={() => {}} />}
        >
          <SoftwareProfileFinalMap hotspots={[]} hideDistribution drawer />
        </ProfileDrawerFrame>
      )}
    </>
  );
}
