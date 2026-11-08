"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Label from "@/components/Label";
import Block from "@/components/Block";
import styles from "./BridgeOpener.module.css";
import { BRIDGE_TIP_VIEWPORT_POSITION } from "./bridgeScroll";
import {
  BURST_RAYS,
  BURST_RAY_STROKE_WIDTH,
  BURST_BOUNDS,
} from "./bridge-burst-rays";
import { scheduleScrollTriggerRefresh } from "./scrollTriggerRefresh";
import { isStaticFinal } from "@/components/staticFinalState";

gsap.registerPlugin(ScrollTrigger);

// Rays light counter-clockwise ("backwards"), starting at the bottom-right ray
// beside the gap at the bottom and ending at the bottom-left ray beside it. The
// data runs clockwise from the top ray, so that start is the last ray before
// the gap (index 15 of 31) and the sweep walks the indices backwards, wrapping.
const RAY_SWEEP_START = Math.floor(BURST_RAYS.length / 2);
const RAY_SWEEP_ORDER = BURST_RAYS.map(
  (_, step) =>
    (RAY_SWEEP_START - step + BURST_RAYS.length) % BURST_RAYS.length
);

// TEMP: true shows the burst filled in (every ray lit) with no scroll
// animation. Set false to restore the scroll-driven sweep.
const BURST_FINAL_STATE = true;

// The snake grows out of the "Working Backwards" label, this far (--spacing-md)
// from the end of its text, runs to the section's centre, bends down (corner
// radius --spacing-xl) and stops this far (--spacing-sm) above the bridge
// cards' header, where BridgeCards' own stem takes over.
const LABEL_LINE_GAP = 16;
const SNAKE_CORNER_RADIUS = 32;
const SNAKE_END_GAP = 8;

// Each list title / item fades in as the line tip reaches its centre.
const REVEAL_FADE_SECONDS = 0.3;

// Order is the agreed logical order (Own → Used → Cost → Compliant), matching Figma 2394:1464.
const FUNDAMENTAL_QUESTIONS = [
  "What do we own?",
  "How is it used?",
  "What does it cost?",
  "Are we compliant?",
];

// SAM first, per the agreed role order (Figma 2394:1463).
const CORE_ROLES = [
  "Software Asset Manager",
  "Financial Specialist",
  "IT Operations Manager",
];

// Figma node 2385:958 — the bridge's opener: burst backdrop, framing question,
// and the two lists hanging off the spine. The spine itself is drawn by
// BridgeSpine at the section level so it can run continuously past this block.
export default function BridgeOpener() {
  const rootRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<SVGSVGElement>(null);
  const snakeRef = useRef<SVGSVGElement>(null);
  const snakePathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // DOM order is reading order: question titles/items, then the roles.
    const items = root.querySelectorAll<HTMLElement>(`.${styles.reveal}`);
    const burst = burstRef.current;

    // Static final state: every ray lit, every list title/item shown.
    if (isStaticFinal(root)) {
      if (burst) {
        const lit = getComputedStyle(document.documentElement)
          .getPropertyValue("--color-grey-500")
          .trim();
        gsap.set(burst.querySelectorAll("line"), { stroke: lit });
      }
      gsap.set(items, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      if (burst && BURST_FINAL_STATE) {
        const lit = getComputedStyle(document.documentElement)
          .getPropertyValue("--color-grey-500")
          .trim();
        gsap.set(burst.querySelectorAll("line"), { stroke: lit });
      } else if (burst) {
        // Rays start in the card color and light to grey-500 as the burst
        // scrolls in. Token values are read off :root so the tween runs on
        // real colors.
        const rootStyle = getComputedStyle(document.documentElement);
        const from = rootStyle.getPropertyValue("--surface-card").trim();
        const to = rootStyle.getPropertyValue("--color-grey-500").trim();
        const rays = Array.from(burst.querySelectorAll("line"));
        gsap.fromTo(
          RAY_SWEEP_ORDER.map((index) => rays[index]),
          { stroke: from },
          {
            stroke: to,
            ease: "none",
            stagger: { each: 1 },
            duration: 1,
            scrollTrigger: {
              trigger: burst,
              start: "top top",
              endTrigger: root.querySelector("[data-bridge-question]"),
              end: "center center",
              scrub: true,
            },
          }
        );
      }
      items.forEach((el) => {
        const fadeTo = (opacity: number) =>
          gsap.to(el, {
            opacity,
            duration: REVEAL_FADE_SECONDS,
            ease: "none",
            overwrite: true,
          });
        ScrollTrigger.create({
          trigger: el,
          start: `center ${BRIDGE_TIP_VIEWPORT_POSITION}`,
          onEnter: () => fadeTo(1),
          onLeaveBack: () => fadeTo(0),
        });
      });
    }, root);

    scheduleScrollTriggerRefresh();
    return () => ctx.revert();
  }, []);

  // Snake: starts LABEL_LINE_GAP right of the label's text, level with its
  // middle, runs to the opener's centre, bends down and ends SNAKE_END_GAP above
  // the bridge cards. Measured from the real label and cards, and drawn along
  // its length as the page scrolls: it starts when the label reaches the shared
  // tip point and finishes when its end does, so BridgeCards' stem picks up
  // exactly where it stops.
  useEffect(() => {
    const root = rootRef.current;
    const svg = snakeRef.current;
    const path = snakePathRef.current;
    const section = root?.closest("section");
    const label = root?.querySelector<HTMLElement>(
      "[data-bridge-question] > span"
    );
    const cards = section?.querySelector<HTMLElement>("[data-bridge-cards]");
    if (!root || !svg || !path || !section || !label || !cards) return;

    let length = 0;
    const layout = () => {
      const rootRect = root.getBoundingClientRect();
      const labelRect = label.getBoundingClientRect();
      const cardsRect = cards.getBoundingClientRect();
      const startX = labelRect.right - rootRect.left + LABEL_LINE_GAP;
      const startY = labelRect.top + labelRect.height / 2 - rootRect.top;
      const centreX = rootRect.width / 2;
      const endY = cardsRect.top - rootRect.top - SNAKE_END_GAP;
      const radius = Math.max(
        0,
        Math.min(SNAKE_CORNER_RADIUS, centreX - startX, endY - startY)
      );
      svg.setAttribute("width", `${rootRect.width}`);
      svg.setAttribute("height", `${Math.max(0, endY)}`);
      path.setAttribute(
        "d",
        `M ${startX} ${startY} H ${centreX - radius} A ${radius} ${radius} 0 0 1 ${centreX} ${startY + radius} V ${endY}`
      );
      length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
    };
    layout();

    const resizeObserver = new ResizeObserver(layout);
    resizeObserver.observe(section);
    document.fonts?.ready?.then(layout);

    if (isStaticFinal(root)) {
      path.style.strokeDashoffset = "0";
      return () => resizeObserver.disconnect();
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        path,
        { strokeDashoffset: () => length },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: label,
            start: `center ${BRIDGE_TIP_VIEWPORT_POSITION}`,
            endTrigger: cards,
            end: `top-=${SNAKE_END_GAP} ${BRIDGE_TIP_VIEWPORT_POSITION}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }, root);

    scheduleScrollTriggerRefresh();
    return () => {
      resizeObserver.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={styles.opener}
      data-bridge-opener="true"
      style={
        {
          "--burst-side": BURST_BOUNDS.size,
        } as React.CSSProperties
      }
    >
      <div className={styles.burstStage}>
        <svg
          ref={burstRef}
          className={styles.burst}
          viewBox={`${BURST_BOUNDS.x} ${BURST_BOUNDS.y} ${BURST_BOUNDS.size} ${BURST_BOUNDS.size}`}
          aria-hidden="true"
        >
          {BURST_RAYS.map(([x1, y1, x2, y2], index) => (
            <line
              key={index}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              strokeWidth={BURST_RAY_STROKE_WIDTH}
            />
          ))}
        </svg>
      </div>
        <svg ref={snakeRef} className={styles.snake} aria-hidden="true">
          <path ref={snakePathRef} />
        </svg>
        <div className={styles.question} data-bridge-question="true">
          <Label size="lg">Working Backwards</Label>
          <Block size="2xl" color="secondary">
            What must we know to guarantee zero waste, total compliance, and
            optimized spend?
          </Block>
        </div>
      {/* The two lists (fundamental questions, core roles) are hidden for now,
          not deleted:
      <div className={styles.questionList}>
        <Label size="lg" className={styles.reveal}>
          The Fundamental Questions
        </Label>
        <ul>
          {FUNDAMENTAL_QUESTIONS.map((question) => (
            <li key={question} className={styles.reveal}>
              <span className={styles.diamond} aria-hidden="true" />
              <Block size="lg">{question}</Block>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.roleList}>
        <Label size="lg" className={styles.reveal}>
          3 roles at the core
        </Label>
        <ul>
          {CORE_ROLES.map((role) => (
            <li key={role} className={styles.reveal}>
              <Block size="lg">{role}</Block>
              <span className={styles.diamond} aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
      */}
    </div>
  );
}
