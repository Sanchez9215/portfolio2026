/**
 * MonoButton — the square button set (--button-mono-* tokens), size large.
 * Built from the home hero's RESUME / WORK buttons and COPY EMAIL / LINKEDIN
 * links; the basis for the site's next button set.
 *
 * Variants: primary (filled) | secondary (outlined) | link (text + icon).
 * `icon` is a file in public/icons/, painted in the text color.
 * Renders <a> with `href`, <button> with `onClick`; with neither, or with
 * `disabled`, an <a aria-disabled> (no link yet).
 *
 * The old Button component is untouched (replaced piece by piece).
 */

import type { CSSProperties, ReactNode } from "react";
import styles from "./MonoButton.module.css";

export type MonoButtonVariant = "primary" | "secondary" | "link";

export interface MonoButtonProps {
  variant?: MonoButtonVariant;
  children: ReactNode;
  href?: string;
  /** Opens `href` in a new tab. */
  external?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  /** File name in public/icons/, e.g. "arrow_outward.svg". */
  icon?: string;
}

export default function MonoButton({
  variant = "primary",
  children,
  href,
  external = false,
  onClick,
  disabled = false,
  icon,
}: MonoButtonProps) {
  const className =
    variant === "link" ? styles.link : `${styles.button} ${styles[variant]}`;

  const content = (
    <>
      {children}
      {icon && (
        <span
          className={styles.icon}
          style={{ "--icon-src": `url(/icons/${icon})` } as CSSProperties}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href && !disabled) {
    return (
      <a
        className={className}
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  if (onClick && !disabled) {
    return (
      <button type="button" className={className} onClick={onClick}>
        {content}
      </button>
    );
  }

  return (
    <a className={className} aria-disabled="true">
      {content}
    </a>
  );
}
