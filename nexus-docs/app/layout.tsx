import "@/design-systems/nexus/tokens.css";
import "./docs.css";
import Link from "next/link";
import { NAV } from "@docs/lib/nav";

export const metadata = { title: "Nexus Design System" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <div className="docs-shell">
          <aside className="docs-nav">
            <Link href="/" className="docs-brand">Nexus</Link>
            {NAV.map((section) => (
              <nav key={section.key} aria-label={section.label}>
                <h2>{section.label}</h2>
                <ul>
                  {section.items.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/${section.key}/${item.slug}`}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </aside>
          <main className="docs-main">{children}</main>
        </div>
      </body>
    </html>
  );
}
