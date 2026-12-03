"use client";

import { useLayoutEffect, useRef, useState } from "react";
import styles from "./CoreValueConnectors.module.css";

// Where the five curves leave the main line: 0 = at card 2's right edge,
// 1 = at the department rows. 0.5 = the center of the space between the cards.
const BEND_AT = 0.15;
// Extra bend distance per branch, so the curves fan out instead of bunching:
// the lowest row (Legal) bends at BEND_AT, each row above it BEND_STAGGER
// further out. Nested this way, the curves never cross.
const BEND_STAGGER = 0.05;
// Each branch is this much more transparent than the one above it (the main
// line is fully opaque).
const OPACITY_STEP = 0.15;

interface Paths {
  width: number;
  height: number;
  main: string[];
  branches: string[];
}

// Connectors between the three CoreValueCards. Render as the last child of the
// positioned container that holds the cards; endpoints are measured from the
// real card/row rects.
//  - card 1 row 1 → card 2 row 1: one straight line
//  - card 2 row 1 → card 3 row 1: straight; rows 2–6 of card 3 branch off that
//    line at card 2's right edge and curve down into each row's left edge.
// The branches go from card 2 to card 3's rows 2-6 (Sales, Customer Support, IT,
// Finance, Legal): blue-600, 700, then 800 for IT, Finance and Legal.
const BRANCH_BLUES = [600, 700, 800, 800, 800];

export default function CoreValueConnectors() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [paths, setPaths] = useState<Paths | null>(null);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const host = svg?.parentElement;
    if (!svg || !host) return;

    const measure = () => {
      const origin = host.getBoundingClientRect();
      const cards = host.querySelectorAll<HTMLElement>("[data-core-card]");
      if (cards.length < 3) return;
      const rowsOf = (card: HTMLElement) =>
        Array.from(card.querySelectorAll<HTMLElement>("[data-core-row]")).map(
          (row) => {
            const r = row.getBoundingClientRect();
            return {
              left: r.left - origin.left,
              right: r.right - origin.left,
              midY: r.top - origin.top + r.height / 2,
            };
          },
        );

      const [card1, card2, card3] = Array.from(cards);
      const rows1 = rowsOf(card1);
      const rows2 = rowsOf(card2);
      const rows3 = rowsOf(card3);
      if (!rows1.length || !rows2.length || !rows3.length) return;

      const card2Right = card2.getBoundingClientRect().right - origin.left;
      const main = [
        `M ${rows1[0].right} ${rows1[0].midY} L ${rows2[0].left} ${rows2[0].midY}`,
        `M ${rows2[0].right} ${rows2[0].midY} L ${rows3[0].left} ${rows3[0].midY}`,
      ];

      // Curves run along the main line, then bend down at BEND_AT of the way
      // from card 2's right edge to each row (horizontal tangent at both ends).
      const x0 = card2Right;
      const y0 = rows2[0].midY;
      const branchRows = rows3.slice(1);
      const branches = branchRows.map((row, index) => {
        const bendAt = BEND_AT + (branchRows.length - 1 - index) * BEND_STAGGER;
        const bendX = x0 + (row.left - x0) * bendAt;
        const midX = bendX + (row.left - bendX) / 2;
        return `M ${x0} ${y0} L ${bendX} ${y0} C ${midX} ${y0}, ${midX} ${row.midY}, ${row.left} ${row.midY}`;
      });

      setPaths({
        width: origin.width,
        height: origin.height,
        main,
        branches,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(host);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={svgRef}
      className={styles.connectors}
      width={paths?.width}
      height={paths?.height}
      aria-hidden="true"
    >
      {/* Branches first, the main lines after, so the main lines paint on top. */}
      {paths?.branches.map((d, i) => (
        <path
          key={`branch-${i}`}
          d={d}
          className={styles.branch}
          style={{
            opacity: 1 - OPACITY_STEP * (i + 1),
            stroke: `var(--color-blue-${BRANCH_BLUES[Math.min(i, BRANCH_BLUES.length - 1)]})`,
          }}
        />
      ))}
      {paths?.main.map((d, i) => (
        <path key={`main-${i}`} d={d} className={styles.main} />
      ))}
    </svg>
  );
}
