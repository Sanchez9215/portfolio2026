import styles from './Tag.module.css'

export type TagVariant = 'danger' | 'success'

interface TagProps {
  variant: TagVariant
  children: string
  className?: string
}

// Status pill: 700 fill with a 500 label of the same ramp.
export default function Tag({ variant, children, className }: TagProps) {
  return (
    <span className={`${styles.tag} ${styles[variant]}${className ? ` ${className}` : ''}`}>
      {children}
    </span>
  )
}
