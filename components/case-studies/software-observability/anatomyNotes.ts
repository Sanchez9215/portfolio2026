// The Table Close-Up column descriptions, in column order (Total Spend and
// Licenses Purchased have no note).
export interface AnatomyNote {
  title: string;
  body: string;
}

export const ANATOMY_NOTES: AnatomyNote[] = [
  {
    title: "Publisher Logo",
    body: "Publisher logos created an immediate visual anchor, helping users recognize the product instantly without needing to read the full text.",
  },
  {
    title: "Vendor",
    body: "Vendor provides instant procurement context, helping teams link spend, renewals, and contracts without digging through external systems.",
  },
  {
    title: "Category",
    body: "Category gives clarity as to what the tool does, reducing interpretation effort and helping identify redundant software.",
  },
  {
    title: "Utilization Tag",
    body: "Color-coded tags made usage status instantly scannable, without requiring interpretation of raw numbers.",
  },
  {
    title: "Opportunity",
    body: 'Introducing a monetary "opportunity" value turned low usage into clear business impact, helping teams quickly understand where savings exist.',
  },
  {
    title: "Renewal Date + Countdown",
    body: "Pairing renewal dates with a countdown provided urgency at a glance, reducing the cognitive load of mentally calculating proximity.",
  },
];
