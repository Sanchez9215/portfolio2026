"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  ConnectorLayer,
  TooltipColumn,
  type ColumnTooltip,
} from "./OverviewPrototype1QuestionsMap";
import styles from "./OverviewPrototype1QuestionsMap.module.css";

export type ProfileColumns = {
  left: ColumnTooltip[][];
  right: ColumnTooltip[][];
  /** Centre the left column's tooltip group vertically. */
  centerMiddleLeft?: boolean | "bottom";
  /** Same for the right column. */
  centerMiddleRight?: boolean | "bottom";
};

// Card = the 580px side panel; page = the 1440px All Software page it opens over.
const CARD_NATIVE_WIDTH = 580;
const PAGE_NATIVE_WIDTH = 1440;
// How visible the page behind the profile card is (0 = hidden, 1 = full).
const BACKDROP_OPACITY = 0.75;

// The page behind the profile card, as a zoomed-in crop: scaled to the card's
// own scale and placed so its right 580px lines up under the card, exactly as
// the open side panel sits over the page in the app. It's clipped to the
// frame's content area (inside its padding), so the frame's own edge stays
// visible around it and the overflow is trimmed there. Placement is a first
// pass — tune in-browser.
function ProfileBackdrop({
  frameRef,
  page,
}: {
  frameRef: React.RefObject<HTMLElement>;
  page: React.ReactNode;
}) {
  const clipRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{
    left: number;
    top: number;
    scale: number;
  } | null>(null);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    const clip = clipRef.current;
    if (!frame || !clip) return;
    // The card's live-embed container (the first one in the frame; the page
    // behind it has none).
    const findCard = () =>
      frame.querySelector<HTMLElement>('[class*="LiveEmbed_container"]');
    const ro = new ResizeObserver(() => measure());
    let observed: HTMLElement | null = null;
    function measure() {
      const card = findCard();
      if (!card) return;
      if (card !== observed) {
        if (observed) ro.unobserve(observed);
        ro.observe(card);
        observed = card;
      }
      const k = clip!.getBoundingClientRect();
      const c = card.getBoundingClientRect();
      if (!c.width) return;
      const scale = c.width / CARD_NATIVE_WIDTH;
      setBox({
        left: c.left - k.left - (PAGE_NATIVE_WIDTH - CARD_NATIVE_WIDTH) * scale,
        top: c.top - k.top,
        scale,
      });
    }
    measure();
    ro.observe(clip);
    // The card mounts after the frame (lazy embeds), so re-measure as the frame
    // fills in.
    const mo = new MutationObserver(measure);
    mo.observe(frame, { childList: true, subtree: true });
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [frameRef]);

  return (
    <div
      ref={clipRef}
      aria-hidden="true"
      data-profile-backdrop
      style={{
        position: "absolute",
        inset: "var(--spacing-md)",
        overflow: "hidden",
        borderRadius: "var(--border-radius-md)",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {box && (
        <div
          style={{
            position: "absolute",
            left: box.left,
            top: box.top,
            width: PAGE_NATIVE_WIDTH,
            transform: `scale(${box.scale})`,
            transformOrigin: "0 0",
            opacity: BACKDROP_OPACITY,
          }}
        >
          {page}
        </div>
      )}
    </div>
  );
}

// The Profile prototype's frame: the dark rounded frame holding the profile
// card (children, right-aligned) over a zoomed-in crop of the All Software page
// (`page`), flanked by the two tooltip columns with connector lines to the card.
// Renders into the parent's 12-column subgrid (see .softwareProfile /
// .profilePrototype1 in the page module).
export default function ProfileDrawerFrame({
  columns,
  page,
  frameProps,
  children,
}: {
  columns: ProfileColumns | null;
  page: React.ReactNode;
  /** Extra attributes for the frame element (e.g. a data-* hook). */
  frameProps?: Record<string, string>;
  children: React.ReactNode;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  return (
    <>
      {columns && <TooltipColumn
          side="left"
          groups={columns.left}
          centerMiddleGroup={columns.centerMiddleLeft}
        />}
      <div
        ref={frameRef}
        className={styles.frame}
        data-profile-frame
        {...frameProps}
      >
        {children}
        {/* After the card, so the card exists when this measures. */}
        <ProfileBackdrop frameRef={frameRef} page={page} />
      </div>
      {columns && (
        <TooltipColumn
          side="right"
          groups={columns.right}
          centerMiddleGroup={columns.centerMiddleRight}
        />
      )}
      {columns && (
        <ConnectorLayer tips={[...columns.left, ...columns.right].flat()} />
      )}
    </>
  );
}
