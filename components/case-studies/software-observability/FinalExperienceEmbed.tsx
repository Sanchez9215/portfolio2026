"use client";

import { useMemo, useState } from "react";
import LiveEmbed from "@/components/LiveEmbed";
import { getDataset } from "@/design-systems/xops/data/generate";
import { publisherDataset } from "@/design-systems/xops/data/scope";
import { OverviewScreen } from "@/app/work/software-observability/xops-overview/OverviewScreen";
import { AllSoftwareScreen } from "@/app/work/software-observability/xops-all-software/AllSoftwareScreen";
import type { SoftwareSubKey } from "@/design-systems/xops/components/Sidebar";

// The final connected experience as its own embed: the final Overview and the
// final All Software, switched through the Sidebar (same onNavigate pattern as
// SoftwareExperienceEmbed). Fully interactive on load — no ghost-cursor
// autoplay and no click-to-unlock gate. Height-bounded parent required (LiveEmbed
// `scroll` fills it and scrolls natively).
// The MVP shipped with these two only. ServiceNow ITSM's contract end is moved
// inside the renewal window so the Renewal tab isn't empty.
const ITSM_RENEWAL_DATE = "2026-04-15";

function shippedDataset() {
  const ds = publisherDataset(getDataset(), ["Microsoft", "ServiceNow"]);
  return {
    ...ds,
    procurement: ds.procurement.map((p) =>
      p.productSku === "NOW-ITSM"
        ? { ...p, contractExpirationDate: ITSM_RENEWAL_DATE }
        : p,
    ),
  };
}

export default function FinalExperienceEmbed() {
  const [screen, setScreen] = useState<SoftwareSubKey>("overview");
  const dataset = useMemo(shippedDataset, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        isolation: "isolate",
      }}
    >
      <LiveEmbed nativeWidth={1440} scroll>
        {screen === "overview" ? (
          <OverviewScreen
            onNavigate={setScreen}
            showSecondaryCards={false}
            dataset={dataset}
            embedded
          />
        ) : (
          <AllSoftwareScreen
            onNavigate={setScreen}
            dataset={dataset}
            embedded
          />
        )}
      </LiveEmbed>
    </div>
  );
}
