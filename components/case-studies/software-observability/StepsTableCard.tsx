"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import Label from "@/components/Label";
import { DOT_R, roundedPath } from "./connectorPath";
import styles from "./StepsTableCard.module.css";

// Space between a connector's dot and the number it meets, at either end.
const END_GAP = 8;

export interface StepsTableRow {
  title: string;
  body: string;
}

// One core value step card's table (CoreValueCard) per step, staggered down and
// to the right across the container's width: a step number (01, 02, 03) and the step's label above
// its cell (outside it, like the column headers in the core value cards) and its text
// inside, at 14px. Curved connectors run from each cell's right edge to the next
// cell's left edge, measured from the real rects.
// `variant="flow"` swaps each step's table for the core value flow steps' text
// block: the number over the label, then the body, with no table or cell around
// it. Layout and connectors are the same.
export default function StepsTableCard({
  rows,
  variant = "table",
  ...rest
}: {
  rows: StepsTableRow[];
  variant?: "table" | "flow";
} & React.HTMLAttributes<HTMLDivElement>) {
  const hostRef = useRef<HTMLDivElement>(null);
  const arrowId = useId();
  const [paths, setPaths] = useState<
    { d: string; x1: number; y1: number; x: number; y: number }[]
  >([]);

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const measure = () => {
      const origin = host.getBoundingClientRect();
      // Flow steps connect number to number; table steps, cell to cell.
      const targets = host.querySelectorAll<HTMLElement>(
        variant === "flow" ? "[data-step-num]" : "[data-step-cell]",
      );
      const cells = Array.from(targets).map((el) => el.getBoundingClientRect());
      // Flow steps: the line runs level out of the number, across the empty
      // space beside it, and only turns once it has cleared the step's text
      // block (so it never crosses the text) — one level run and one angled run, the bend rounded like the tooltips'.
      const blocks = Array.from(
        host.querySelectorAll<HTMLElement>("[data-step-cell]"),
      ).map((el) => el.getBoundingClientRect());
      const next: {
        d: string;
        x1: number;
        y1: number;
        x: number;
        y: number;
      }[] = [];
      for (let i = 0; i < cells.length - 1; i++) {
        const a = cells[i];
        const b = cells[i + 1];
        // 4px clear of the numbers at both ends; each dot's edge is the one
        // that sits 4px from its number.
        const x1 = a.right - origin.left + END_GAP + DOT_R;
        const y1 = a.top + a.height / 2 - origin.top;
        const x2 = b.left - origin.left - END_GAP - DOT_R;
        const y2 = b.top + b.height / 2 - origin.top;
        if (variant === "flow" && blocks[i]) {
          const xc = Math.max(x1, blocks[i].right - origin.left);
          // One level run and one diagonal into the next number: at 45° when
          // there's room, otherwise steeper — the diagonal never starts before
          // the text block's edge.
          const hx = Math.max(xc, x2 - (y2 - y1));
          next.push({
            d: roundedPath([
              { x: x1, y: y1 },
              { x: hx, y: y1 },
              { x: x2, y: y2 },
            ]),
            x1,
            y1,
            x: x2,
            y: y2,
          });
          continue;
        }
        const mid = (x1 + x2) / 2;
        next.push({
          d: `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`,
          x1,
          y1,
          x: x2,
          y: y2,
        });
      }
      setPaths(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    document.fonts?.ready?.then(measure);
    return () => ro.disconnect();
  }, [rows, variant]);

  return (
    <div
      {...rest}
      ref={hostRef}
      className={styles.steps}
      style={{ "--steps-count": rows.length } as React.CSSProperties}
    >
      {rows.map((row, index) =>
        variant === "flow" ? (
          <div key={row.title} className={styles.flowStep}>
            <div className={styles.flowContent} data-step-cell>
              <div className={styles.flowHead}>
                <span data-step-num>
                  <Label size="sm">{String(index + 1).padStart(2, "0")}</Label>
                </span>
                <Label size="sm">{row.title}</Label>
              </div>
              <p className={styles.flowBody}>{row.body}</p>
            </div>
          </div>
        ) : (
          <div key={row.title} className={styles.table}>
            <div className={styles.head}>
              <span className={styles.badge}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className={styles.title}>{row.title}</p>
            </div>
            <div className={styles.row} data-step-cell>
              <p className={styles.body}>{row.body}</p>
            </div>
          </div>
        ),
      )}
      <svg className={styles.connectors} aria-hidden="true">
        {/* Filled triangular arrowhead at the end of each connector, pointing the way the
            steps run; orient="auto" follows the line's last segment. */}
        <defs>
          <marker
            id={arrowId}
            markerUnits="userSpaceOnUse"
            markerWidth="8"
            markerHeight="8"
            refX="8"
            refY="4"
            orient="auto"
          >
            <path d="M0 0 L8 4 L0 8 Z" className={styles.arrow} />
          </marker>
        </defs>
        {paths.map((p, i) => (
          <path
            key={i}
            d={p.d}
            className={styles.connector}
            markerEnd={`url(#${arrowId})`}
          />
        ))}
      </svg>
    </div>
  );
}
