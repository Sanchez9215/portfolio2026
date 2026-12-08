import Label from "@/components/Label";
import styles from "./UnusedCostFormula.module.css";

function Term({ tag, text }: { tag: string; text: string }) {
  return (
    <div className={styles.card}>
      <Label size="sm" className={styles.tag}>
        {tag}
      </Label>
      <p className={styles.text}>{text}</p>
    </div>
  );
}

// Total Unused Cost = Cost per License × (Inactive + Unassigned), then Total
// Spend = Cost per License × Purchased, as cards in the FeasibilityDiagram style.
export default function UnusedCostFormula({
  className,
}: {
  className?: string;
}) {
  return (
    <div className={`${styles.formula}${className ? ` ${className}` : ""}`}>
      <Term tag="Total Unused Cost" text="Spend on unused licenses." />
      <span className={styles.symbol}>=</span>
      <Term tag="Cost per License" text="What one license costs." />
      <span className={styles.symbol}>× (</span>
      <Term tag="Inactive" text="Assigned, no activity in 90+ days." />
      <span className={styles.symbol}>+</span>
      <Term tag="Unassigned" text="Bought, never assigned." />
      <span className={styles.symbol}>)</span>

      <div className={styles.rowStart}>
        <Term tag="Total Spend" text="Spend on all licenses." />
      </div>
      <span className={styles.symbol}>=</span>
      <Term tag="Cost per License" text="What one license costs." />
      <span className={styles.symbol}>×</span>
      <Term tag="Purchased" text="Every license bought." />
    </div>
  );
}
