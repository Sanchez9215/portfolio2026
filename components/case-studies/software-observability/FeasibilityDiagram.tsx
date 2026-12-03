"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import Block from "@/components/Block";
import Label from "@/components/Label";
import styles from "./FeasibilityDiagram.module.css";

// Gap between a line's end and the Yes / No labels that sit on it (lines touch
// the cards directly, no gap).
const CARD_GAP = 8;

// Length of the straight horizontal run out of a card before a split.
const STUB_LENGTH = 16;
// Shorter run for the splits between the narrow columns.
const BRANCH_STUB = 12;

type Point = { x: number; y: number };
type Segment = { d: string; taken?: boolean };

// Smooth S-curve with horizontal tangents at both ends (the sketch's curves).
function curve(a: Point, b: Point) {
  const midX = (a.x + b.x) / 2;
  return `M ${a.x} ${a.y} C ${midX} ${a.y}, ${midX} ${b.y}, ${b.x} ${b.y}`;
}

function line(a: Point, b: Point) {
  return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
}

type CellKey =
  | "root"
  | "yesQuestion"
  | "noQuestion"
  | "config"
  | "auto"
  | "approval"
  | "manager"
  | "employee"
  | "deadlines"
  | "goal"
  | "inactive"
  | "terminated"
  | "yesLabel"
  | "noLabel";

export default function FeasibilityDiagram({
  className,
}: {
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cells = useRef<Partial<Record<CellKey, HTMLElement | null>>>({});
  const setCell = useCallback(
    (key: CellKey) => (el: HTMLElement | null) => {
      cells.current[key] = el;
    },
    [],
  );
  const [segments, setSegments] = useState<Segment[]>([]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const c = container.getBoundingClientRect();
      const rect = (key: CellKey) => cells.current[key]?.getBoundingClientRect();
      const r = {
        root: rect("root"),
        yesQuestion: rect("yesQuestion"),
        noQuestion: rect("noQuestion"),
        config: rect("config"),
        auto: rect("auto"),
        approval: rect("approval"),
        manager: rect("manager"),
        employee: rect("employee"),
        deadlines: rect("deadlines"),
        goal: rect("goal"),
        inactive: rect("inactive"),
        terminated: rect("terminated"),
      };
      const yesLabelEl = cells.current.yesLabel;
      const noLabelEl = cells.current.noLabel;
      if (
        !r.root ||
        !r.yesQuestion ||
        !r.noQuestion ||
        !r.config ||
        !r.auto ||
        !r.approval ||
        !r.manager ||
        !r.employee ||
        !r.deadlines ||
        !r.goal ||
        !r.inactive ||
        !r.terminated ||
        !yesLabelEl ||
        !noLabelEl
      )
        return;

      // Connectors start at the source card's center (drawn behind the cards,
      // so the part inside is hidden), run straight out to a split point, then
      // curve out to each target's left edge.
      const center = (b: DOMRect): Point => ({
        x: b.left + b.width / 2 - c.left,
        y: b.top + b.height / 2 - c.top,
      });
      const leftOf = (b: DOMRect): Point => ({
        x: b.left - c.left,
        y: b.top + b.height / 2 - c.top,
      });
      const rightOf = (b: DOMRect): Point => ({
        x: b.right - c.left,
        y: b.top + b.height / 2 - c.top,
      });

      const out: Segment[] = [];

      const fan = (
        from: DOMRect,
        targets: DOMRect[],
        stub: number,
        taken: boolean,
      ) => {
        const start = center(from);
        const split: Point = { x: from.right - c.left + stub, y: start.y };
        out.push({ d: line(start, split), taken });
        targets.forEach((t) =>
          out.push({ d: curve(split, leftOf(t)), taken }),
        );
      };

      // Root card -> Yes / No questions, with the label sitting on each line.
      const rootStart = center(r.root);
      const rootSplit: Point = {
        x: r.root.right - c.left + STUB_LENGTH,
        y: rootStart.y,
      };
      const labelFor = (q: DOMRect, el: HTMLElement, taken: boolean) => {
        const target = leftOf(q);
        const x = (rootSplit.x + target.x) / 2;
        const half = el.offsetWidth / 2;
        out.push({
          d: curve(rootSplit, { x: x - half - CARD_GAP, y: target.y }),
          taken,
        });
        out.push({
          d: line({ x: x + half + CARD_GAP, y: target.y }, target),
          taken,
        });
        // Labels are absolutely positioned on their line (no grid column).
        el.style.left = `${x}px`;
        el.style.top = `${target.y}px`;
        el.style.opacity = "1";
      };

      // Yes tree (not taken) is pushed first so the taken path draws on top.
      labelFor(r.yesQuestion, yesLabelEl, false);
      out.push({ d: curve(rightOf(r.yesQuestion), leftOf(r.config)) });
      fan(r.config, [r.auto, r.approval], BRANCH_STUB, false);
      fan(r.approval, [r.manager, r.employee], BRANCH_STUB, false);
      // Manager + Employee merge into Task deadlines (a fork read in reverse).
      const mergeTo = leftOf(r.deadlines);
      const merge: Point = { x: mergeTo.x - BRANCH_STUB, y: mergeTo.y };
      out.push({ d: curve(rightOf(r.manager), merge) });
      out.push({ d: curve(rightOf(r.employee), merge) });
      out.push({ d: line(merge, mergeTo) });

      // Path taken: root stub, No branch, goal, reasons.
      out.push({ d: line(rootStart, rootSplit), taken: true });
      labelFor(r.noQuestion, noLabelEl, true);
      out.push({
        d: curve(rightOf(r.noQuestion), leftOf(r.goal)),
        taken: true,
      });
      fan(r.goal, [r.inactive, r.terminated], BRANCH_STUB, true);

      setSegments(out);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`${styles.diagram}${className ? ` ${className}` : ""}`}
    >
      <div ref={setCell("root")} className={styles.root}>
        <Label size="sm" className={styles.tag}>
          Feasibility
        </Label>
        <Block size="lg" className={styles.text}>
          Was reclaiming through XOPS realistic in this iteration?
        </Block>
      </div>

      <Label
        ref={setCell("yesLabel")}
        size="sm"
        color="secondary"
        className={`${styles.branchLabel} ${styles.tag}`}
      >
        Yes
      </Label>
      <Label
        ref={setCell("noLabel")}
        size="sm"
        color="secondary"
        className={`${styles.branchLabel} ${styles.tag}`}
      >
        No
      </Label>

      {/* Yes tree */}
      <div
        ref={setCell("yesQuestion")}
        className={`${styles.card} ${styles.yesQuestion}`}
      >
        <Label size="sm" className={styles.tag}>
          Workflow
        </Label>
        <p className={styles.text}>
          Do we need to design for approval workflows?
        </p>
      </div>
      <div ref={setCell("config")} className={`${styles.card} ${styles.config}`}>
        <Label size="sm" className={styles.tag}>
          Configuration
        </Label>
        <p className={styles.text}>Organizations set their own rules.</p>
      </div>
      <div ref={setCell("auto")} className={`${styles.card} ${styles.auto}`}>
        <Label size="sm" className={styles.tag}>
          Auto-reclaim
        </Label>
        <p className={styles.text}>
          Licenses are reclaimed automatically, with no sign-off.
        </p>
      </div>
      <div
        ref={setCell("approval")}
        className={`${styles.card} ${styles.approval}`}
      >
        <Label size="sm" className={styles.tag}>
          Approval flow
        </Label>
        <p className={styles.text}>
          A sign-off step before a license is taken back, built in the employee
          communication app.
        </p>
      </div>
      <div className={styles.flows}>
        <div
          ref={setCell("manager")}
          className={styles.card}
        >
          <Label size="sm" className={styles.tag}>
            Manager flow
          </Label>
          <p className={styles.text}>
            Managers review and approve reclaims for their team.
          </p>
        </div>
        <div
          ref={setCell("employee")}
          className={styles.card}
        >
          <Label size="sm" className={styles.tag}>
            Employee flow
          </Label>
          <p className={styles.text}>
            Employees confirm they no longer need the license.
          </p>
        </div>
      </div>
      <div
        ref={setCell("deadlines")}
        className={`${styles.card} ${styles.deadlines}`}
      >
        <Label size="sm" className={styles.tag}>
          Task deadlines
        </Label>
        <p className={styles.text}>
          How long approvers have to respond, and what happens when they
          don&apos;t.
        </p>
      </div>

      {/* No tree */}
      <div
        ref={setCell("noQuestion")}
        className={`${styles.card} ${styles.noQuestion} ${styles.taken}`}
      >
        <Label size="sm" className={styles.tag}>
          Focus
        </Label>
        <p className={styles.text}>
          How could we effectively direct teams&apos; reclamation efforts?
        </p>
      </div>
      <div ref={setCell("goal")} className={`${styles.card} ${styles.goal} ${styles.taken}`}>
        <Label size="sm" className={styles.tag}>
          Reclaim Target
        </Label>
        <p className={styles.text}>
          Get teams to the employees safe to reclaim.
        </p>
      </div>
      <div
        ref={setCell("inactive")}
        className={`${styles.card} ${styles.inactive} ${styles.taken}`}
      >
        <Label size="sm" className={styles.tag}>
          Inactive 90+ days
        </Label>
        <p className={styles.text}>
          No activity in 90 days, so the license is sitting idle.
        </p>
      </div>
      <div
        ref={setCell("terminated")}
        className={`${styles.card} ${styles.terminated} ${styles.taken}`}
      >
        <Label size="sm" className={styles.tag}>
          Terminated employees
        </Label>
        <p className={styles.text}>
          The employee has left, but the license is still assigned.
        </p>
      </div>

      <svg className={styles.lines} aria-hidden="true">
        {segments.map(({ d, taken }, i) => (
          <path key={i} d={d} className={taken ? styles.noLine : undefined} />
        ))}
      </svg>
    </div>
  );
}
