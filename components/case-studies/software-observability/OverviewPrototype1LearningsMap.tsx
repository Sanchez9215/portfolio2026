"use client";

import { OVERVIEW_EMBED_NATIVE_HEIGHT } from "./overviewEmbed";
import { useRef } from "react";
import LiveEmbed from "@/components/LiveEmbed";
import OverviewLegacy from "@/design-systems/xops/legacy/OverviewLegacy";
import AnnotationConnectorHotspot, {
  AnnotationHotspotData,
} from "./AnnotationConnectorHotspot";
import {
  ColumnTooltip,
  ConnectorLayer,
  TooltipColumn,
} from "./OverviewPrototype1QuestionsMap";
import styles from "./OverviewPrototype1QuestionsMap.module.css";

// Static, all-at-once learnings over the legacy Overview embed — the same
// elements and connector style as OverviewPrototypeHotspots.tsx's Prototype 1
// hotspots, showing each learning as the tooltip's body. title = the element,
// body = what the review taught. label/insightLabel/insight are unused but
// required by AnnotationHotspotData's shape. Stage-Level Alerting and
// Over-Assignment are intentionally not shown.
const NO_INSIGHT = { label: "", insightLabel: "", insight: "" };

const LEARNING_HOTSPOTS: AnnotationHotspotData[] = [
  {
    ...NO_INSIGHT,
    targetId: "geographic-filtering",
    flip: true,
    title: "Region & Org Structure Filters",
    body: "Compliance and usage terms vary by region. Without legal expertise and full visibility into those differences, regional filtering could mislead teams.",
  },
  {
    // First hotspot sharing the License Overview cutout — defines its
    // padding/radius.
    ...NO_INSIGHT,
    targetId: "licensing-model-breakdown",
    spotlightId: "license-overview",
    spotlightPadding: 0,
    spotlightRadius: 12,
    flip: true,
    flipVertical: true,
    title: "Licensing Model Breakdown",
    body: "Cost and risk depend on how software is licensed (subscriptions, one-time purchases, usage-based terms), and I had only shown a basic Commercial vs. Open Source split.",
  },
  {
    ...NO_INSIGHT,
    targetId: "expiring-licenses",
    spotlightId: "license-overview",
    flip: true,
    flipVertical: true,
    title: "Expiring Licenses",
    body: "Individual license expirations were not accurate to how things worked. Renewal planning was driven by the multi-year contracts established (end dates, true-up windows, renewal terms).",
  },
  {
    ...NO_INSIGHT,
    targetId: "inactivity-threshold",
    spotlightId: "usage-overview",
    spotlightPadding: 0,
    spotlightRadius: 12,
    title: "Inactivity Threshold",
    body: "A consistent baseline mattered more than precision per title at this phase, which could come later through configurability.",
  },
  {
    ...NO_INSIGHT,
    // Spotlight stays on the whole Compliance card; the connector anchors at
    // its Compliant legend row.
    targetId: "compliant-legend",
    spotlightId: "compliance-granularity",
    spotlightPadding: 0,
    spotlightRadius: 12,
    flip: true,
    title: "Compliance Granularity",
    body: "Compliance was more complex than basic status label. Operators needed specific root conditions to direct action.",
  },
  {
    ...NO_INSIGHT,
    targetId: "lifecycle-stage-terms",
    spotlightId: "lifecycle-stage-scope",
    spotlightPadding: 0,
    spotlightRadius: 12,
    // Cutout runs through the table's first 5 rows only.
    spotlightBottomSelector: "table tbody tr:nth-child(5)",
    flip: true,
    title: "Lifecycle Stages",
    body: "There was no single standard for lifecycle stages. Tools and organizations each named and divided them differently, so the set needed terminology general enough to fit across organizations.",
  },
];

// The old in-embed tooltips (LEARNING_HOTSPOTS above) are kept, not deleted,
// but no longer rendered — the learnings now show in the same flanking tooltip
// columns and connectors as the Prototype 1 questions map (reused from
// OverviewPrototype1QuestionsMap). Each learning's text goes in the tooltip's
// body line (`question` field); no role tags. The spotlight cutouts are gone.
const SHOW_LEGACY_HOTSPOTS = false;

const byId = (id: string) => LEARNING_HOTSPOTS.find((h) => h.targetId === id)!;

const learningTip = (id: string, target: string): ColumnTooltip => {
  const h = byId(id);
  return { id, target, title: h.title, question: h.body };
};

const LEFT_TOOLTIPS: ColumnTooltip[][] = [
  [
    learningTip("geographic-filtering", '[data-hotspot="geographic-filtering"]'),
    learningTip(
      "licensing-model-breakdown",
      '[data-hotspot="licensing-model-breakdown"]',
    ),
    {
      ...learningTip(
        "inactivity-threshold",
        // Inactive row's colour swatch (legend > row > label group > swatch),
        // marker on the swatch's left.
        '[data-hotspot="license-utilization"] + * + * > :nth-child(2) > :first-child > :first-child',
      ),
      anchor: "left",
    },
    {
      ...learningTip(
        "compliant-legend",
        // The Compliance card's title label (card > header > title), marker on
        // its left.
        '[data-hotspot="compliance-granularity"] > :first-child > :first-child > :first-child',
      ),
      anchor: "left",
    },
  ],
  [
    {
      // The lifecycle card's title ("Software By Lifecycle Stage"), marker on
      // its left.
      ...learningTip(
        "lifecycle-stage-terms",
        '[data-hotspot="lifecycle-stage-scope"] > p',
      ),
      anchor: "left",
    },
  ],
];

// Expiring Licenses hidden: its target (the expiring banner) isn't shown in
// the embed (OverviewLegacy's SHOW_EXPIRING_BANNER=false). Nothing else is on
// the right for now.
// learningTip("expiring-licenses", '[data-hotspot="expiring-licenses"]'),
const RIGHT_TOOLTIPS: ColumnTooltip[][] = [];

export default function OverviewPrototype1LearningsMap() {
  const embedWrapperRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <TooltipColumn side="left" groups={LEFT_TOOLTIPS} />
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
          {SHOW_LEGACY_HOTSPOTS && (
            <AnnotationConnectorHotspot
              cardStyle
              accentColor="var(--color-grey-700)"
              containerRef={embedWrapperRef}
              nativeWidth={1440}
              hotspots={LEARNING_HOTSPOTS}
            />
          )}
        </div>
      </div>
      <TooltipColumn side="right" groups={RIGHT_TOOLTIPS} />
      <ConnectorLayer tips={[...LEFT_TOOLTIPS, ...RIGHT_TOOLTIPS].flat()} />
    </>
  );
}
