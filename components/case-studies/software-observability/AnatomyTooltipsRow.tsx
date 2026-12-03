"use client";

import { TooltipCard } from "@/design-systems/xops/components/Tooltip";
import {
  opportunityTooltip,
  renewalTooltip,
  utilizationTooltip,
} from "@/app/work/software-observability/xops-all-software/AllSoftwareScreen";
import styles from "./AnatomyTooltipsRow.module.css";

// The table's own header tooltips, in column order, each framed.
const TOOLTIPS = [opportunityTooltip, utilizationTooltip, renewalTooltip];

export default function AnatomyTooltipsRow(
  props: React.HTMLAttributes<HTMLDivElement>,
) {
  return (
    <div {...props} className={styles.row}>
      {TOOLTIPS.map((tip) => (
        <div key={tip.title} className={styles.frame}>
          <TooltipCard {...tip} />
        </div>
      ))}
    </div>
  );
}
