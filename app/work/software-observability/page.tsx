import dynamic from "next/dynamic";
import LazyMount from "@/components/LazyMount";
import { STATIC_FINAL_ATTRIBUTE } from "@/components/staticFinalState";
import AnatomyFrame from "@/components/case-studies/software-observability/AnatomyFrame";
import AnatomyTooltipsRow from "@/components/case-studies/software-observability/AnatomyTooltipsRow";
import BridgeCards from "@/components/case-studies/software-observability/BridgeCards";
// import BridgeLens from "@/components/case-studies/software-observability/BridgeLens"; — hidden for now, not deleted
import Section from "@/components/Section";
import PriorityMountain from "@/components/case-studies/software-observability/PriorityMountain";
import SapAribaLogo from "@/components/case-studies/software-observability/SapAribaLogo";
import FlexeraLogo from "@/components/case-studies/software-observability/FlexeraLogo";
import MicrosoftLogo from "@/components/case-studies/software-observability/MicrosoftLogo";
import OktaLogo from "@/components/case-studies/software-observability/OktaLogo";
import ServiceNowLogo from "@/components/case-studies/software-observability/ServiceNowLogo";
import ZscalerLogo from "@/components/case-studies/software-observability/ZscalerLogo";
import Tag from "@/components/Tag";
import LabelBlock from "@/components/LabelBlock";
import Block from "@/components/Block";
import SectionIntroductionEntry from "@/components/case-studies/software-observability/SectionIntroductionEntry";
import MetricCard from "@/components/MetricCard";
import Label from "@/components/Label";
import ImgCard from "@/components/ImgCard";
import StepsTableCard from "@/components/case-studies/software-observability/StepsTableCard";
import { STEPS } from "@/components/case-studies/software-observability/generatingEventsSteps";
import DataDictionaryScene from "@/components/case-studies/software-observability/DataDictionaryScene";
import CubeLattice from "@/components/case-studies/software-observability/CubeLattice";
import InactiveLicenseDistributionMap from "@/components/case-studies/software-observability/InactiveLicenseDistributionMap";
import CoreValueConnectors from "@/components/case-studies/software-observability/CoreValueConnectors";
import CoreValueCard, {
  type CoreValueCardRow,
} from "@/components/case-studies/software-observability/CoreValueCard";
import FeasibilityDiagram from "@/components/case-studies/software-observability/FeasibilityDiagram";
import UnusedCostFormula from "@/components/case-studies/software-observability/UnusedCostFormula";
import styles from "./software-observability.module.css";

// Dynamically imported: these pull in the full XOPS design system + generated
// dataset (design-systems/xops/**). Splitting them into their own chunks keeps
// that weight out of the initial bundle the hero embed (SectionIntroduction)
// has to load behind. SSR stays on (default) so case-study content still
// renders in the initial HTML.
const OverviewPrototype1QuestionsMap = dynamic(
  () =>
    import("@/components/case-studies/software-observability/OverviewPrototype1QuestionsMap"),
);
const OverviewPrototype1LearningsMap = dynamic(
  () =>
    import("@/components/case-studies/software-observability/OverviewPrototype1LearningsMap"),
);
const OverviewPrototype2DecisionsMap = dynamic(
  () =>
    import("@/components/case-studies/software-observability/OverviewPrototype2DecisionsMap"),
);
const AllSoftwareViewTabs = dynamic(
  () =>
    import("@/components/case-studies/software-observability/AllSoftwareViewTabs"),
);
const SoftwareProfileDesignMap = dynamic(
  () =>
    import("@/components/case-studies/software-observability/SoftwareProfileDesignMap"),
);
const SoftwareProfilePrototype1Map = dynamic(
  () =>
    import("@/components/case-studies/software-observability/SoftwareProfilePrototype1Map"),
);
const LifecycleTimelinePrototypeMap = dynamic(
  () =>
    import("@/components/case-studies/software-observability/LifecycleTimelinePrototypeMap"),
);
const FinalExperienceEmbed = dynamic(
  () =>
    import("@/components/case-studies/software-observability/FinalExperienceEmbed"),
);
const OverviewRevisitEmbed = dynamic(
  () =>
    import("@/components/case-studies/software-observability/OverviewRevisitEmbed"),
);
// const RowAnatomyMap = dynamic(
//   () =>
//     import("@/components/case-studies/software-observability/RowAnatomyMap"),
// ); — table close-up frame hidden for now

// Next Steps — hidden for now. Flip to true to show it.
const SHOW_NEXT_STEPS = false;
// TEMP design aid: true renders every scroll-drawn line, reveal, pin and the
// intro/hero entrance in its finished state (no scroll animation). Set false to
// restore the animations — nothing else needs undoing. See
// components/staticFinalState.ts.
const STATIC_FINAL_STATE = false;

// section.core-value-workflow steps (Figma 40:262).
// Card rows are aligned: row 1 of each card is the same software (Azure DevOps),
// and card 3 breaks down its 1,700 inactive licenses by department.
const CORE_VALUE_STEPS: {
  label: string;
  body: string;
  card: { title: string; columns: string[]; rows: CoreValueCardRow[] };
}[] = [
  {
    label: "Identify Underused Software",
    body: "Find all software with low utilization across the organization.",
    card: {
      title: "Utilization Rate = Active Licenses / Assigned Licenses",
      columns: ["Software", "Utilization"],
      rows: [
        { cells: ["Azure DevOps", "60%"], status: "danger" },
        { cells: ["Adobe Creative Cloud", "67%"], status: "danger" },
        { cells: ["Visio Plan 2", "70%"], status: "caution" },
        { cells: ["Dynamics 365 Sales", "72%"], status: "caution" },
        { cells: ["Tableau Creator", "77%"], status: "caution" },
        { cells: ["Asana Enterprise", "80%"], status: "success" },
      ],
    },
  },
  {
    label: "Surface Financial Impact",
    body: "Identify the software with the highest inactive cost before renewal.",
    card: {
      title: "Inactive Cost = Inactive Licenses × Cost per License",
      columns: ["Inactive Cost", "Inactive Licenses"],
      rows: [
        { cells: ["$282,210", "690"] },
        { cells: ["$217,375", "125"] },
        { cells: ["$214,302", "187"] },
        { cells: ["$191,036", "652"] },
        { cells: ["$180,172", "62"] },
        { cells: ["$176,382", "717"] },
      ],
    },
  },
  {
    label: "Prioritize Reclamation",
    body: "Direct efforts toward departments where inactive licenses are concentrated.",
    card: {
      title: "Inactive Licenses by Department",
      columns: ["Department", "Inactive Licenses"],
      rows: [
        { cells: ["Engineering", "150"] },
        { cells: ["Sales", "107"] },
        { cells: ["Customer Support", "59"] },
        { cells: ["Marketing", "52"] },
        { cells: ["Customer Success", "43"] },
        { cells: ["IT", "43"] },
      ],
    },
  },
];

const IMPACT_STEPS = [
  {
    label: "From Zero to AI Agent",
    body: "Software didn't exist in XOPS. This work laid the groundwork for its Software Asset Manager, an AI agent that handles license optimization on its own.",
  },
  {
    label: "Millions Reclaimed",
    body: (
      <>
        That foundation later helped Broadcom cut unused software licenses,
        saving millions of dollars each year, as reported in{" "}
        <a
          href="https://www.wsj.com/articles/it-departments-are-overloaded-with-busy-work-can-ai-change-that-19a9f667"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.inlineLink}
        >
          The Wall Street Journal
        </a>
        .
      </>
    ),
  },
  {
    label: "A New Revenue Line",
    body: "XOPS gained a new source of revenue, a product showing customers what software they own, what it costs, who has it and how it connects to their other assets across its lifecycle.",
  },
];

export default function SoftwareObservabilityPage() {
  return (
    <>
      {/* <Nav /> — hidden for now, not deleted */}
      <main
        className={styles.page}
        style={{ paddingTop: "var(--nav-height)" }}
        {...(STATIC_FINAL_STATE ? { [STATIC_FINAL_ATTRIBUTE]: "" } : {})}
      >
        <SectionIntroductionEntry />

        {/* ── section.context ── Figma 3055:468 */}
        <Section className={styles.context}>
          <div className={styles.contextRow}>
            <div className={styles.contextProblem}>
              <div className={styles.contextIntro}>
                <div className={styles.contextHead}>
                  <Label size="sm">The Problem</Label>
                  <p className={styles.contextHeading}>
                    Disconnected systems lead to millions wasted on software.
                  </p>
                </div>
                <Block size="lg" className={styles.contextBody}>
                  Without a single source of truth for license ownership and
                  usage, enterprises face massive waste from unused licenses,
                  redundant tooling, and compliance audits.
                </Block>
              </div>
              <div className={styles.contextMetrics}>
                <MetricCard
                  variant="compact"
                  value="$19.8M"
                  label="Avg. yearly waste per company on unused SaaS licenses."
                  source={{
                    label: "Zylo",
                    href: "https://zylo.com/blog/how-much-wasted-on-saas-spend",
                  }}
                />
                <MetricCard
                  variant="compact"
                  value="27%"
                  label="Of organizations spend >$500K annually on non-compliance."
                  source={{
                    label: "Azul & ITAM Forum",
                    href: "https://www.businesswire.com/news/home/20250715719318/en/New-Azul-and-ITAM-Forum-Survey-Reveals-1-in-4-Organizations-Spend-More-Than-%24500000-Annually-Resolving-Software-License-Non-Compliance",
                  }}
                />
                <MetricCard
                  variant="compact"
                  value="50%"
                  label="Of software licenses go unused."
                  source={{
                    label: "Nexthink",
                    href: "https://nexthink.com/press/half-of-software-licenses-goes-unused-by-employees-wasting-businesses-billions",
                  }}
                />
              </div>
            </div>
            <div className={styles.contextOpportunity}>
              <div className={styles.contextHead}>
                <Label size="sm">Opportunity</Label>
                <p className={styles.contextHeading}>A new line of revenue.</p>
              </div>
              <Block size="lg" className={styles.contextBody}>
                XOPS uses AI agents to automate IT operations like asset
                management and employee onboarding across tools companies
                already use like ServiceNow &amp; Workday.
              </Block>
              <Block size="lg" className={styles.contextBody}>
                Integrating software asset data would unlock new revenue for
                XOPS in spend governance and optimization, while driving
                autonomous provisioning beyond devices to the complete employee
                stack.
              </Block>
            </div>
            <div className={styles.contextStakes}>
              <div className={styles.contextHead}>
                <Label size="sm">The Stakes</Label>
                <p className={styles.contextHeading}>An execution risk.</p>
              </div>
              <Block size="lg" className={styles.contextBody}>
                The urgency was real, but this initiative lived through
                word-of-mouth, with no roadmap placement or momentum, risking a
                rushed, half-baked execution.
              </Block>
              <Block size="lg" className={styles.contextBody}>
                I took the initiative to drive it forward between projects.
              </Block>
            </div>
          </div>
        </Section>

        {/* ── section.bridge ── */}
        {/* Connects the intro to Overview Prototype 1. Middle child is an empty
            slot (3rd child) for the questions × roles interaction (replaces lens research.png). */}
        <Section className={styles.bridge}>
          {/* Figma 3258:846 — intro text group (label, heading, description) */}
          <div className={styles.bridgeIntro}>
            <div className={styles.contextHead}>
              <Label size="sm">Working Backwards</Label>
              <p className={styles.contextHeading}>
                What must we know to guarantee zero waste, total compliance, and
                optimized spend?
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              I’m not a SAM expert. I focused my research around 4 core
              questions and 3 roles and ramped up using Claude &amp; Chat GPT.
            </Block>
          </div>
          {/* <BridgeLens /> — the "distinct lens" text block, hidden for now, not deleted */}
          <BridgeCards />
          {/* Integration-work detail block — hidden for now; that story moves to
              Data Limitations later:
          <Block size="2xl" reveal>
            Integration work for software hadn&apos;t started, so I didn&apos;t
            know what data we could count on. I built a first concept to find
            out what a dashboard could actually answer.
          </Block>
          */}
        </Section>

        {/* ── section.data-limitations ── */}
        <Section className={styles.dataLimitations}>
          <div className={styles.dataLimitationsIntro}>
            <div className={styles.contextHead}>
              <Label size="sm">Data Limitations</Label>
              <p className={styles.contextHeading}>
                With integration work not started,
                <br />I was in the dark in terms of the data we could count on.
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              I connected with our director of engineering to learn which
              integrations would feed this module, then created a data
              dictionary with Claude and API documentation, covering every data
              point, its definition, calculation and source.
            </Block>
            <Block size="lg" className={styles.contextBody}>
              This helped get PM, backend and frontend aligned, and gave me
              realistic data to prototype against.
            </Block>
          </div>
          <div className={styles.dataLimitationsIntegrations}>
            <SapAribaLogo
              className={`${styles.dataLimitationsLogo} ${styles.dataLimitationsLogoAriba}`}
            />
            <FlexeraLogo
              className={`${styles.dataLimitationsLogo} ${styles.dataLimitationsLogoFlexera}`}
            />
            <OktaLogo
              className={`${styles.dataLimitationsLogo} ${styles.dataLimitationsLogoOkta}`}
            />
            <MicrosoftLogo
              className={`${styles.dataLimitationsLogo} ${styles.dataLimitationsLogoMicrosoft}`}
            />
            <ServiceNowLogo
              className={`${styles.dataLimitationsLogo} ${styles.dataLimitationsLogoServiceNow}`}
            />
            <ZscalerLogo
              className={`${styles.dataLimitationsLogo} ${styles.dataLimitationsLogoZscaler}`}
            />
          </div>
          {/* section.data-dictionary now lives in this row: the table + intent
              card sit to the right of the intro. */}
          <DataDictionaryScene className={styles.dataDictionaryScene} />
          {/* <PageCenterLine startBelow='[role="table"]' /> — the line growing
              below the table, hidden for now, not deleted */}
          {/* <ThresholdDropLine /> — the line growing out of the lattice, hidden for now, not deleted */}
        </Section>

        {/* ── section.framework ── moved up to sit right under Core value Workflow */}
        <Section className={styles.framework}>
          <div className={styles.frameworkIntro}>
            <div className={styles.contextHead}>
              <Label size="sm">The Framework</Label>
              <p className={styles.contextHeading}>
                To bring software into the platform,
                <br />I mapped it to XOPS’ observability framework.
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              Observability meant full visibility into enterprise assets, asset
              relationships, and end-to-end operations by unifying data across
              HR, IT, financial, and third-party systems.
            </Block>
          </div>
          <CubeLattice className={styles.frameworkLattice} />
        </Section>

        {/* ── section.overview-prototype-1 ── */}
        <Section className={styles.overviewPrototype1}>
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">Overview Prototype 1</Label>
              <p className={styles.contextHeading}>
                A high-level portfolio health check
                <br />
                to answer the most critical questions.
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              I built this first concept to test my assumptions, answer open
              questions,
              <br />
              and share something tangible we could align on as a product team.
            </Block>
          </div>
          {/* <PageCenterLine /> — the line growing down from Data Limitations, hidden for now, not deleted */}
          {/* ── questions map (was section.overview-prototype-1-questions) ── */}
          <LazyMount>
            <OverviewPrototype1QuestionsMap />
          </LazyMount>
          {/* <PageCenterLine endAbove="[data-question-row]" /> — the line above the question row, hidden for now, not deleted */}
          {/* <PageCenterLine startBelow="[data-prototype-embed]" /> — the line growing down from the prototype, hidden for now, not deleted */}
        </Section>

        {/* ── section.overview-prototype-1-limitations ── */}
        <Section className={styles.overviewPrototype1Limitations}>
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">Pinpointing Blindspots</Label>
              <p className={styles.contextHeading}>
                Stakeholder conversations exposed gaps
                <br />
                in my understanding and the real complexity
                <br />
                of the problem space.
              </p>
            </div>
          </div>
          {/* <PageCenterLine /> — the center line through Learnings, hidden for now, not deleted */}
          {/* ── learnings map (was section.overview-prototype-1-learnings) ── */}
          <LazyMount>
            <OverviewPrototype1LearningsMap />
          </LazyMount>
        </Section>

        {/* ── section.overview-prototype-1-scope ── */}
        <Section
          className={`${styles.overviewPrototype1Scope} ${styles.priorityMountain}`}
        >
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">Focusing the MVP</Label>
              <p className={styles.contextHeading}>
                Working with leadership, I narrowed the MVP to what mattered
                most.
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              I partnered with our CPO, director of product, and director of
              engineering to set MVP priorities for the strongest value impact,
              based on the data we could realistically get within our timeline.
            </Block>
          </div>
          {/* <PageCenterLine /> — the center line through Focusing the MVP, hidden for now, not deleted */}
          {/* ── mountain (was section.overview-prototype-1-mountain) ── */}
          <PriorityMountain />
          {/* <PageCenterLine endAbove="[data-priority-summit]" /> — the line down to the summit, hidden for now, not deleted */}
        </Section>

        {/* ── section.overview-prototype-2-intro ── (the decisions embed below now
            lives in this section, right under the intro) */}
        <Section className={styles.overviewPrototype2Decisions}>
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">Overview Prototype 2</Label>
              {/* Previous heading (hidden, not deleted):
                The updated overview helped answer our{" "}
                <Tooltip
                  className={styles.overviewPrototype2IntroQuestions}
                  content={<>What do we own?<br />What does it cost?<br />How is it being used?<br />Are we compliant?</>}
                >
                  core questions
                </Tooltip>
                <br />
                in a more specific and actionable way.
              */}
              <p className={styles.contextHeading}>
                Shifting the Overview from{" "}
                <span className={styles.overviewPrototype2IntroQuestion}>
                  what do we have?
                </span>
                <br />
                to{" "}
                <span className={styles.overviewPrototype2IntroQuestion}>
                  where can we save the most?
                </span>
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              To direct waste recovery efforts, annual spend by licensing model
              became the focal point.
              <br />
              Enterprise SaaS was the priority, where we expected most waste to
              concentrate.
            </Block>
            <Block size="lg" className={styles.contextBody}>
              Compliance moved from a basic status to the root cause, and I
              co-defined lifecycle stages,
              <br />
              from purchase to renewal, with our CPO.
            </Block>
          </div>
          {/* ── decisions map (was section.overview-prototype-2-decisions) ── */}
          <LazyMount>
            <OverviewPrototype2DecisionsMap />
          </LazyMount>
          {/* <PageCenterLine startBelow="[data-prototype-embed]" /> — the line growing down from the embed, hidden for now, not deleted */}
        </Section>

        {/* ── section.all-software-view ── */}
        {/* section.all-software-prototype merged in below the intro */}
        <Section
          className={`${styles.allSoftwareView} ${styles.allSoftwarePrototype}`}
        >
          {/* Previous intro (hidden, not deleted):
          <LabelBlock
            className={styles.allSoftwareViewTextBlock}
            size="display"
            label="All Software View"
            body="A complete, filterable catalog of everything owned."
          />
          */}
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">All Software View</Label>
              <p className={styles.contextHeading}>
                A complete, filterable catalog
                <br />
                of everything owned.
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              Early designs surfaced the right data but never made it
              actionable.
            </Block>
            <Block size="lg" className={styles.contextBody}>
              The final design sorted software by inactive cost, the spend on
              assigned licenses nobody was using, and flagged renewal along with usage statuses, so priorities were clear
              at a glance. I carried the same approach back to the final
              Overview.
            </Block>
          </div>
          {/* Detail line hidden for now:
          <Block size="lg" className={styles.allSoftwareViewDetailBlock}>
            This would enable teams to isolate exactly the subset of titles they
            needed to act on.
          </Block>
          */}
          {/* <PageCenterLine /> — the snake, hidden for now, not deleted */}
          <AllSoftwareViewTabs />
          <div
            className={styles.overviewPrototype1Intro}
            data-table-anatomy-intro
          >
            <div className={styles.contextHead}>
              <Label size="sm">Trust Through Transparency</Label>
              <p className={styles.contextHeading}>
                Every definition and calculation was a hover away, so teams
                could act on the numbers.
              </p>
            </div>
          </div>
          {/* Table close-up frame, hidden for now, not deleted:
          <AnatomyFrame data-table-anatomy-frame>
            <LazyMount>
              <RowAnatomyMap />
            </LazyMount>
          </AnatomyFrame>
          */}
          <AnatomyTooltipsRow data-table-anatomy-notes />
          {/* <PageCenterLine endAbove="[data-prototype-tabs]" /> — the line above the tab row, hidden for now, not deleted */}
          {/* <PageCenterLine startBelow="[data-all-software-embed]" /> — the line below the embed, hidden for now, not deleted */}
        </Section>

        {/* ── section.software-profile ── */}
        <Section className={styles.softwareProfile}>
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">Software Profile</Label>
              <p className={styles.contextHeading}>
                Each title opened into a profile, the official record of its
                identity, status and history.
              </p>
            </div>
          </div>
          {/* Previous intro (hidden, not deleted):
          <LabelBlock
            className={styles.softwareProfileTextBlock}
            size="display"
            label="Software Profile"
            body="The source of truth for a unique asset, unifying identity data, organizational context, and operational history."
          />
          */}
          <LazyMount>
            <SoftwareProfilePrototype1Map />
          </LazyMount>
          {/* <PageCenterLine /> — the snake, hidden for now, not deleted */}
        </Section>

        {/* ── section.profile-prototype-1 ── */}
        {/* Absorbed section.software-profile-quote (quote now left column here).
            Static Assumption/Finding cards + image replaced by the live hotspot
            experience — see SoftwareProfileLegacyHotspots.tsx. */}
        <Section className={styles.profilePrototype1}>
          {/* Quote column hidden — landing-view intro + QuoteBlock:
              "I designed the landing view to immediately answer the two most
              critical questions:" / "What is this software costing us? Is it
              actually being used?" */}
          <LazyMount>
            <SoftwareProfileDesignMap />
          </LazyMount>
          {/* <PageCenterLine endAbove="[data-question-row]" /> — the line above the button row, hidden for now, not deleted */}
          {/* <PageCenterLine startBelow="[data-profile-design-embed]" /> — the line below the prototype, hidden for now, not deleted */}
        </Section>

        <Section className={styles.lifecycleTimeline}>
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">Lifecycle Timeline</Label>
              <p className={styles.contextHeading}>
                A record of key events across an asset&apos;s operational life.
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              Lifecycle events depended on integration work. To keep a holistic
              view on this complex initiative and unblock prototyping, I
              proposed a set of events reflecting what teams need to know about
              an asset&apos;s history at each lifecycle stage.
            </Block>
          </div>
          <div className={styles.lifecycleTimelineImages}>
            <AnatomyFrame>
              <ImgCard inverse>
                <img
                  src="/images/software-observability/claude-timeline-output.jpg"
                  alt="Claude Output — lifecycle events"
                />
              </ImgCard>
            </AnatomyFrame>
            <AnatomyFrame>
              <ImgCard inverse>
                <img
                  src="/images/software-observability/timeline-prototype-1.jpg"
                  alt="Timeline Draft"
                />
              </ImgCard>
            </AnatomyFrame>
          </div>
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">Refining the Events</Label>
              <p className={styles.contextHeading}>
                Reaching a realistic, scalable set of
                <br />
                timeline events took some iterations.
              </p>
            </div>
          </div>
          {/* TEST: table version of the steps hidden, not deleted:
          <StepsTableCard rows={STEPS} data-lifecycle-steps />
          */}
          {/* Copy of the steps, directly below, to compare variations. */}
          <StepsTableCard
            rows={STEPS}
            variant="flow"
            data-lifecycle-steps
            data-lifecycle-steps-copy
          />
          {/* Previous intro (hidden, not deleted):
          <LabelBlock
            className={styles.lifecycleTimelineTextBlock}
            size="display"
            label="Lifecycle Timeline"
            body="A record of key events across an asset's operational life."
          />
          */}
          {/* <PageCenterLine /> — the snake, hidden for now, not deleted */}
        </Section>

        {/* ── section.final-lifecycle-timeline ── */}
        {/* Static before/after CardColumns + image replaced by the live hotspot
            experience — see LifecycleTimelineHotspots.tsx. */}
        <Section className={styles.finalLifecycleTimeline}>
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">Lifecycle Timeline Prototype 1</Label>
              <p className={styles.contextHeading}>
                I used Prototype 1 to put those milestones in front of product
                leadership, who aligned on the direction.
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              We later deprioritized the timeline to focus on helping teams
              reclaim licenses. By surfacing the requirement early, the team was
              ready for when we picked it up.
            </Block>
          </div>
          {/* Display block replaced by the embed's own caption (same label size
              as By Department / By Cost Center):
          <LabelBlock
            className={styles.finalLifecycleTimelineTextBlock}
            size="display"
            label="Lifecycle Timeline Prototype 01"
            body=""
          />
          */}
          <LazyMount>
            <LifecycleTimelinePrototypeMap />
          </LazyMount>
        </Section>

        {/* ── section.unifying-systems ── (absorbed Setting a Blueprint) */}
        <Section className={styles.unifyingSystems}>
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">Unifying Systems</Label>
              <p className={styles.contextHeading}>
                XOPS unifies systems, so every asset profile was designed to
                show its relationships to employees, devices and financials.
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              For software, that meant who held licenses, how active they were,
              where they were installed, and the contract behind them. That was
              everything teams needed to know what to reclaim and when, which
              made the profile the ideal place to start reclaiming.
            </Block>
            <Block size="lg" className={styles.contextBody}>
              I prototyped these views to show how those relationships could
              surface. They also helped product leadership and me decide whether
              the end-to-end reclamation flow was realistic within our project
              timeline.
            </Block>
          </div>
          <div className={styles.coreValueSteps}>
            <div className={styles.coreValueStep}>
              <AnatomyFrame>
                <ImgCard inverse>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/software-observability/financial-tab.jpg"
                    alt="Financial tab prototype"
                  />
                </ImgCard>
              </AnatomyFrame>
            </div>
            <div className={styles.coreValueStep}>
              <AnatomyFrame>
                <ImgCard inverse>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/software-observability/img.device-tab.jpg"
                    alt="Devices tab prototype"
                  />
                </ImgCard>
              </AnatomyFrame>
            </div>
            <div className={styles.coreValueStep}>
              <AnatomyFrame>
                <ImgCard inverse>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/software-observability/employee-tab.jpg"
                    alt="Employees tab prototype"
                  />
                </ImgCard>
              </AnatomyFrame>
            </div>
          </div>
          <div className={styles.coreValueSteps}>
            <div className={styles.coreValueStep}>
              <div className={styles.coreValueStepContent}>
                <div
                  className={`${styles.coreValueStepHead} ${styles.unifyingSystemsStepHead}`}
                >
                  <Label size="sm" color="secondary">
                    Financial Data
                  </Label>
                  <Tag variant="danger">Descoped</Tag>
                </div>
                <p className={styles.coreValueStepBody}>
                  A holistic view of finances required its own initiative.
                  Purchase orders and invoices were scattered across systems and
                  email, and an incomplete picture could mislead teams into
                  costly decisions.
                </p>
              </div>
            </div>
            <div className={styles.coreValueStep}>
              <div className={styles.coreValueStepContent}>
                <div
                  className={`${styles.coreValueStepHead} ${styles.unifyingSystemsStepHead}`}
                >
                  <Label size="sm" color="secondary">
                    Devices
                  </Label>
                  <Tag variant="danger">Descoped</Tag>
                </div>
                <p className={styles.coreValueStepBody}>
                  Knowing where software was installed meant integrating with
                  endpoint management tools and tying each install to a license
                  and employee. That was a significant workstream of its own.
                </p>
              </div>
            </div>
            <div className={styles.coreValueStep}>
              <div className={styles.coreValueStepContent}>
                <div
                  className={`${styles.coreValueStepHead} ${styles.unifyingSystemsStepHead}`}
                >
                  <Label size="sm">Employees</Label>
                  <Tag variant="success">Prioritized</Tag>
                </div>
                <p className={styles.coreValueStepBody}>
                  Listing employees with assigned licenses and sorting by
                  activity was a step forward, but teams still needed to know
                  where to direct each reclaim. That meant knowing which
                  department the employee belonged to and which cost center paid
                  for the license.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── section.calculating-cost ── */}
        <Section className={styles.calculatingCost}>
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">Calculating Cost</Label>
              <p className={styles.contextHeading}>
                Leveraging cost per license to keep a dollar figure.
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              Most of the financial data we expected from integrations
              didn&apos;t arrive in time. Rather than take cost away from
              customers, our Director of Product and I calculated total spend
              and unused cost from cost per license. Inactive cost was the part
              teams could reclaim.
            </Block>
          </div>
          <UnusedCostFormula className={styles.calculatingCostFormula} />
        </Section>

        {/* ── section.scoping-the-flow ── */}
        <Section className={styles.scopingTheFlow}>
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">Scoping the Flow</Label>
              <p className={styles.contextHeading}>
                Reclaiming licenses end to end inside XOPS
                <br />
                meant new engineering and design efforts for configuration and
                approval experiences.
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              That was too much for the timeline and deserved its own project. I
              scoped the MVP to identifying who to reclaim from, so teams only
              needed to take the final step themselves.
            </Block>
          </div>
          <FeasibilityDiagram className={styles.feasibilityDiagram} />
        </Section>

        {/* ── section.core-value-workflow ── Figma 38:179 */}
        <Section className={styles.coreValueWorkflow}>
          <div className={styles.contextHead}>
            <Label size="sm">Core value Workflow</Label>
            <p className={styles.contextHeading}>
              We landed on a three-step path that took teams from software to
              the people holding unused licenses.
            </p>
          </div>
          {/* Figma 40:262 */}
          <div className={styles.coreValueSteps}>
            {CORE_VALUE_STEPS.map((step, index) => (
              <div key={step.label} className={styles.coreValueStep}>
                <CoreValueCard {...step.card} />
                <div className={styles.coreValueStepContent}>
                  <div className={styles.coreValueStepHead}>
                    <Label size="sm">{`0${index + 1}`}</Label>
                    <Label size="sm">{step.label}</Label>
                  </div>
                  <p className={styles.coreValueStepBody}>{step.body}</p>
                </div>
              </div>
            ))}
            <CoreValueConnectors />
          </div>
        </Section>

        {/* ── section.inactive-license-distribution ── */}
        <Section className={styles.inactiveLicenseDistribution}>
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">Inactive License Distribution</Label>
              <p className={styles.contextHeading}>
                The profile&apos;s utilization summary showed how many licenses
                are inactive. To show teams who to reclaim from, I followed it
                with the employees, departments,
                <br />
                and cost centers holding them.
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              Inactive licenses tend to concentrate in a few departments and
              cost centers, so each breakdown showed only the top ten. That
              pointed teams to where reclaiming paid off most, and kept the view
              easy to scan.
            </Block>
          </div>
          {/* Was section.distribution-overview, now part of this section: the
              static Assumption/Finding cards + images across the 3 static sections
              (distribution-overview / inactive-by-departments /
              inactive-by-costCenter) were replaced by the live embeds. */}
          <InactiveLicenseDistributionMap />
        </Section>

        {/* ── section.overview-revisit ── */}
        <Section className={styles.overviewRevisit}>
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">Overview Revisit</Label>
              <p className={styles.contextHeading}>
                Early Insights discussions revealed an overlap with our latest
                Overview design.
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              The next step, Insights, would show the aggregate picture our data
              uncovered across utilization, compliance and financials. I removed
              the cards to avoid repetition.
            </Block>
          </div>
          <div className={styles.overviewRevisitEmbed}>
            <LazyMount>
              <OverviewRevisitEmbed />
            </LazyMount>
          </div>
        </Section>

        {/* ── section.what-shipped ── */}
        <Section className={styles.whatShipped}>
          <div className={styles.overviewPrototype1Intro}>
            <div className={styles.contextHead}>
              <Label size="sm">What Shipped</Label>
              <p className={styles.contextHeading}>
                Microsoft and ServiceNow alone still covered a large share of
                software spend.
              </p>
            </div>
            <Block size="lg" className={styles.contextBody}>
              Near the end of the profile designs, it became clear that only
              the Microsoft and ServiceNow integrations would be complete for
              the MVP.The rest were still in progress, since connecting and
              cleaning each source is complex work. Customers already used both,
              and because I designed for all software types, other sources could
              plug in later with some adjustments. The screens that follow show
              what shipped.
            </Block>
          </div>
          {/* Doubles as the final experience: opens on the final Overview and
              clicks through to All Software. */}
          <AnatomyFrame>
            <div className={styles.whatShippedViewport}>
              <LazyMount>
                <FinalExperienceEmbed />
              </LazyMount>
            </div>
          </AnatomyFrame>
        </Section>

        {/* ── section.impact-outcomes ── Core value Workflow's step layout,
            without the cards. */}
        <Section className={styles.coreValueWorkflow}>
          <div className={styles.contextHead}>
            <Label size="sm">Impact</Label>
            <p className={styles.contextHeading}>
              Value for customers, the platform and revenue.
            </p>
          </div>
          <div className={styles.coreValueSteps}>
            {IMPACT_STEPS.map((step, index) => (
              <div key={step.label} className={styles.coreValueStep}>
                <div className={styles.coreValueStepContent}>
                  <div className={styles.coreValueStepHead}>
                    <Label size="sm">{`0${index + 1}`}</Label>
                    <Label size="sm">{step.label}</Label>
                  </div>
                  <p className={styles.coreValueStepBody}>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {SHOW_NEXT_STEPS && (
          <>
            {/* ── section.next-steps ── */}
            <Section className={styles.nextSteps}>
              <LabelBlock
                className={styles.nextStepsTextBlock}
                size="display"
                label="Next Steps"
                body="Phase 1 made reclamation actionable at the software title level. Phase 2 expanded that intelligence to the portfolio, enabling vendor level comparisons across operational, compliance, and financial dashboards."
              />
            </Section>
          </>
        )}
      </main>
    </>
  );
}
