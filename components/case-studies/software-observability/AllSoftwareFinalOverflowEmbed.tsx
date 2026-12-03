"use client";

import ImgCard from "@/components/ImgCard";
import LiveEmbed from "@/components/LiveEmbed";
import { AllSoftwareScreen } from "@/app/work/software-observability/xops-all-software/AllSoftwareScreen";
import styles from "./OverviewEmbedRadius.module.css";

// The final All Software design as a bare live embed in the same format as
// AllSoftwareLegacyEmbed: the page is one viewport tall (100vh native, like the
// legacy page, so both prototypes have the same height) and has no inner scroll
// window, so the table's overflow can show past the page's right edge. Sidebar's onNavigate is
// a no-op so nav items stay hoverable without routing the visitor away.
export default function AllSoftwareFinalOverflowEmbed({
  nativeWidth = 1440,
}: {
  nativeWidth?: number;
}) {
  return (
    <ImgCard variant="embed" allowOverflow>
      <LiveEmbed
        nativeWidth={nativeWidth}
        disableCanvasTransition
        className={styles.liveEmbed}
      >
        <AllSoftwareScreen hideRegionFilter onNavigate={() => {}} />
      </LiveEmbed>
    </ImgCard>
  );
}
