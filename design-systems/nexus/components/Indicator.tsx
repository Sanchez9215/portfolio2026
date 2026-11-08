import React, { ReactNode } from "react";
import Icon from "./Icon";
import { TagStatus } from "./Tag";
import styles from "./Indicator.module.css";

export type IndicatorVariant = "icon" | "dot" | "count";

export type IndicatorProps = {
  variant: IndicatorVariant;
  status: TagStatus;
  icon?: string; // required when variant="icon"
  /** variant="count": leading glyph (e.g. a 12px StatusIcon) and the number beside it. */
  glyph?: ReactNode;
  count?: number;
  className?: string;
};

// No --nexus-status-neutral-solid exists (Tag never needed one — it has no
// icon); reuses --nexus-neutral-500 directly, same precedent as Banner's
// neutral status.
const statusColor: Record<TagStatus, string> = {
  success: "var(--nexus-status-success-solid)",
  warning: "var(--nexus-status-warning-solid)",
  danger: "var(--nexus-status-danger-icon)",
  neutral: "var(--nexus-neutral-500)",
  caution: "var(--nexus-status-caution-solid)",
  info: "var(--nexus-status-info-solid)",
  open: "var(--nexus-neutral-500)",
};

export function Indicator({ variant, status, icon, glyph, count, className }: IndicatorProps) {
  if (variant === "dot") {
    throw new Error("Indicator: variant=\"dot\" is not built yet");
  }
  if (variant === "count") {
    return (
      <span className={[styles.count, styles[status], className].filter(Boolean).join(" ")}>
        {glyph}
        {count}
      </span>
    );
  }
  return <Icon name={icon!} color={statusColor[status]} size="18" className={className} />;
}

export default Indicator;
