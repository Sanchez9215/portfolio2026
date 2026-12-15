/**
 * introContent — Session Replay's intro copy (title/description/meta/
 * impact), read by the Home page's WorkCaseStudyRow entry point and, once it
 * exists, the case study's own intro section — so the two can't drift.
 *
 * Shape is the site-wide `CaseStudyIntro` — one of these per case study.
 */

import type { CaseStudyIntro } from "@/components/case-studies/caseStudyIntro";

export const sessionReplayIntro: CaseStudyIntro = {
  label: "Session Replay",

  titleLines: ["Turning Heap's session replay from a video into a diagnostic tool for support teams."],

  description:
    "I led the design of searchable event logs, session details and user history in Heap's session player, so support teams could find the cause of an issue without being forced to watch a session end to end.",

  meta: [
    {
      label: "Company",
      body: "Heap is a digital insights platform that helps companies understand their users' digital journeys and identify friction points and opportunities.",
    },
    {
      label: "Role",
      body: "Lead Designer",
    },
    {
      label: "Timeline",
      body: "Q3 2022",
    },
  ],

  companyLogo: {
    src: "/SVG/HeapLogo.svg",
    nativeWidth: 65,
    nativeHeight: 26,
    alt: "Heap",
    height: 28,
  },

  impact: [
    {
      heading: "Set Heap Apart",
      body: "The new player helped close deals with customers replacing their session replay tool, and set Heap apart in product analytics ahead of its Contentsquare acquisition.",
    },
    {
      heading: "More Replay Viewing",
      body: "Contributed to a 10% increase in session replay viewing within the first months after launch.",
    },
  ],
};
