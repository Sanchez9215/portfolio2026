import { notFound } from "next/navigation";
import { NAV, findItem } from "@docs/lib/nav";

export function generateStaticParams() {
  return NAV.find((s) => s.key === "foundations")!.items.map((i) => ({ slug: i.slug }));
}

export default function FoundationPage({ params }: { params: { slug: string } }) {
  const item = findItem("foundations", params.slug);
  if (!item) notFound();
  return (
    <>
      <h1>{item.label}</h1>
      <p>Documentation coming soon.</p>
    </>
  );
}
