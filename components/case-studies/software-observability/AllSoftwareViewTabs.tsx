"use client";

import { useLayoutEffect, useRef, useState } from "react";
import LazyMount from "@/components/LazyMount";
import PrototypeTabs from "@/components/PrototypeTabs";
import AllSoftwareLegacyEmbed from "./AllSoftwareLegacyEmbed";
import AllSoftwareFinalOverflowEmbed from "./AllSoftwareFinalOverflowEmbed";
import EmbedSwitch from "./EmbedSwitch";
// Same tab row and frame as the Overview prototypes.
import styles from "./OverviewPrototype1QuestionsMap.module.css";
import {
  ConnectorLayer,
  TooltipColumn,
  type ColumnTooltip,
} from "./OverviewPrototype1QuestionsMap";
import { DOT_R, MARKER_GAP } from "./connectorPath";

// Prototype 01 (the legacy page) or the final design below the row, crossfaded.
// Prototype 01 is selected on load and one tab is always selected.
const TABS = ["Prototype 1", "Final Design"];

// Prototype 01's "issues identified" tooltips, in the Overview prototypes'
// column + connector style (copy from AllSoftwareIssuesMap). Targets are
// scoped to the legacy frame; column numbers are AllSoftwareLegacy's
// (1 Software, 2 Publisher, 3 Vendor, 4 Category, 5 Total Spend, 6 Licenses
// Purchased, 7 Utilization, 8 Inactive, 9 Renewal). Placement is a first pass —
// tune in-browser.
const LEGACY = "[data-legacy-frame]";

// Disconnected Metrics spans columns 5-8: the dot sits just above the middle of
// that span, centred on the header row's top edge (where its line also sits).
const metricsSpanTop: ColumnTooltip["resolveTarget"] = (_start, o) => {
  const a = document.querySelector(`${LEGACY} th:nth-child(5)`);
  const b = document.querySelector(`${LEGACY} th:nth-child(8)`);
  if (!a || !b) return null;
  const ra = a.getBoundingClientRect();
  const rb = b.getBoundingClientRect();
  return {
    x: (ra.left + rb.right) / 2 - o.left,
    y: ra.top - o.top,
  };
};

// System Wide Scaling's connector runs level from its dot and ends on the
// vertical span (8px right of the Renewal column's outside edge). If the
// dot is above or below the span, it ends on the nearest end instead.
const renewalColumnSide: ColumnTooltip["resolveTarget"] = (dot, o) => {
  const first = document.querySelector(
    `${LEGACY} tbody tr:first-child td:nth-child(9)`,
  );
  const last = symantecRenewalCell(document.body);
  if (!first || !last) return null;
  const rf = first.getBoundingClientRect();
  const rl = last.getBoundingClientRect();
  const top = rf.top - o.top;
  const bottom = rl.bottom - o.top;
  return {
    x: rf.right + MARKER_GAP * 2 - o.left,
    y: Math.min(bottom, Math.max(top, dot.y)),
  };
};

// The Renewal cell of the row named "Symantec Endpoint Security".
const symantecRenewalCell = (root: HTMLElement) => {
  const rows = Array.from(
    root.querySelectorAll<HTMLElement>(`${LEGACY} tbody tr`),
  );
  const row = rows.find((r) =>
    r.querySelector("td")?.textContent?.includes("Symantec Endpoint Security"),
  );
  return row?.querySelector<HTMLElement>("td:nth-child(9)") ?? null;
};

// Renewal's marker sits MARKER_GAP right of the header's sort button, centred
// on it.
const renewalSortRight: ColumnTooltip["resolveTarget"] = (_start, o) => {
  const sort = document.querySelector(
    `${LEGACY} th:nth-child(9) [class*="sortIconButton"]`,
  );
  if (!sort) return null;
  const r = sort.getBoundingClientRect();
  return {
    x: r.right + MARKER_GAP + DOT_R - o.left,
    y: r.top + r.height / 2 - o.top,
  };
};

const LEFT_TOOLTIPS: ColumnTooltip[][] = [
  [
    {
      id: "all-software-product-identification",
      title: "Product Identification",
      question:
        "Without strong visual cues or clear identifiers, users had to pause and interpret instead of immediately recognizing the product they were reviewing.",
      // The "Software" label itself (hashed class, so matched by substring).
      target: `${LEGACY} th:nth-child(1) [class*="headerLabelGroup"]`,
      anchor: "left",
    },
  ],
];

const RIGHT_TOOLTIPS: ColumnTooltip[][] = [
  [
    {
      id: "all-software-disconnected-metrics",
      title: "Disconnected Metrics",
      question:
        "Too many numbers, not enough meaning. Metrics shown without relationship context failed to guide decisions or communicate value.",
      target: `${LEGACY} th:nth-child(8)`,
      anchor: "center",
      resolveTarget: metricsSpanTop,
      // Total Spend (column 5) to Inactive (column 8), level with the dot.
      spanLine: {
        from: `${LEGACY} th:nth-child(5) [class*="headerLabelGroup"]`,
        to: `${LEGACY} th:nth-child(8) [class*="headerLabelGroup"]`,
        axis: "horizontal",
      },
    },
    {
      id: "all-software-renewal",
      title: "Renewal",
      question:
        "A date alone doesn't reveal whether something is approaching, at risk, or past due, forcing users to interpret urgency mentally.",
      target: `${LEGACY} th:nth-child(9)`,
      resolveTarget: renewalSortRight,
    },
    {
      id: "all-software-system-wide-scaling",
      title: "System Wide Scaling",
      question:
        "As software data evolved to support additional personas, tables would eventually overflow pushing key information into horizontal scroll. This was already visible in other lifecycle views and needed a scalable fix.",
      target: `${LEGACY} th:nth-child(8) [class*="headerLabelGroup"]`,
      anchor: "center",
      resolveTarget: renewalColumnSide,
      // Down the outside (right) edge of the Renewal column, first row to the
      // Symantec Endpoint Security row.
      spanLine: {
        from: `${LEGACY} tbody tr:first-child td:nth-child(9)`,
        to: symantecRenewalCell,
        axis: "vertical",
      },
    },
  ],
];

// The Final Design tab's tooltips, from the Table Anatomy copy. Targets are
// scoped to the final frame; column numbers are softwareColumns' (1 Software,
// 2 Vendor, 3 Category, 4 Opportunity, 5 Assigned, 6 Utilization, 7 Renewal,
// 8 Total Spend, 9 Licenses Purchased). Placement is a first pass — tune
// in-browser.
const FINAL = "[data-final-frame]";

// Marker centred on a header cell's top border, at the middle of its label.
const headerTopEdge =
  (column: number): ColumnTooltip["resolveTarget"] =>
  (_start, o) => {
    const th = document.querySelector(`${FINAL} th:nth-child(${column})`);
    const label = th?.querySelector('[class*="headerLabelGroup"]');
    if (!th || !label) return null;
    const rt = th.getBoundingClientRect();
    const rl = label.getBoundingClientRect();
    return { x: rl.left + rl.width / 2 - o.left, y: rt.top - o.top };
  };

const FINAL_LEFT_TOOLTIPS: ColumnTooltip[][] = [
  [
    {
      id: "final-vendor",
      title: "Vendor",
      question:
        "Vendor provides instant procurement context, helping teams link spend, renewals, and contracts without digging through external systems.",
      // The left side of the Vendor header label.
      target: `${FINAL} th:nth-child(2) [class*="headerLabelGroup"]`,
      anchor: "left",
    },
    {
      id: "final-publisher-logo",
      title: "Publisher Logo",
      question:
        "Publisher logos created an immediate visual anchor, helping users recognize the product instantly without needing to read the full text.",
      // The first row's (Microsoft) logo tile.
      target: `${FINAL} tbody tr:first-child td:nth-child(1) > div > :first-child`,
      anchor: "left",
    },
    {
      id: "final-category",
      title: "Category",
      question:
        "Category gives clarity as to what the tool does, reducing interpretation effort and helping identify redundant software.",
      // The left side of the Category header label.
      target: `${FINAL} th:nth-child(3) [class*="headerLabelGroup"]`,
      anchor: "left",
    },
  ],
];

const FINAL_RIGHT_TOOLTIPS: ColumnTooltip[][] = [
  [
    {
      id: "final-opportunity",
      title: "Opportunity",
      question:
        'Introducing a monetary "opportunity" value turned low usage into clear business impact, helping teams quickly understand where savings exist.',
      target: `${FINAL} th:nth-child(4)`,
      anchor: "center",
      resolveTarget: headerTopEdge(4),
    },
    {
      id: "final-utilization-tag",
      title: "Utilization Tag",
      question:
        "Color-coded tags made usage status instantly scannable, without requiring interpretation of raw numbers.",
      target: `${FINAL} th:nth-child(6)`,
      anchor: "center",
      resolveTarget: headerTopEdge(6),
    },
    {
      id: "final-renewal",
      title: "Renewal Date + Countdown",
      question:
        "Pairing renewal dates with a countdown provided urgency at a glance, reducing the cognitive load of mentally calculating proximity.",
      target: `${FINAL} th:nth-child(7)`,
      anchor: "center",
    },
  ],
];

// Prototype 01's frame. The legacy table lays out at 1440 native px and runs
// past the embed's right edge. To fit table + overflow inside the frame at the
// same proportions, the embed's box is narrowed to 1440 / (1440 + overflow) of
// the frame (LiveEmbed scales to its box, so the whole prototype shrinks while
// its layout stays identical). The overflow is measured from the header cells'
// right edges against the embed container, converted to native px (so it doesn't
// change as the box shrinks).
const NATIVE_WIDTH = 1440;

function OverflowFrame({
  frameAttr,
  onOver,
  referenceOver,
  children,
}: {
  /** Reports this frame's measured table overflow (native px). */
  onOver?: (over: number) => void;
  /** Another frame's overflow: this frame's page takes that frame's width. */
  referenceOver?: number;
  /** Which data attribute marks the frame (the page CSS keys off it). */
  frameAttr: "data-legacy-frame" | "data-final-frame";
  /** The embed, or a render function given the native width to lay the page
   *  out at. */
  children: React.ReactNode | ((nativeWidth: number) => React.ReactNode);
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [overNative, setOverNative] = useState(0);
  // Width of the columns the frame sits in (its parent).
  const [columnsWidth, setColumnsWidth] = useState(0);
  // The table's full width from the page's left edge (native px), measured
  // while it overflows, so it doesn't depend on the page's own width.
  const [tableTotal, setTableTotal] = useState(0);

  useLayoutEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    const measure = () => {
      const parentWidth = frame.parentElement?.clientWidth ?? 0;
      setColumnsWidth((prev) =>
        Math.abs(prev - parentWidth) <= 1 ? prev : parentWidth,
      );
      // Measured against the canvas's *actual* rendered scale (its bounding
      // width vs its layout width), not the scale the container implies, so a
      // frame resize mid-transform can't skew the result and feed back into
      // the frame's own width.
      const canvas = frame.querySelector<HTMLElement>(
        '[class*="LiveEmbed_canvas"]',
      );
      const cells = frame.querySelectorAll<HTMLElement>("th");
      if (!canvas || cells.length === 0) return;
      const box = canvas.getBoundingClientRect();
      if (!box.width || !canvas.offsetWidth) return;
      const scale = box.width / canvas.offsetWidth;
      let right = 0;
      cells.forEach((c) => {
        right = Math.max(right, c.getBoundingClientRect().right);
      });
      const over = Math.max(
        0,
        Math.round((right - box.left) / scale - canvas.offsetWidth),
      );
      // How far the table's last column runs past the table's own rounded box
      // (native px): the outline and corner rounding extend by this much.
      const wrapper = frame.querySelector<HTMLElement>('[class*="Table_wrapper"]');
      if (wrapper) {
        const spill = Math.max(
          0,
          Math.round((right - wrapper.getBoundingClientRect().right) / scale),
        );
        frame.style.setProperty("--table-spill", String(spill));
      }
      if (over > 2) {
        const total = Math.round((right - box.left) / scale);
        setTableTotal((prev) => (Math.abs(prev - total) <= 2 ? prev : total));
      }
      // Ignore 1-2px jitter so rounding can't ping-pong the layout.
      setOverNative((prev) => (Math.abs(prev - over) <= 2 ? prev : over));
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(frame);
    // The embed mounts lazily, after this frame.
    const mutation = new MutationObserver(measure);
    mutation.observe(frame, { childList: true, subtree: true });
    return () => {
      resize.disconnect();
      mutation.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    onOver?.(overNative);
  }, [overNative, onOver]);

  const fit = NATIVE_WIDTH / (NATIVE_WIDTH + overNative);

  // A frame given a reference overflow takes that frame's page width. Its own
  // overflow is larger, so its page is laid out wider (the page gains what the
  // overflow loses, so page + overflow stays constant) and the whole thing
  // scales down until page + overflow fit the columns. The constant is the
  // table's measured full width. Frame inset = 16px
  // padding + 1px border per side.
  let nativeWidth = NATIVE_WIDTH;
  if (referenceOver !== undefined && columnsWidth > 0 && tableTotal > 0) {
    const inset = 17;
    const referenceContent =
      ((columnsWidth - inset) * NATIVE_WIDTH) / (NATIVE_WIDTH + referenceOver);
    const total = tableTotal;
    nativeWidth = Math.min(
      4 * NATIVE_WIDTH,
      Math.max(
        NATIVE_WIDTH,
        Math.round((referenceContent * total) / (columnsWidth - inset)),
      ),
    );
  }

  return (
    <div
      ref={ref}
      className={styles.frame}
      {...{ [frameAttr]: "" }}
      style={
        {
          "--over-native": overNative,
          "--frame-over": referenceOver ?? overNative,
          "--native-scale": nativeWidth / NATIVE_WIDTH,
        } as React.CSSProperties
      }
    >
      <div style={{ width: `${fit * 100}%` }}>
        {typeof children === "function" ? children(nativeWidth) : children}
      </div>
    </div>
  );
}

// Renders the tab row and the embed as two siblings so the section's grid
// places each one.
export default function AllSoftwareViewTabs() {
  const [index, setIndex] = useState(0);
  // Prototype 1's measured overflow sets the page width of both frames.
  const [legacyOver, setLegacyOver] = useState(0);
  return (
    <>
      <PrototypeTabs
        items={TABS}
        value={index}
        onChange={(next) => next !== null && setIndex(next)}
        deselectable={false}
        slideDuration={0.25}
        trailingDelay={0.05}
        fadeDuration={0.2}
        slideEase="power2.inOut"
        className={styles.tabsRow}
        data-prototype-tabs
      />
      <EmbedSwitch
        data-all-software-embed
        index={index}
        layers={[
          <OverflowFrame
            key="legacy"
            frameAttr="data-legacy-frame"
            onOver={setLegacyOver}
          >
            <LazyMount>
              <AllSoftwareLegacyEmbed />
            </LazyMount>
          </OverflowFrame>,
          <OverflowFrame
            key="final"
            frameAttr="data-final-frame"
            referenceOver={legacyOver || undefined}
          >
            {(nativeWidth) => (
              <LazyMount>
                <AllSoftwareFinalOverflowEmbed nativeWidth={nativeWidth} />
              </LazyMount>
            )}
          </OverflowFrame>,
        ]}
      />
      {index === 0 && (
        <>
          <TooltipColumn side="left" groups={LEFT_TOOLTIPS} />
          <TooltipColumn side="right" groups={RIGHT_TOOLTIPS} />
          <ConnectorLayer tips={[...LEFT_TOOLTIPS, ...RIGHT_TOOLTIPS].flat()} />
        </>
      )}
      {index === 1 && (
        <>
          <TooltipColumn side="left" groups={FINAL_LEFT_TOOLTIPS} />
          <TooltipColumn side="right" groups={FINAL_RIGHT_TOOLTIPS} />
          <ConnectorLayer
            tips={[...FINAL_LEFT_TOOLTIPS, ...FINAL_RIGHT_TOOLTIPS].flat()}
          />
        </>
      )}
    </>
  );
}
