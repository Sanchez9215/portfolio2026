/**
 * CaseStudyImpact — the impact items: a label-style heading (with an optional
 * "0 → 1" badge) over a body. Used by the Work row on Home and the case study
 * intro; the parent supplies the row layout and entrance animation via
 * `className` and the ref (each item is a direct child of the root).
 *
 * Always lays out `slots` columns: fewer items get empty aria-hidden fillers,
 * so column widths match across every case study.
 *
 * --impact-item-height: optional minimum item height, so a body-less item
 * lines up with the others (the Work row sets it).
 */

import { forwardRef } from "react";
import Block from "./Block";
import Label from "./Label";
import type { IntroImpactItem } from "./case-studies/caseStudyIntro";
import styles from "./CaseStudyImpact.module.css";

export interface CaseStudyImpactProps {
  items: IntroImpactItem[];
  slots?: number;
  className?: string;
  style?: React.CSSProperties;
}

const CaseStudyImpact = forwardRef<HTMLDivElement, CaseStudyImpactProps>(
  function CaseStudyImpact({ items, slots = 3, className, style }, ref) {
    return (
      <div ref={ref} className={className} style={style}>
        {items.map((item) => (
          <div key={item.heading} className={styles.item}>
            <div className={styles.heading}>
              <Label size="xs">{item.heading}</Label>
              {item.badge && <span className={styles.badge}>{item.badge}</span>}
            </div>
            {item.body && (
              <Block size="sm" color="tertiary">
                {item.body}
              </Block>
            )}
          </div>
        ))}
        {Array.from({ length: Math.max(0, slots - items.length) }).map(
          (_, i) => (
            <div key={`filler-${i}`} className={styles.filler} aria-hidden="true" />
          ),
        )}
      </div>
    );
  },
);

export default CaseStudyImpact;
