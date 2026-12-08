/**
 * introContent — Software Observability's intro copy (title/description/
 * meta/impact), shared by the case study page's own SectionIntroduction and
 * the Home page's WorkCaseStudyRow entry point so the two can't drift.
 *
 * Shape is the site-wide `CaseStudyIntro` — one of these per case study.
 */

import type { CaseStudyIntro } from "@/components/case-studies/caseStudyIntro";

export const softwareObservabilityIntro: CaseStudyIntro = {
  titleLines: ["Reducing software waste for the F500 through spend optimization"],

  hideDescription: true,

  description:
    "Real-time visibility into license ownership, spend, and utilization to identify waste and drive cost optimization for the Fortune 500.",

  meta: [
    {
      label: "Company",
      body: "XOPS enables autonomous IT operations for Fortune 500 organizations.",
    },
    {
      label: "Role",
      body: "Lead Designer",
    },
    {
      label: "Timeline",
      body: "Q2 2025",
    },
  ],

  companyLogo: {
    src: "/SVG/XOPSLogo.svg",
    nativeWidth: 68,
    nativeHeight: 21,
    alt: "XOPS",
  },

  impact: [
    {
      heading: "From Zero to AI Agent",
      body: "Software didn't exist in XOPS. This work laid the groundwork for its Software Asset Manager, an AI agent that handles license optimization on its own.",
    },
    {
      heading: "Millions Reclaimed",
      body: "That foundation later helped Broadcom cut unused software licenses, saving millions of dollars each year, as reported in The Wall Street Journal.",
    },
    {
      heading: "A New Revenue Line",
      body: "XOPS gained a new source of revenue, a product showing customers what software they own, what it costs, who has it and how it connects to their other assets across its lifecycle.",
    },
  ],
};
