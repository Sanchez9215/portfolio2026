/**
 * introContent — Data Health Monitor's intro copy (title/description/meta/
 * impact), read by the Home page's WorkCaseStudyRow entry point and, once it
 * exists, the case study's own intro section — so the two can't drift.
 *
 * Shape is the site-wide `CaseStudyIntro` — one of these per case study.
 */

import type { CaseStudyIntro } from "@/components/case-studies/caseStudyIntro";

export const dataHealthMonitorIntro: CaseStudyIntro = {
  label: "Data Health Monitor",

  titleLines: ["Taking a customer's CMDB data to 99%+ accuracy to power autonomous IT operations."],

  description:
    "I led the design of a data health system that monitors enterprise IT asset data (CMDB), shows certification status by domain, and tells teams what to fix.",

  meta: [
    {
      // Same company sentence as Software Observability — same company.
      // Only surfaced via the Company info-icon tooltip now, not displayed
      // directly (see companyLogo below).
      label: "Company",
      body: "XOPS enables autonomous IT operations for Fortune 500 organizations.",
    },
    {
      label: "Role",
      body: "Lead Designer",
    },
    {
      label: "Timeline",
      body: "Q3 2025",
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
      heading: "99%+ Data Accuracy",
      body: "Data Health Monitor audited employee data for a pharmaceutical leader, bringing accuracy to 99%+ across a seasonal workforce of 3,000–5,000.",
    },
    {
      heading: "0 → 1 New Module",
      body: "Data Health Monitor didn't exist in XOPS. It gave AI agents reliable data to act on.",
    },
    {
      heading: "Entering Data Governance",
      body: "This work marked XOPS's move into enterprise data governance.",
    },
  ],
};
