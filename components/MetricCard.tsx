import styles from './MetricCard.module.css'

interface MetricCardProps {
  value: string
  label: string
  source?: { label: string; href: string }
  /** "compact": the smaller left-aligned card from Figma node 3016:353 — 32px
   *  number, 14px regular label, 16px padding. Default layout unchanged. */
  variant?: 'default' | 'compact'
  className?: string
  valueRef?: (el: HTMLParagraphElement | null) => void
}

export default function MetricCard({ value, label, source, variant = 'default', className, valueRef }: MetricCardProps) {
  return (
    <div className={`${styles.metricCard}${variant === 'compact' ? ` ${styles.compact}` : ''}${className ? ` ${className}` : ''}`}>
      <p ref={valueRef} className={styles.value}>{value}</p>
      <p className={styles.label}>{label}</p>
      {source && (
        <a
          className={styles.source}
          href={source.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {source.label}
        </a>
      )}
    </div>
  )
}
