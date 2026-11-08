import { notFound } from "next/navigation";
import { NAV, findItem } from "@docs/lib/nav";

export function generateStaticParams() {
  return NAV.find((s) => s.key === "components")!.items.map((i) => ({ slug: i.slug }));
}

export default function ComponentPage({ params }: { params: { slug: string } }) {
  const item = findItem("components", params.slug);
  if (!item) notFound();
  return (
    <>
      <h1>{item.label}</h1>
      <p>Documentation coming soon.</p>
    </>
  );
}
