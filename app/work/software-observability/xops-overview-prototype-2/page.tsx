import { OverviewScreen } from "../xops-overview/OverviewScreen";

// Dev route for the case study's Overview Prototype 02: the final screen with the
// same props the case-study embed passes (no logos, plain-text utilization,
// no scroll fade, no Opportunity column).
export default function XopsOverviewPrototype2Page() {
  return (
    <OverviewScreen
      showLogos={false}
      showUtilizationTags={false}
      showScrollFade={false}
      showOpportunity={false}
    />
  );
}
