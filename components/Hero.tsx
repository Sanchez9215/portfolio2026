/**
 * Hero — home page hero, left column.
 *
 * Built from Figma node 724:11 ("Hero", Portfolio Review file), row 758:47:
 * left column (782:58): label → headline → RESUME / WORK buttons → COPY
 * EMAIL / LINKEDIN links. Right column (782:55): Rapid AI Prototyping / Zero
 * to One blocks. The prototype below is built next.
 *
 * No entrance animation for now (user). Letter spacing normal throughout.
 *
 * RESUME / WORK are the new square "mono" buttons (--button-mono-* tokens),
 * hero-only for now — the site's Button component is untouched. RESUME has
 * no link yet (user: show it, link later).
 */

"use client";

import { useEffect, useRef, useState } from "react";
import Label from "./Label";
import MonoButton from "./MonoButton";
import LiveEmbed from "./LiveEmbed";
import "@/design-systems/nexus/tokens.css";
import { ConnectedNavProvider } from "@/design-systems/nexus/components/ConnectedNav";
import { AllRequestsScreen } from "@/app/work/nexus/all-requests/AllRequestsScreen";
import styles from "./Hero.module.css";

const EMAIL = "hello@edgarsanchez.design";
const LINKEDIN_URL = "https://www.linkedin.com/in/edgar-sanchez-a19b53131";

// How long "COPIED" shows after COPY EMAIL is clicked, before it reverts.
const COPIED_RESET_MS = 2000;

// Figma's own line breaks (desktop).
const HEADLINE_LINES = [
  "I design and build software",
  "at the intersection of complex",
  "data and high-stakes decisions.",
];

// Right column (Figma 782:55) — title / lead / supporting line per block.
const BLOCKS = [
  {
    title: "Rapid AI Prototyping",
    lead: "I build working prototypes with Figma, Claude Code and VS Code.",
    support:
      "A code-first design system, backed by guardrails, skills and decision docs, keeps every build true to the design and its intent.",
  },
  {
    title: "Zero to One",
    lead: "I thrive in early-stage environments.",
    support:
      "I’m in it for the rush of building from scratch and untangling tough problems with people who love the challenge.",
  },
];

// The prototype renders at this native size, then LiveEmbed scales it to the
// container. 1728×1084 is the browser window in the user's reference screenshot
// (3456×2168 at 2x); the container's height follows the scaled prototype.
const PROTOTYPE_NATIVE_WIDTH = 1728;
const PROTOTYPE_NATIVE_HEIGHT = 1084;

// The XOPS mark in the prototype's sidebar (same as the Nexus layout's).
const xopsLogo = (
  <>
    <img src="/nexus/svg/prototype/XOPSLogo.svg" alt="XOPS" width={81} height={24} className="logo-light" />
    <img src="/nexus/svg/prototype/XOPSLogoDark.svg" alt="XOPS" width={81} height={24} className="logo-dark" />
  </>
);

// Prototype tabs (Figma 803:122). One for now; more prototypes become more
// tabs.
// `lead` is one string per line (forced breaks, like the headline).
const PROTOTYPES: { title: string; lead?: string[]; description?: string; href?: string }[] = [
  {
    title: "Agent Orchestration",
    lead: ["A live view of AI agents fulfilling IT requests", "across systems."],
    description:
      "It shows progress, what triggered what, and where work is stuck and needs human intervention.",
    href: "/work/nexus/all-requests",
  },
];

// Folder-tab outline: rounded corner where the top edge turns into the 45°
// diagonal. Mirrors --border-radius-md (16px); SVG path math needs a number.
const TAB_CORNER_RADIUS = 16;
// Mirrors --border-card (1px) — the outline's stroke width.
const TAB_STROKE = 1;

// Left edge → rounded top-left corner → top edge → rounded corner → 45°
// diagonal down to the container's top border (which the tab's bottom border
// sits on). Both corners use the same radius. w/h = the tab's outer size.
function tabOutlinePath(w: number, h: number) {
  const r = TAB_CORNER_RADIUS;
  const half = TAB_STROKE / 2;
  const t = r * Math.tan(Math.PI / 8); // corner → tangent point
  const d = t / Math.SQRT2; // same distance, along the diagonal
  return [
    `M ${half} ${h}`,
    `V ${half + r}`,
    `A ${r} ${r} 0 0 1 ${half + r} ${half}`,
    `H ${w - t}`,
    `A ${r} ${r} 0 0 1 ${w + d} ${half + d}`,
    `L ${w + h - TAB_STROKE} ${h - half}`,
  ].join(" ");
}

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tabRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [tabSizes, setTabSizes] = useState<{ w: number; h: number }[]>([]);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  // Tab outlines are drawn from each tab's measured size, so the diagonal
  // always lands on the container whatever the description's height.
  useEffect(() => {
    const els = tabRefs.current.filter((el): el is HTMLDivElement => !!el);
    const measure = () =>
      setTabSizes(els.map((el) => ({ w: el.offsetWidth, h: el.offsetHeight })));
    measure();
    const observer = new ResizeObserver(measure);
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      return;
    }
    setCopied(true);
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopied(false), COPIED_RESET_MS);
  };

  return (
    <section className={styles.section}>
      <div className={styles.row}>
        <div className={styles.content}>
          <div className={styles.headlineGroup}>
            <Label size="md">Senior Product Designer</Label>
            <h1 className={styles.headline}>
              {HEADLINE_LINES.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </h1>
          </div>

          <div className={styles.actions}>
            {/* TEMPORARY: Resume hidden and Work made primary until the RESUME
                link exists. Next hero pass: restore
                <MonoButton variant="primary" disabled>Resume</MonoButton>
                set Work back to variant="secondary", and delete the
                `.actions > :nth-child(n + 2)` rule in Hero.module.css. */}
            <MonoButton variant="primary" href="#work">
              Work
            </MonoButton>

            <MonoButton variant="link" icon="content_copy.svg" onClick={copyEmail}>
              <span aria-live="polite">{copied ? "Copied" : "Copy Email"}</span>
            </MonoButton>
            <MonoButton variant="link" icon="arrow_outward.svg" href={LINKEDIN_URL} external>
              LinkedIn
            </MonoButton>
          </div>
        </div>

        <div className={styles.blocks}>
          {BLOCKS.map((block) => (
            <div key={block.title} className={styles.block}>
              <Label size="xs">{block.title}</Label>
              <p className={styles.blockLead}>{block.lead}</p>
              <p className={styles.blockSupport}>{block.support}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.prototypes}>
        <p className={styles.prototypesIntro}>
          Right now, I&rsquo;m rebuilding past projects as working front ends.{" "}
          Click around or open full view.
        </p>

        <div className={styles.tabRow}>
          <div className={styles.tabs}>
            {PROTOTYPES.map((prototype, i) => {
              const size = tabSizes[i];
              return (
                <div
                  key={prototype.title}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  className={styles.tab}
                  // Each tab's diagonal needs its own height of room to the
                  // right, so the next tab's left edge starts where it ends.
                  style={size ? { marginRight: size.h } : undefined}
                >
                  {size && (
                    <svg
                      className={styles.tabOutline}
                      width={size.w + size.h}
                      height={size.h}
                      aria-hidden="true"
                    >
                      <path d={tabOutlinePath(size.w, size.h)} />
                    </svg>
                  )}
                  <Label size="xs">{prototype.title}</Label>
                  {prototype.lead && (
                    <p className={styles.tabLead}>
                      {prototype.lead.map((line, j) => (
                        <span key={line}>
                          {j > 0 && <br />}
                          {line}
                        </span>
                      ))}
                    </p>
                  )}
                  {prototype.description && (
                    <p className={styles.tabDescription}>{prototype.description}</p>
                  )}
                </div>
              );
            })}
          </div>
          <a
            className={`${styles.link} ${styles.fullViewLink}`}
            href={PROTOTYPES[0].href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open full view
            <span
              className={`${styles.linkIcon} ${styles.linkMaskIcon}`}
              style={{ "--icon-src": "url(/icons/arrow_outward.svg)" } as React.CSSProperties}
              aria-hidden="true"
            />
          </a>
        </div>

        {/* data-theme scopes the Nexus dark colors to this box only. */}
        <div
          className={styles.prototypeContainer}
          data-theme="dark"
          style={
            {
              "--nexus-shell-height": `${PROTOTYPE_NATIVE_HEIGHT}px`,
            } as React.CSSProperties
          }
        >
          <LiveEmbed
            nativeWidth={PROTOTYPE_NATIVE_WIDTH}
            nativeHeight={PROTOTYPE_NATIVE_HEIGHT}
          >
            <ConnectedNavProvider logo={xopsLogo}>
              <AllRequestsScreen />
            </ConnectedNavProvider>
          </LiveEmbed>
        </div>
      </div>
    </section>
  );
}
