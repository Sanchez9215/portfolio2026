"use client";

import { useEffect, useRef, useState } from "react";
import {
  COLS,
  FAR,
  HORIZON,
  NEAR_BASE,
  PEAK_PX,
  DEFAULT_GEOMETRY,
  type Geometry,
  warpX,
  heightAt,
} from "./terrain";
import styles from "./MountainTerrain.module.css";

// Ridgeline terrain in perspective: a height field built from simplex noise
// (one tall pointed central peak, low foothills around it) on a ground plane,
// drawn as horizontal lines from the far rows to the near ones. Each row is
// filled with the page background before it is stroked, so nearer ridges hide
// the lines behind them. Static — drawn on mount, on resize and when the line
// detail changes. All the numbers below are first-pass look tunables.

export const DEFAULT_LINES = 50; // how many ridge lines the mountain has (more = denser)
const MIN_LINES = 30; // lowest the "Line detail" slider goes
const MAX_LINES = 220; // highest the "Line detail" slider goes
// How fast the lines fade from grey-500 to grey-1000 below the MVP box.
// 1 = steady fade. Lower (0.3) = goes dark right away, more contrast.
// Higher (2) = stays light, then goes dark near the bottom.
const GRADIENT_FALLOFF = 0.2;
const GRADIENT_STOPS = 10; // smoothness of the fade (more = smoother, no visible effect past ~24)

function hexToRgb(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// Edge fade of the ground footprint (the peak, at mid depth and centre, stays
// solid). Row depth z runs 0 (nearest) .. 1 (farthest); x runs -1 .. 1.
// Edge fades hidden for now (flip to true to bring them back).
const SHOW_EDGE_FADES = false;
const FRONT_FADE = 0.25; // rows nearer than this z fade out toward the front edge
const BACK_FADE_START = 0.65; // rows farther than this z fade out toward the back
const SIDE_FADE = 0.3; // each row fades over this much of its half-width at both ends

// Eases a 0..1 fade (smoothstep): no hard start or end, so the edges melt away.
const ease = (t: number) => t * t * (3 - 2 * t);
const SIDE_FADE_STOPS = 12; // gradient stops per side (more = smoother)

// Corner radius (px) of the front frame's bottom corners.
const FRONT_CORNER_RADIUS = 16;

const LINE_ALPHA_FAR = 0.45; // stroke opacity of the farthest row (nearest = 1)

// Terrain samples depend on the line count, not the canvas size, so they are
// cached per line count (and computed on first use, not at import).
const cache = new Map<number, { rows: Float32Array[]; max: number }>();
export function getSamples(lines: number) {
  const hit = cache.get(lines);
  if (hit) return hit;
  const rows: Float32Array[] = [];
  let max = 0;
  for (let r = 0; r < lines; r++) {
    const z = r / (lines - 1); // 0 near .. 1 far
    const row = new Float32Array(COLS);
    for (let c = 0; c < COLS; c++) {
      const x = (c / (COLS - 1)) * 2 - 1;
      const h = heightAt(x, z);
      max = Math.max(max, h);
      row[c] = h;
    }
    rows.push(row);
  }
  const result = { rows, max };
  cache.set(lines, result);
  return result;
}

interface MountainTerrainProps {
  /** Shows a "Line detail" slider under the canvas, for tuning. */
  controls?: boolean;
  /** Canvas-height fraction down to which the lines stay solid grey-500; below
   *  it they ease to grey-1000 at the lowest ridge, and the far-to-near opacity
   *  fade is off (the gradient carries the visibility change). */
  solidUntil?: number;
  /** The ground footprint's shape (front half-width, horizon); default = the
   *  original look. */
  geometry?: Geometry;
}

export default function MountainTerrain({
  controls = false,
  solidUntil,
  geometry = DEFAULT_GEOMETRY,
}: MountainTerrainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState(DEFAULT_LINES);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const css = getComputedStyle(canvas);
      // Fill colour under each ridge (hides the rows behind): the card colour.
      const background = css.getPropertyValue("--surface-card").trim();
      // Transparent sky, so the page center line shows down to the summit.
      ctx.clearRect(0, 0, width, height);
      // Every line is the card border colour, top to bottom (the fade below
      // therefore ends on the same colour it starts on).
      const lineColor = css.getPropertyValue("--surface-card-border").trim();
      const lineRgb = hexToRgb(lineColor);
      const fillRgb = hexToRgb(background);
      // One horizontal gradient per row: its colour at full strength through the
      // middle, easing to transparent at both ends (the sides of the footprint),
      // times `alpha` (the front/back/depth fade).
      const rowGradient = (
        rgb: number[],
        x0: number,
        x1: number,
        alpha: number,
      ) => {
        if (!SHOW_EDGE_FADES) return `rgb(${rgb[0]} ${rgb[1]} ${rgb[2]} / ${alpha})`;
        const g = ctx.createLinearGradient(x0, 0, x1, 0);
        const edge = SIDE_FADE / 2;
        const color = (a: number) =>
          `rgb(${rgb[0]} ${rgb[1]} ${rgb[2]} / ${a})`;
        // Eased ramp over each side, built from many stops.
        for (let i = 0; i <= SIDE_FADE_STOPS; i++) {
          const u = i / SIDE_FADE_STOPS;
          const a = color(alpha * ease(u));
          g.addColorStop(edge * u, a);
          g.addColorStop(1 - edge * u, a);
        }
        return g;
      };
      ctx.lineWidth = 1;
      ctx.lineJoin = "round";

      const { rows, max } = getSamples(lines);
      const cx = width / 2;
      const horizonY = height * geometry.horizon;
      const nearY = height * NEAR_BASE;
      let tipX = cx;
      let tipY = Infinity;
      // The front of the base: its left/right ends (nearest row) and rounded
      // bottom corners. The rows' fills are clipped to it so their square
      // corners don't poke out behind the rounded ones.
      const frontHalf = width * geometry.halfWidth * warpX(1);
      const xl = cx - frontHalf;
      const xr = cx + frontHalf;
      const radius = FRONT_CORNER_RADIUS;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(width, 0);
      ctx.lineTo(width, height - radius);
      ctx.lineTo(xr, height - radius);
      ctx.arcTo(xr, height, xr - radius, height, radius);
      ctx.lineTo(xl + radius, height);
      ctx.arcTo(xl, height, xl, height - radius, radius);
      ctx.lineTo(0, height - radius);
      ctx.closePath();
      ctx.clip();
      // Far rows first, so nearer rows paint over them.
      for (let r = lines - 1; r >= 0; r--) {
        const t = r / (lines - 1);
        const scale = 1 / (1 + t * FAR);
        const baselineY = horizonY + (nearY - horizonY) * scale;
        const lift = (height * PEAK_PX * scale) / max;
        const halfWidth = width * geometry.halfWidth * scale;
        const row = rows[r];
        // Front/back fade: 0 at the nearest and farthest rows, 1 in between.
        const z = r / (lines - 1);
        const depthAlpha = SHOW_EDGE_FADES
          ? ease(Math.min(z / FRONT_FADE, (1 - z) / (1 - BACK_FADE_START), 1))
          : 1;
        const rowAlpha =
          depthAlpha *
          (solidUntil === undefined
            ? LINE_ALPHA_FAR + (1 - LINE_ALPHA_FAR) * (1 - t)
            : 1);
        // The row's actual left/right ends (the footprint's edges are pulled in).
        const edge = warpX(1) * halfWidth;
        const x0 = cx - edge;
        const x1 = cx + edge;

        const trace = () => {
          for (let c = 0; c < COLS; c++) {
            const x = cx + warpX((c / (COLS - 1)) * 2 - 1) * halfWidth;
            const y = baselineY - row[c] * lift;
            if (y < tipY) {
              tipY = y;
              tipX = x;
            }
            if (c === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
        };

        // Fill below this row (inside the plane) with the background to hide
        // the rows behind it, then stroke just the ridge.
        ctx.beginPath();
        trace();
        ctx.lineTo(x1, height);
        ctx.lineTo(x0, height);
        ctx.closePath();
        ctx.fillStyle = rowGradient(fillRgb, x0, x1, depthAlpha);
        ctx.fill();

        ctx.beginPath();
        trace();
        ctx.strokeStyle = rowGradient(lineRgb, x0, x1, rowAlpha);
        ctx.stroke();
      }

      ctx.restore();

      // Front of the base: a card-border frame down the left and right edges of
      // the nearest row and across the bottom, the bottom corners rounded.
      {
        const front = rows[0];
        const frontLift = (height * PEAK_PX) / max;
        const yl = nearY - front[0] * frontLift;
        const yr = nearY - front[COLS - 1] * frontLift;
        ctx.beginPath();
        ctx.moveTo(xl, yl);
        ctx.lineTo(xl, height - radius);
        ctx.arcTo(xl, height, xl + radius, height, radius);
        ctx.lineTo(xr - radius, height);
        ctx.arcTo(xr, height, xr, height - radius, radius);
        ctx.lineTo(xr, yr);
        ctx.strokeStyle = lineColor;
        ctx.stroke();
      }

      // Marks the summit for PageCenterLine's endAbove (the canvas is the
      // wrap's first child, so canvas coordinates are wrap coordinates).
      const tip = tipRef.current;
      if (tip) {
        tip.style.left = `${tipX}px`;
        tip.style.top = `${tipY}px`;
      }
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [lines, solidUntil, geometry.halfWidth, geometry.horizon]);

  return (
    <div className={styles.wrap}>
      <canvas
        ref={canvasRef}
        className={styles.canvas}
        role="img"
        aria-label="Line illustration of a tall central mountain over low foothills"
      />
      <span ref={tipRef} data-peak-tip className={styles.tip} aria-hidden />
      {controls && (
        <label className={styles.control}>
          Line detail
          <input
            type="range"
            min={MIN_LINES}
            max={MAX_LINES}
            step={5}
            value={lines}
            onChange={(e) => setLines(Number(e.target.value))}
          />
          <span>{lines}</span>
        </label>
      )}
    </div>
  );
}
