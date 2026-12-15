"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import HeadingGroup from "@/components/HeadingGroup";
import CaseStudyMeta from "@/components/CaseStudyMeta";
import CaseStudyImpact from "@/components/CaseStudyImpact";
import { isStaticFinal } from "@/components/staticFinalState";
import type { CaseStudyIntro } from "./caseStudyIntro";
import styles from "./SectionIntroduction.module.css";

// Entrance choreography, all landing within ~1s of mount:
//   title rows (staggered) + description (together) — both start at 0
//   meta row (all at once) — starts once title/description are underway
//   impact row (all at once) — starts immediately after meta row finishes
//   hero visual fades/translates up over its own longer 1.25s beat in parallel
const TIMING = {
  titleStartDelay: 0.65,
  titleDuration: 0.75,
  titleStagger: 0.35,
  descriptionStart: 1.25,
  descriptionDuration: 0.75,
  metaStart: 1.5,
  metaDuration: 0.75,
  impactStart: 1.75,
  impactDuration: 0.75,
  heroStart: 1.75,
  heroDuration: 1,
  heroTravelDistance: 500,
};

// Impact row always lays out 3 columns — a study with fewer items gets
// filler slots so column widths still match a full row (mirrors
// WorkCaseStudyRow's own IMPACT_SLOTS on Home).
const IMPACT_SLOTS = 3;

export interface SectionIntroductionProps {
  intro: CaseStudyIntro;
  /** Same render-prop shape as `WorkCaseStudyRow`'s `visual` — `entranceReady`
   *  flips when the hero visual's own fade-in starts, `settled` when it
   *  finishes. A static/non-interactive visual can ignore both. */
  visual: (entranceReady: boolean, settled: boolean) => ReactNode;
}

export default function SectionIntroduction({
  intro,
  visual,
}: SectionIntroductionProps) {
  const titleRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const impactRef = useRef<HTMLDivElement>(null);
  const heroEmbedRef = useRef<HTMLDivElement>(null);

  const [entranceReady, setEntranceReady] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const titleEl = titleRef.current;
    const descriptionEl = descriptionRef.current;
    const metaEl = metaRef.current;
    const impactEl = impactRef.current;
    const heroEmbedEl = heroEmbedRef.current;
    if (!titleEl || !metaEl || !impactEl || !heroEmbedEl) return;
    if (!intro.hideDescription && !descriptionEl) return;

    const ctx = gsap.context(() => {
      const titleRows = titleEl.querySelectorAll("[data-heading-row]");

      // Static final state (Software Observability's design aid): every
      // entrance element shown, no timeline.
      if (isStaticFinal(titleEl)) {
        gsap.set(
          [
            ...Array.from(titleRows),
            ...(descriptionEl ? [descriptionEl] : []),
            metaEl,
            ...Array.from(metaEl.children),
            ...Array.from(impactEl.children),
            heroEmbedEl,
          ],
          { opacity: 1, y: 0 },
        );
        setEntranceReady(true);
        setSettled(true);
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      tl.to(
        titleRows,
        {
          opacity: 1,
          y: 0,
          duration: TIMING.titleDuration,
          stagger: TIMING.titleStagger,
        },
        TIMING.titleStartDelay,
      )
        .to(
          descriptionEl ?? [],
          { opacity: 1, y: 0, duration: TIMING.descriptionDuration },
          TIMING.descriptionStart,
        )
        .to(
          metaEl,
          { opacity: 1, duration: TIMING.metaDuration },
          TIMING.metaStart,
        )
        .to(
          metaEl.children,
          { opacity: 1, y: 0, duration: TIMING.metaDuration },
          TIMING.metaStart,
        )
        .to(
          impactEl.children,
          { opacity: 1, y: 0, duration: TIMING.impactDuration },
          TIMING.impactStart,
        )
        .call(() => setEntranceReady(true), undefined, TIMING.heroStart)
        .fromTo(
          heroEmbedEl,
          { y: TIMING.heroTravelDistance },
          {
            opacity: 1,
            y: 0,
            duration: TIMING.heroDuration,
            onComplete: () => setSettled(true),
          },
          TIMING.heroStart,
        );
    });

    return () => {
      ctx.revert();
    };
  }, []);

  const {
    titleLines: introTitleLines,
    description: introDescription,
    meta: introMeta,
    impact: introImpact,
    companyLogo,
  } = intro;

  return (
    <section className={`cs-grid ${styles.introduction}`}>
      <div className={styles.projectOverview}>
        <HeadingGroup
          ref={titleRef}
          label={intro.label}
          heading={introTitleLines}
          headingAs="h1"
          body={intro.hideDescription ? undefined : introDescription}
          bodyRef={descriptionRef}
          reveal
        />
      </div>

      <div className={styles.projectImpact}>
        <CaseStudyMeta
          ref={metaRef}
          className={styles.projectMeta}
          items={introMeta}
          companyLogo={companyLogo}
        />
        <CaseStudyImpact
          ref={impactRef}
          className={styles.impactCards}
          items={introImpact}
          slots={IMPACT_SLOTS}
        />
      </div>

      <div className={styles.heroImage}>
        <div ref={heroEmbedRef} className={styles.heroEmbed}>
          {visual(entranceReady, settled)}
        </div>
      </div>
    </section>
  );
}
