"use client";

import { useState } from "react";
import LiveEmbed from "@/components/LiveEmbed";
import { DataHealthScreen } from "@/app/work/data-health-monitor/prototype/DataHealthScreen";
import { DomainHealthScreen } from "@/app/work/data-health-monitor/prototype/DomainHealthScreen";
import styles from "./DataHealthEmbed.module.css";

const NATIVE_WIDTH = 1440;

// The real prototype, interactive, inside the Home row's fixed box. Opens on
// the main Data Health page; clicking the Infrastructure row swaps to the
// domain screen (and "Back to Overview" swaps back) inside the embed, with a
// short fade and no scripted cursor. `scroll` mode gives the row's fixed 16/10
// box something to bound, with the real (taller) page scrolling inside it.
export default function DataHealthEmbed() {
  const [screen, setScreen] = useState<"overview" | "domain">("overview");

  // The screens' sidebar and header use real links: stop them from leaving the
  // Home page. Screen changes go through the props below instead.
  const blockLinks = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) e.preventDefault();
  };

  return (
    <div className={styles.frame} onClickCapture={blockLinks}>
      {/* key: remounts on each swap, so the fade runs and the scroll resets to the top */}
      <div key={screen} className={styles.screen}>
        <LiveEmbed nativeWidth={NATIVE_WIDTH} scroll>
          {screen === "overview" ? (
            <DataHealthScreen onOpenDomain={() => setScreen("domain")} />
          ) : (
            <DomainHealthScreen onBack={() => setScreen("overview")} />
          )}
        </LiveEmbed>
      </div>
    </div>
  );
}
