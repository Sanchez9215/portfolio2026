/**
 * introContent — Path Analysis's intro copy (title/description/meta/impact),
 * read by the Home page's WorkCaseStudyRow entry point and, once it exists,
 * the case study's own intro section — so the two can't drift.
 *
 * Shape is the site-wide `CaseStudyIntro` — one of these per case study.
 */

import type { CaseStudyIntro } from "@/components/case-studies/caseStudyIntro";

export const pathAnalysisIntro: CaseStudyIntro = {
  label: "Path Analysis",

  titleLines: ["Closing Auryc's feature gap with a user journey mapping tool that 78% of customers adopted."],

  description:
    "I led the design of a native user journey mapping tool with a chart that connects each path to session replay, errors and frustration signals, replacing Looker reports that customers couldn't use without support.",

  meta: [
    {
      label: "Company",
      body: "Auryc was a product analytics platform that helped teams understand user experience and product performance through session replay, analytics, and voice-of-customer feedback.",
    },
    {
      label: "Role",
      body: "Lead Designer",
    },
    {
      label: "Timeline",
      body: "Q3 2021",
    },
  ],

  companyLogo: {
    src: "/SVG/AurycLogo.svg",
    nativeWidth: 95,
    nativeHeight: 24,
    alt: "Auryc",
    height: 25,
  },

  impact: [
    {
      heading: "78% Customer Adoption",
      body: "The native tool replaced Looker reports as the way customers ran path analysis.",
    },
    {
      heading: "20% ARR Growth",
      body: "Contributed to 20% ARR growth from the previous quarter.",
    },
    {
      heading: "92% Retention Rate",
      body: "Contributed to retention rising to 92%.",
    },
  ],
};
