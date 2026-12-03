"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import proto from "./OverviewPrototype1QuestionsMap.module.css";
import { DOT_R, MARKER_GAP, elbowPath } from "./connectorPath";
import styles from "./FrameworkLevelCallouts.module.css";

// A column of always-on tooltips in the Prototype 1 / Learnings style: a dot
// beside the title (on the figure-facing side), the body below, and a connector
// from that dot to its target — horizontal, a 45° diagonal, then a vertical
// tail, rounded elbows, ending in a marker dot MARKER_GAP off the target (see
// connectorPath.ts). Cards are in normal flow (flex column, fixed gap) and the
// connectors are measured from them, so card heights can change freely. On the
// left side the text is right-aligned so the dot sits against the edge the
// connector starts at.
// A static target (`targetX`) ends at the label's own height, so its connector
// is a straight line; a tracked target (`track`, e.g. the floating cube) is
// redrawn every frame, so its diagonal and tail follow it.
// Dot box is 20px with the 4px dot centred; it hangs 8px outside the column
// edge, so the dot's centre is 2px inside that edge.
const DOT_CENTER_INSET = 2;

export type FrameworkLevelCallout = {
  title: string;
  body: string;
  /** x (container-local px) where this connector ends, given the label's y. */
  targetX: (labelY: number) => number;
  /** Overrides targetX: the marker's exact position (container-local px, gap
   *  already applied) for a fixed target point. */
  targetPoint?: { x: number; y: number };
  /** For a target that moves (e.g. a floating cube): returns its live point
   *  (container-local px) every frame — x is the target's edge facing the
   *  column, y its centre. The connector bends to follow it; the card stays
   *  put. */
  track?: () => { x: number; y: number } | null;
  /** The tracked point is the marker's exact position (no gap applied). */
  trackOnTarget?: boolean;
};

export default function FrameworkLevelCallouts({
  items,
  side,
  edgeX,
  centerY,
  width = 232,
  gap = 32,
  alignLabel,
  topAlign,
  offsetX = 0,
  centerFrom,
}: {
  items: FrameworkLevelCallout[];
  /** Which side of the figure the column sits on. */
  side: "left" | "right";
  /** x of the column's near edge (the edge facing the figure). */
  edgeX: number;
  /** y the column is vertically centered on. */
  centerY: number;
  width?: number;
  gap?: number;
  /** Pins one item's label to a y instead of centering the whole column. */
  alignLabel?: { index: number; y: number };
  /** Pins the column's top to this y (container-local px). The connector ends
   *  stay where the centred layout (centerY) puts them, so each connector
   *  angles from its card to its target. */
  topAlign?: number;
  /** x offset (px) from the container's left edge to the figure's own origin,
   *  for when the figure is centred in a wider container. All other x values
   *  are in the figure's coordinates. */
  offsetX?: number;
  /** Index of the first card of a trailing group that is vertically centred on
   *  centerY (the cards before it stay stacked from the top). */
  centerFrom?: number;
}) {
  const columnRef = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<
    { d: string; end: { x: number; y: number } }[]
  >([]);
  const [top, setTop] = useState<number | null>(null);
  // Extra space above the centred group's first card.
  const [pairMargin, setPairMargin] = useState(0);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const markerRefs = useRef<(SVGCircleElement | null)[]>([]);
  // Each connector's start (the dot's centre), in container-local px.
  const startsRef = useRef<{ x: number; y: number }[]>([]);

  // The connector runs from the callout toward the figure.
  const dir: 1 | -1 = side === "left" ? 1 : -1;
  const startX = side === "right" ? edgeX + DOT_CENTER_INSET : edgeX - DOT_CENTER_INSET;
  // The marker sits off the target on the callout's side.
  const markerOffset = (side === "right" ? 1 : -1) * (MARKER_GAP + DOT_R);

  useLayoutEffect(() => {
    const column = columnRef.current;
    if (!column) return;
    const titleOf = (n: number) => {
      const card = column.children[n] as HTMLElement | undefined;
      const title = card?.querySelector<HTMLElement>("[data-callout-title]");
      return card && title ? { card, title } : null;
    };
    const measure = () => {
      // Card tops are computed from the cards' own heights (not their live
      // offsets), so the centring margin below can't feed back into them.
      const heights = items.map(
        (_, n) => (column.children[n] as HTMLElement | undefined)?.offsetHeight ?? 0,
      );
      const naturalTop: number[] = [];
      let acc = 0;
      heights.forEach((h, n) => {
        naturalTop[n] = acc;
        acc += h + gap;
      });
      const naturalHeight = acc - gap;
      const titleCenter = (n: number) => {
        const t = titleOf(n);
        return t ? t.title.offsetTop + t.title.offsetHeight / 2 : 0;
      };
      const centeredTop = alignLabel
        ? alignLabel.y - (naturalTop[alignLabel.index] + titleCenter(alignLabel.index))
        : centerY - naturalHeight / 2;
      const columnTop = topAlign ?? centeredTop;
      setTop(columnTop);
      // The trailing group is centred on centerY (never above its natural spot).
      let margin = 0;
      if (centerFrom !== undefined && centerFrom < items.length) {
        const groupHeight = naturalHeight - naturalTop[centerFrom];
        margin = Math.max(
          0,
          centerY - groupHeight / 2 - columnTop - naturalTop[centerFrom],
        );
      }
      setPairMargin(margin);
      const starts: { x: number; y: number }[] = [];
      const next = items.map((item, n) => {
        const t = titleOf(n);
        if (!t) return { d: "", end: { x: 0, y: 0 } };
        const cardTop =
          naturalTop[n] + (centerFrom !== undefined && n >= centerFrom ? margin : 0);
        const sy = columnTop + cardTop + titleCenter(n);
        // Start at the dot's real centre (it sits right beside the title).
        const dot = t.card.querySelector<HTMLElement>("[data-callout-dot]");
        const sx = dot
          ? (side === "right" ? edgeX : edgeX - width) +
            dot.offsetLeft +
            dot.offsetWidth / 2
          : startX;
        starts[n] = { x: sx, y: sy };
        // Target: where the label's own height meets the shape in the centred
        // layout (the card itself may be pinned elsewhere).
        const ty = centeredTop + naturalTop[n] + titleCenter(n);
        const end = item.targetPoint ?? {
          x: item.targetX(ty) + markerOffset,
          y: ty,
        };
        return { d: elbowPath(sx, sy, end.x, end.y, dir), end };
      });
      startsRef.current = starts;
      setPaths(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(column);
    return () => observer.disconnect();
  }, [items, side, edgeX, centerY, width, gap, alignLabel, topAlign, centerFrom, startX, markerOffset, dir]);

  // Tracked connectors are redrawn every frame straight on the path/marker
  // elements (no React state), following their moving target.
  useEffect(() => {
    if (!items.some((item) => item.track)) return;
    const update = () => {
      items.forEach((item, n) => {
        const point = item.track?.();
        const start = startsRef.current[n];
        const path = pathRefs.current[n];
        const marker = markerRefs.current[n];
        if (!point || !start || !path || !marker) return;
        const ex = point.x + (item.trackOnTarget ? 0 : markerOffset);
        path.setAttribute("d", elbowPath(start.x, start.y, ex, point.y, dir));
        marker.setAttribute("cx", String(ex));
        marker.setAttribute("cy", String(point.y));
      });
    };
    gsap.ticker.add(update);
    return () => gsap.ticker.remove(update);
  }, [items, markerOffset, dir]);

  return (
    <>
      <div
        ref={columnRef}
        className={styles.column}
        style={{
          left: offsetX + (side === "right" ? edgeX : edgeX - width),
          top: top ?? 0,
          width,
          gap,
          visibility: top === null ? "hidden" : undefined,
        }}
      >
        {items.map((item, n) => (
          <div
            key={item.title}
            style={
              centerFrom !== undefined && n === centerFrom
                ? { marginTop: pairMargin }
                : undefined
            }
            className={`${styles.card} ${
              side === "right" ? styles.cardRight : styles.cardLeft
            }`}
          >
            <div className={styles.head}>
              {side === "right" && (
                <span
                  className={proto.tooltipDot}
                  data-callout-dot
                  aria-hidden="true"
                />
              )}
              <p className={proto.tooltipTitle} data-callout-title>
                {item.title}
              </p>
              {side === "left" && (
                <span
                  className={proto.tooltipDot}
                  data-callout-dot
                  aria-hidden="true"
                />
              )}
            </div>
            <p className={proto.tooltipQuestion}>{item.body}</p>
          </div>
        ))}
      </div>
      <svg
        className={styles.lines}
        style={{ transform: `translateX(${offsetX}px)` }}
        fill="none"
        aria-hidden="true"
      >
        {paths.map((p, n) => (
          <g key={n}>
            <path
              ref={(el) => {
                pathRefs.current[n] = el;
              }}
              className={proto.connectorPath}
              d={p.d}
            />
            <circle
              ref={(el) => {
                markerRefs.current[n] = el;
              }}
              className={proto.connectorDot}
              cx={p.end.x}
              cy={p.end.y}
              r={DOT_R}
            />
          </g>
        ))}
      </svg>
    </>
  );
}
