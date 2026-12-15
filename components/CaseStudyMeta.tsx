/**
 * CaseStudyMeta — Company / Role / Timeline: a small label over its value.
 * The Company value is the brand logo, and its info icon shows the item's
 * `body` as a tooltip. Used by the Work row on Home and the case study intro;
 * the parent supplies the row layout and entrance animation via `className`
 * and the ref (each item is a direct child of the root).
 */

import { forwardRef } from "react";
import Image from "next/image";
import Block from "./Block";
import CompanyLogo from "./CompanyLogo";
import Label from "./Label";
import Tooltip from "./Tooltip";
import type {
  CompanyLogo as CompanyLogoData,
  IntroMetaItem,
} from "./case-studies/caseStudyIntro";
import styles from "./CaseStudyMeta.module.css";

export interface CaseStudyMetaProps {
  items: IntroMetaItem[];
  companyLogo: CompanyLogoData;
  className?: string;
}

const CaseStudyMeta = forwardRef<HTMLDivElement, CaseStudyMetaProps>(
  function CaseStudyMeta({ items, companyLogo, className }, ref) {
    return (
      <div ref={ref} className={className}>
        {items.map((item) =>
          item.label === "Company" ? (
            <div key={item.label} className={styles.item}>
              <span className={styles.companyLabel}>
                <Label size="xs">{item.label}</Label>
                <Tooltip content={item.body}>
                  <Image
                    src="/icons/InfoCircle.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                </Tooltip>
              </span>
              <CompanyLogo {...companyLogo} />
            </div>
          ) : (
            <div key={item.label} className={styles.item}>
              <Label size="xs">{item.label}</Label>
              <Block size="xs" color="tertiary">
                {item.body}
              </Block>
            </div>
          ),
        )}
      </div>
    );
  },
);

export default CaseStudyMeta;
