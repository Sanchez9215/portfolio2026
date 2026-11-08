export type NavItem = { slug: string; label: string };
export type NavSection = { key: "foundations" | "components"; label: string; items: NavItem[] };

// Core scope only (motion/interaction/illustration parked). Pages are filled one by one.
export const NAV: NavSection[] = [
  {
    key: "foundations",
    label: "Foundations",
    items: [
      { slug: "color", label: "Color" },
      { slug: "typography", label: "Typography" },
      { slug: "spacing", label: "Spacing" },
      { slug: "radius", label: "Radius" },
      { slug: "elevation", label: "Elevation" },
      { slug: "grid", label: "Grid" },
      { slug: "iconography", label: "Iconography" },
    ],
  },
  {
    key: "components",
    label: "Components",
    items: [
      { slug: "button", label: "Button" },
      { slug: "tag", label: "Tag" },
      { slug: "card", label: "Card" },
      { slug: "table", label: "Table" },
      { slug: "dropdown", label: "Dropdown" },
      { slug: "tooltip", label: "Tooltip" },
    ],
  },
];

export function findItem(section: NavSection["key"], slug: string) {
  return NAV.find((s) => s.key === section)?.items.find((i) => i.slug === slug);
}
