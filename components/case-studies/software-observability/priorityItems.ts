// The product priorities, one per ring / mountain callout, in order: the six
// MVP items first, then the post-MVP ones. On the mountain they alternate left,
// right, so the order here sets each side's top-to-bottom order. level = fraction of the terrain's
// max height the item sits at (summit highest). opacity: MVP items 1, the rest
// fade step by step. Copy states needs only; solutions come later in the story.
export type PriorityItem = { title: string; body: string; level: number; opacity: number };

export const PRIORITY_ITEMS: PriorityItem[] = [
  { title: "Usage visibility", level: 0.88, opacity: 1, body: "See which licenses are in use and which aren't." },
  { title: "Compliance risk", level: 0.8, opacity: 1, body: "Start with over-assignment, the easiest to spot, but stay open to other risks integration work could uncover." },
  { title: "Cost of waste", level: 0.72, opacity: 1, body: "Put a dollar figure on unused licenses." },
  { title: "Renewal timing", level: 0.64, opacity: 1, body: "Know when a decision is due before a contract renews." },
  { title: "Waste ownership", level: 0.57, opacity: 1, body: "Know which teams and people hold unused licenses." },
  { title: "Departed employees", level: 0.5, opacity: 1, body: "Catch licenses still held by people who have left." },
  { title: "Contract terms", level: 0.43, opacity: 0.7, body: "Track terms, history, forecasts, discounts and credits for each contract." },
  { title: "Regional view", level: 0.37, opacity: 0.5, body: "See licenses and spend by region." },
  { title: "Installed footprint", level: 0.31, opacity: 0.35, body: "See what's installed on servers and devices." },
];

