import styles from "./CoreValueCard.module.css";

export type CoreValueCardStatus = "success" | "caution" | "danger";

export interface CoreValueCardRow {
  cells: string[];
  status?: CoreValueCardStatus;
}

// Each row below the first is this much more transparent than the one above.
const ROW_OPACITY_STEP = 0.15;

interface CoreValueCardProps {
  title: string;
  columns: string[];
  rows: CoreValueCardRow[];
}

// Mini table card for section.core-value-workflow (Figma 206:2663). The first
// row is the focus; the rest are dimmed.
export default function CoreValueCard({
  title,
  columns,
  rows,
}: CoreValueCardProps) {
  return (
    <div className={styles.card} data-core-card>
      <p className={styles.title}>{title}</p>
      <div className={styles.table}>
        <div className={styles.columns}>
          {columns.map((column) => (
            <span key={column}>{column}</span>
          ))}
        </div>
        <div className={styles.rows}>
          {rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              data-core-row
              className={rowIndex === 0 ? styles.rowFocus : styles.row}
              style={
                rowIndex === 0
                  ? undefined
                  : { opacity: 1 - ROW_OPACITY_STEP * rowIndex }
              }
            >
              {row.cells.map((cell, cellIndex) => {
                const isLast = cellIndex === row.cells.length - 1;
                return isLast && row.status ? (
                  <span key={cellIndex} className={styles.statusValue}>
                    <span
                      className={`${styles.dot} ${styles[row.status]}`}
                      aria-hidden="true"
                    />
                    {cell}
                  </span>
                ) : (
                  <span key={cellIndex}>{cell}</span>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
