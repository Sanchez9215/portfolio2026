/**
 * HeadingGroup — an optional label, a heading and an optional body, stacked.
 * Label → heading: 8px. Heading group → body: 16px.
 *
 * Used by the Work row on Home and the case study intro. Heading type is
 * heading-xl (32px, semibold) unless a parent sets --heading-group-weight /
 * -size / -lh / -ls (SectionIntroduction does, from its --intro-title-*).
 *
 * `reveal` puts the label, each heading line and the body in a hidden state
 * for the parent's entrance animation. The parent animates the elements
 * marked [data-heading-row] (the ref is the root) and passes `bodyRef` for
 * the body.
 */

"use client";

import { forwardRef, type ReactNode, type Ref } from "react";
import Block from "./Block";
import Label, { type LabelSize } from "./Label";
import styles from "./HeadingGroup.module.css";

export interface HeadingGroupProps {
  label?: string;
  labelSize?: LabelSize;
  /** The heading, pre-broken into the lines it renders as. */
  heading: string[];
  headingAs?: "h1" | "h2";
  body?: ReactNode;
  bodyRef?: Ref<HTMLParagraphElement>;
  reveal?: boolean;
  className?: string;
}

const HeadingGroup = forwardRef<HTMLDivElement, HeadingGroupProps>(
  function HeadingGroup(
    {
      label,
      labelSize = "md",
      heading,
      headingAs: Heading = "h2",
      body,
      bodyRef,
      reveal = false,
      className,
    },
    ref,
  ) {
    const rowClass = `${styles.row}${reveal ? ` ${styles.reveal}` : ""}`;
    return (
      <div
        ref={ref}
        className={`${styles.root}${className ? ` ${className}` : ""}`}
      >
        <div className={styles.titleGroup}>
          {label && (
            <span className={rowClass} data-heading-row>
              <Label size={labelSize}>{label}</Label>
            </span>
          )}
          <Heading className={styles.heading}>
            {heading.map((line, i, arr) => (
              <span key={line}>
                <span className={rowClass} data-heading-row>
                  {line}
                </span>
                {i < arr.length - 1 && <br />}
              </span>
            ))}
          </Heading>
        </div>
        {body && (
          <Block
            size="lg"
            color="tertiary"
            ref={bodyRef}
            className={reveal ? styles.reveal : undefined}
          >
            {body}
          </Block>
        )}
      </div>
    );
  },
);

export default HeadingGroup;
