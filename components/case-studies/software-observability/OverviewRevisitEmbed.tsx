"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LiveEmbed from "@/components/LiveEmbed";
import { isStaticFinal } from "@/components/staticFinalState";
import { OverviewScreen } from "@/app/work/software-observability/xops-overview/OverviewScreen";
import AnatomyFrame from "./AnatomyFrame";
import { scheduleScrollTriggerRefresh } from "./scrollTriggerRefresh";

gsap.registerPlugin(ScrollTrigger);

// Where the frame has to be on screen before the change plays.
const START = "top 30%";
const HOLD_BEFORE = 0.8; // seconds to take in the "before" screen
const FADE_DURATION = 0.5;
const SLIDE_DURATION = 0.8;
// Frame height (native px) until the cards have been measured.
const FALLBACK_HEIGHT = 900;

// offsetTop is unaffected by LiveEmbed's scale, so these are native px.
function topWithin(el: HTMLElement, root: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

// The three cards the revisit removes, and the lifecycle block below them.
function findBlocks(root: HTMLElement) {
  const first = root.querySelector<HTMLElement>(
    '[data-hotspot="license-utilization-card"]',
  );
  const second = first?.nextElementSibling as HTMLElement | null | undefined;
  const third = second?.nextElementSibling as HTMLElement | null | undefined;
  const lifecycle = third?.nextElementSibling as HTMLElement | null | undefined;
  if (!first || !second || !third || !lifecycle) return null;
  return { cards: [first, second, third], lifecycle };
}

// The Overview before the revisit, cropped just under the three cards. Once in
// view they fade out and the lifecycle block slides up into their place.
export default function OverviewRevisitEmbed() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  // height: where the lifecycle block starts (cards + the gap under them).
  const [layout, setLayout] = useState<{ height: number; rise: number }>();

  useEffect(() => {
    const root = screenRef.current;
    if (!root) return;

    const measure = () => {
      const blocks = findBlocks(root);
      if (!blocks) return;
      const height = topWithin(blocks.lifecycle, root);
      const rise = height - topWithin(blocks.cards[0], root);
      setLayout((prev) =>
        prev?.height === height && prev.rise === rise
          ? prev
          : { height, rise },
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const root = screenRef.current;
    const trigger = triggerRef.current;
    const blocks = root && findBlocks(root);
    if (!trigger || !blocks || !layout) return;
    const { cards, lifecycle } = blocks;

    const media = gsap.matchMedia();
    const showFinal = () => {
      gsap.set(cards, { autoAlpha: 0 });
      gsap.set(lifecycle, { y: -layout.rise });
    };

    if (isStaticFinal(trigger)) {
      media.add("all", showFinal);
    } else {
      media.add("(prefers-reduced-motion: reduce)", showFinal);
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            delay: HOLD_BEFORE,
            scrollTrigger: {
              trigger,
              start: START,
              // Scrolling back above it resets, so it can be watched again.
              toggleActions: "play none none reset",
            },
          })
          .to(cards, { autoAlpha: 0, duration: FADE_DURATION })
          .to(lifecycle, {
            y: -layout.rise,
            duration: SLIDE_DURATION,
            ease: "power2.inOut",
          });
      });
    }

    scheduleScrollTriggerRefresh();
    return () => media.revert();
  }, [layout]);

  return (
    <div ref={triggerRef}>
      <AnatomyFrame>
        <LiveEmbed
          nativeWidth={1440}
          nativeHeight={layout?.height ?? FALLBACK_HEIGHT}
          disableCanvasTransition
        >
          <div ref={screenRef} style={{ position: "relative" }}>
            <OverviewScreen embedded />
          </div>
        </LiveEmbed>
      </AnatomyFrame>
    </div>
  );
}
