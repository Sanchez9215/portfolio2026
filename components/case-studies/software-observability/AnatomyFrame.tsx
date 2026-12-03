import styles from "./OverviewPrototype1QuestionsMap.module.css";

// The dark rounded frame the All Software prototypes sit in (same recipe as the
// Overview prototypes), as a plain wrapper for any other embed that should
// match them.
export default function AnatomyFrame({
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...rest} className={styles.frame}>
      {children}
    </div>
  );
}
