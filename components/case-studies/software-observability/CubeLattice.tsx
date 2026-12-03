"use client";

// First pass (not yet visually confirmed) — isometric lattice of separated
// cubes (count x count x count, only the outer shell is drawn), flat 2D SVG:
// dark faces (--surface-base) so nearer cubes hide the lines behind them,
// 1px grey-500 outlines. No rotation, no interaction — each cube just floats
// up and down a few px, phase-staggered along the lattice diagonal so the
// motion rolls through the figure. Tune the constants below.

import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import {
  forceLink,
  forceManyBody,
  forceRadial,
  forceSimulation,
  forceX,
  forceY,
} from "d3-force";
import styles from "./CubeLattice.module.css";
import FrameworkLevelCallouts from "./FrameworkLevelCallouts";

// Cube edge as a fraction of its cell pitch (the rest is the gap).
const CUBE_RATIO = 0.7;
// Float defaults (proposed — tune). Distance is in rendered px.
const DEFAULT_FLOAT_PX = 7;
const DEFAULT_PERIOD_SECONDS = 4;
// How much of one float cycle the phase offset spans across the diagonal.
const DEFAULT_STAGGER_CYCLES = 0.5;
// Gap between the cubes' outermost silhouette and the hexagon outline.
const DEFAULT_OUTLINE_OFFSET_PX = 64;
// Pulses swelling along the outline (proposed — tune).
// Gap between the hexagon's top/bottom corners and the Insights ring.
const RING_OFFSET_PX = 32;
// Insights ring: organic distortion zones that break out of the circle as
// line-chart-like shapes, travel a little, then calm back into the border
// (proposed — tune). Outward only.
const RING_POINTS = 1440; // enough samples that spike tips stay crisp
const RING_ZONE_COUNT = 6;
const RING_AMPLITUDE_RATIO = 0.28; // peak height, of the ring's radius
const RING_ZONE_WIDTH_RADIANS: [number, number] = [0.9, 1.6]; // arc covered
const RING_ZONE_DURATION_SECONDS: [number, number] = [6, 10];
const RING_ZONE_TRAVEL_RADIANS: [number, number] = [0.3, 0.9];
const RING_ZONE_GAP_SECONDS: [number, number] = [0.2, 1];
const RING_ZONE_FIRST_STAGGER_SECONDS = 0.8;
// The trace is pinned to the ring (fixed in ring coordinates); a zone is just
// a smooth window sliding over it, so peaks grow/fade without shimmering.
// Cycles are counted around the whole ring (wavelength ~ circumference / n).
const RING_SINE_CYCLES: [number, number] = [14, 24]; // smooth sine mode
const RING_SHARP_BASE_CYCLES: [number, number] = [18, 28]; // line-chart mode
// Peakiness of line-chart mode: >1 narrows peaks and flattens valleys while
// staying smooth (no corners).
const RING_SHARP_PEAKINESS = 6;
// Level callouts: cards sit this far outside the ring, stacked with this gap.
const CALLOUT_STACK_GAP_PX = 32;
// Insights threshold: a dashed circle this far outside the ring, which the
// distortion zones rise above and fall back below.
const THRESHOLD_OFFSET_PX = 16;
const PULSE_COUNT = 3;
const PULSE_LENGTH_PX = 6; // along the outline
const PULSE_PEAK_PX = 6; // thickest point
const PULSE_SAMPLES = 24; // points per side of the spindle
const PULSE_DURATION_SECONDS: [number, number] = [4, 7];
const PULSE_TRAVEL_RATIO: [number, number] = [0.25, 0.6]; // of the perimeter
const PULSE_GAP_SECONDS: [number, number] = [0.5, 2]; // between runs
const PULSE_FIRST_STAGGER_SECONDS = 1.3;
// Data dots (proposed, tune by eye). Small groups ("flocks") of dots leave a
// random cube, drift together like a cloud toward the nearest moving dash, and
// get absorbed into it one at a time. Sizes and gaps are in screen pixels.

// How many
const DOT_COUNT = 900; // total dots on screen
const DOT_GROUP_COUNT = 100; // how many flocks; each gets DOT_COUNT / this dots
const DOT_RADIUS_PX = 1.5; // size of one dot
// What the dots mean (colours live in the CSS module). Shares add up to 1;
// they are spread evenly through the dots, so every flock gets a mix.
const DOT_COLOR_SHARES = {
  other: 0.75, // white
  healthy: 0, // green (off)
  warning: 0.15, // yellow
  issue: 0.1, // red
} as const;
type DotKind = keyof typeof DOT_COLOR_SHARES;
const DOT_KINDS = Object.keys(DOT_COLOR_SHARES) as DotKind[];

// Same dot always gets the same kind (no randomness, so server and browser
// agree); the golden-ratio step scatters the kinds evenly across the dots.
function dotKind(index: number): DotKind {
  const t = (index * 0.6180339887) % 1;
  let total = 0;
  for (const kind of DOT_KINDS) {
    total += DOT_COLOR_SHARES[kind];
    if (t < total) return kind;
  }
  return DOT_KINDS[DOT_KINDS.length - 1];
}

// When a flock leaves
const DOT_GROUP_WAIT_SECONDS: [number, number] = [8, 12]; // pause before a flock's next trip (min, max)
const DOT_CLOUD_RADIUS_PX = 12; // how spread out the flock is when it starts, around the cube
const DOT_STAGGER_MEAN_SECONDS = 0.5; // on average, how long a dot waits before leaving (most go quickly)
const DOT_STAGGER_MAX_SECONDS = 3; // the longest any straggler waits

// How they move
const DOT_LAUNCH_SPEED_PX = 40; // starting push, per second, away from the center
const DOT_LAUNCH_SPREAD_RADIANS = 0.9; // how much each dot's starting direction can vary
const DOT_ATTRACT_PX = 600; // how strongly the dash pulls dots in
const DOT_ATTRACT_RAMP_SECONDS = 1.2; // the pull builds up over this time, so dots first drift out
const DOT_ATTRACT_STRENGTH: [number, number] = [0.5, 1.2]; // each dot feels the pull a bit differently (min, max)
const DOT_DAMPING = 1.8; // friction; higher = slower, smoother dots
const DOT_SWIRL: [number, number] = [-0.4, 0.4]; // sideways drift so paths curve (negative = one way, positive = the other)

// How they stay a cloud
const DOT_COHESION = 6; // how strongly dots stay close to their flock's middle
const DOT_ALIGNMENT = 10; // how strongly dots match their flock's direction
const DOT_WOBBLE_PX = 600; // random jitter that keeps the cloud looking alive
const DOT_FLOCK_RELEASE_PX = 48; // within this distance of the dash, dots stop clinging to the flock

// Reaching the dash
const DOT_ABSORB_START_PX = 8; // within this distance of the dash, the dot shrinks
const DOT_ABSORB_DISTANCE_PX = 1.5; // within this distance, the dot is absorbed
const DOT_BRIDGE_DISTANCE_PX = 8; // within this distance, the dot stretches a blobby neck to the dash
const DOT_MAX_SECONDS = 8; // a dot that hasn't reached a dash by now just disappears
const DASH_BUMP_PX = 2; // how much thicker a dash gets when it absorbs a dot
// Flash on a dash when a dot lands: a small six-point star that fades out.
const FLARE_SIZE_PX = 24; // centre to the tip of a spike
const FLARE_MAX_OPACITY = 0.5; // how opaque the flash is at its brightest
const FLARE_SPIKE_MIN = 0.4; // the shortest spike is this fraction of the longest (1 = all equal)
const FLARE_PER_DOT = 0.5; // brightness each landing adds (1 = full); several landings stack
const FLARE_SECONDS = 0.5; // time to fade out

// The cube a flock leaves shifts to grey-800 (--emit, 0 to 1, read by .face in the CSS).
const EMIT_RISE_SECONDS = 0.3; // 0 to full when the flock launches
const EMIT_FADE_SECONDS = 1; // full to 0, starting once the last dot has left
// Each cube has one fixed kind (same shares as the dots, via dotKind): it glows
// that colour and only releases dots of that kind. Peak = how far the face
// shifts toward the colour (1 = fully).
const EMIT_COLOR: Record<DotKind, string> = {
  other: "var(--color-grey-800)",
  healthy: "var(--color-success-500)",
  warning: "var(--color-yellow-500)",
  issue: "var(--color-danger-500)",
};
const EMIT_PEAK: Record<DotKind, number> = {
  other: 1,
  healthy: 0.8,
  warning: 0.8,
  issue: 0.8,
};
const EMIT_MAX_CUBES = 12; // most cubes lit at once; a flock that would exceed it waits and retries
const DASH_BUMP_SECONDS = 0.6; // how long it takes to settle back

// Insights web (proposed, tune by eye). When a dot lands on a dash, a small
// connected cluster (one hub with spokes) grows out of that spot into the
// space between the hexagon and the Insights ring and keeps drifting. Clusters
// pile up and link to their nearest neighbours into a web.

// How many
const INSIGHT_SPOKE_COUNT = 3; // dots joined to each hub
const INSIGHT_HUB_MAX = 100; // most clusters on screen; at this number the oldest fades out to make room
const INSIGHT_FADE_OUT_SECONDS = 2; // time for the oldest cluster to fade away
// true = new hubs appear at random spots anywhere inside the ring; false = at the
// spot on the hexagon edge where the dot landed.
const INSIGHT_SPAWN_ANYWHERE = false;
const INSIGHT_START_HUBS = 0; // hubs placed on the hexagon edge at the start (0 = none; the first ones come from dots landing)
const INSIGHT_START_DELAY_SECONDS = 0.3; // when the first one appears
const INSIGHT_START_STAGGER_SECONDS = 0.4; // gap between the starting hubs
const INSIGHT_SPAWN_GAP_SECONDS = 0.5; // at most one new cluster per this time
// What colour they are: "meaning" = the colour of the dot that landed (white /
// green / yellow / red as above); "single" = every cluster uses INSIGHT_SINGLE_KIND.
const INSIGHT_COLOR_MODE: "meaning" | "single" = "meaning";
const INSIGHT_SINGLE_KIND: DotKind = "other";

// Look
const INSIGHT_HUB_RADIUS_PX = 1; // size of the middle dot
const INSIGHT_SPOKE_RADIUS_PX = 1; // size of the outer dots
const INSIGHT_COLOR_FADE_SECONDS = 3; // new connections start light grey (grey-500) and settle to their base colour over this time
const INSIGHT_GROW_SECONDS = 1; // time to scale into view

// Shape and movement
const INSIGHT_SPOKE_DISTANCE_PX = 16; // how far spokes sit from their hub
const INSIGHT_WEB_DISTANCE_PX = 8; // how far apart linked hubs like to sit
const INSIGHT_WEB_LINKS_PER_HUB = 2; // how many nearest hubs each hub links to
const INSIGHT_WEB_MAX_REACH_PX = 8; // longest a hub-to-hub link can be; hubs farther apart than this are not linked
const INSIGHT_REPEL = 0.02; // how strongly dots push each other apart (0 = paused)
const INSIGHT_REPEL_RANGE_PX = 110; // dots only push each other within this distance
const INSIGHT_ENERGY = 0.3; // how lively the whole web is (0 = still)
const INSIGHT_WANDER_SPEED = 0.2; // how fast the wandering direction changes (lower = longer, wider sweeps across the whole space)
const INSIGHT_DRIFT_PX = 0.2; // slow wandering push on each dot, keeps it drifting
// Flowing mass: dots of different clusters that drift close also join up, the
// whole web circulates slowly around the ring, and a soft pull keeps it spread
// across the whole layer instead of bunching at the hexagon edge.
const INSIGHT_CROSS_LINK_REACH_PX = 45; // dots of different clusters closer than this can join
const INSIGHT_CROSS_LINK_MAX = 300; // most cross-links at once (each dot joins at most one)
const INSIGHT_ORBIT_PX = 0; // slow circulation around the ring (0 = none)
const INSIGHT_SPREAD = 0; // pull toward the middle of the band between the hexagon and the ring (0 = none)
// true = the web may float behind the hexagon (seen through it); false = it
// is kept outside the hexagon.
const INSIGHT_BEHIND_HEXAGON = true;
const INSIGHT_HEXAGON_MARGIN_PX = 0; // dots stay this far outside the hexagon edge (0 = right up against it)
const INSIGHT_ATTACH_REACH_PX = 32; // a new cluster joins an existing one within this distance, else it starts alone
const INSIGHT_ATTACH_MAX_CHILDREN = 3; // most clusters that can hang off one cluster
const INSIGHT_ATTACH_STRENGTH = 0.02; // how firmly joining links pull to their length (low = stretchy, high = stiff)
const INSIGHT_LINK_KEEP = 1.5; // a link only breaks once stretched past this times its reach
const INSIGHT_LINK_SCAN_FRAMES = 6; // how often to look for new links (in frames)
const INSIGHT_GRAVITY = 0; // pull toward the center (0 = none; it collapsed the web into the middle)
const INSIGHT_ATTACH_DISTANCE_PX = 2; // how long the joining links like to be
const INSIGHT_EDGE_BOUNCE = 0.5; // how much speed a dot keeps when it bounces off the ring (0 = none)
const INSIGHT_EDGE_SOFT_PX = 50; // within this distance of the ring, dots are pushed back inward
const INSIGHT_EDGE_PUSH_PX = 0.6; // how hard (px per frame at the ring itself)
const INSIGHT_EDGE_MARGIN_PX = 6; // dots stay this far inside the ring

const COS30 = Math.sqrt(3) / 2;

// Isometric projection (SVG y points down): +x runs right-down, +y runs
// left-down, +z runs up. Viewer sits at +x +y +z, so a cube shows its top,
// its x=edge face (right) and its y=edge face (left).
function project(x: number, y: number, z: number) {
  return { px: (x - y) * COS30, py: (x + y) * 0.5 - z };
}

type Cube = {
  key: string;
  top: string;
  left: string;
  right: string;
  phase: number; // 0..1 along the lattice diagonal
  solid?: boolean; // the inverted Asset Profile cube
  cx: number; // projected center, viewBox units
  cy: number;
};

function makeCube(
  key: string,
  x: number,
  y: number,
  z: number,
  e: number,
  phase: number,
  solid = false,
): Cube {
  const center = project(x + e / 2, y + e / 2, z + e / 2);
  return {
    key,
    solid,
    cx: center.px,
    cy: center.py,
    top: pts([
      [x, y, z + e],
      [x + e, y, z + e],
      [x + e, y + e, z + e],
      [x, y + e, z + e],
    ]),
    right: pts([
      [x + e, y, z],
      [x + e, y + e, z],
      [x + e, y + e, z + e],
      [x + e, y, z + e],
    ]),
    left: pts([
      [x, y + e, z],
      [x + e, y + e, z],
      [x + e, y + e, z + e],
      [x, y + e, z + e],
    ]),
    phase,
  };
}

function pts(points: [number, number, number][]) {
  return points
    .map(([x, y, z]) => {
      const { px, py } = project(x, y, z);
      return `${px.toFixed(3)},${py.toFixed(3)}`;
    })
    .join(" ");
}

function buildLattice(count: number) {
  const pitch = 1;
  const edge = pitch * CUBE_RATIO;
  const inset = (pitch - edge) / 2;
  const cubes: Cube[] = [];
  const diagMax = 3 * (count - 1) || 1;
  const mid = Math.floor((count - 1) / 2);

  // Far to near: ascending i+j+k so later cubes paint over earlier ones.
  for (let sum = 0; sum <= diagMax; sum++) {
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < count; j++) {
        const k = sum - i - j;
        if (k < 0 || k >= count) continue;
        const onShell = i === count - 1 || j === count - 1 || k === count - 1;
        if (!onShell) continue;
        const x = i * pitch + inset;
        const y = j * pitch + inset;
        const z = k * pitch + inset;
        // Asset Profile: the cube at the center of the right-hand face,
        // inverted (grey-500 faces, --surface-base outline) — one of the
        // lattice's own cubes, not an extra one.
        const isAssetProfile = i === count - 1 && j === mid && k === mid;
        cubes.push(
          makeCube(
            `${i}-${j}-${k}`,
            x,
            y,
            z,
            edge,
            sum / diagMax,
            isAssetProfile,
          ),
        );
      }
    }
  }

  // Bounding box of the whole figure, in projection units.
  const corners = [
    project(0, count * pitch, 0),
    project(count * pitch, 0, 0),
    project(0, 0, count * pitch),
    project(count * pitch, count * pitch, count * pitch),
  ];
  const minX = Math.min(...corners.map((c) => c.px));
  const maxX = Math.max(...corners.map((c) => c.px));
  const minY = Math.min(...corners.map((c) => c.py));
  const maxY = Math.max(...corners.map((c) => c.py));
  // Leader-line targets, in projection units: the lattice's right-hand
  // silhouette edge (All Assets) and the right edge of the Asset Profile
  // cube's right face (Profiles, its center).
  const profileX = (count - 1) * pitch + inset;
  const profileY = mid * pitch + inset;
  const profileZ = mid * pitch + inset;
  // All Assets: the outer (right) edge of the right face of the 3rd cube down
  // from the top, on the lattice's right-hand silhouette edge (j = 0).
  const allAssetsAnchor = project(
    (count - 1) * pitch + inset + edge,
    inset,
    (count - 3) * pitch + inset + edge / 2,
  );
  const profileAnchor = project(
    profileX + edge / 2,
    profileY + edge / 2,
    profileZ + edge / 2,
  );
  return {
    cubes,
    minX,
    minY,
    width: maxX - minX,
    height: maxY - minY,
    allAssetsAnchor,
    profileAnchor,
  };
}

type Vertex = [number, number];

// Point + unit tangent at arclength `distance` along a closed polygon.
function sampleLoop(
  verts: Vertex[],
  lengths: number[],
  total: number,
  distance: number,
) {
  let d = ((distance % total) + total) % total;
  for (let n = 0; n < verts.length; n++) {
    if (d <= lengths[n]) {
      const a = verts[n];
      const b = verts[(n + 1) % verts.length];
      const t = d / lengths[n];
      return {
        x: a[0] + (b[0] - a[0]) * t,
        y: a[1] + (b[1] - a[1]) * t,
        tx: (b[0] - a[0]) / lengths[n],
        ty: (b[1] - a[1]) / lengths[n],
      };
    }
    d -= lengths[n];
  }
  return { x: verts[0][0], y: verts[0][1], tx: 1, ty: 0 };
}

// Spindle: thin at both ends, thickest in the middle, hugging the loop.
function spindlePath(
  verts: Vertex[],
  lengths: number[],
  total: number,
  center: number,
  length: number,
  peak: number,
) {
  const top: string[] = [];
  const bottom: string[] = [];
  for (let n = 0; n <= PULSE_SAMPLES; n++) {
    const t = n / PULSE_SAMPLES;
    const p = sampleLoop(verts, lengths, total, center + (t - 0.5) * length);
    const half = (peak / 2) * Math.sin(Math.PI * t);
    top.push(
      `${(p.x - p.ty * half).toFixed(3)},${(p.y + p.tx * half).toFixed(3)}`,
    );
    bottom.push(
      `${(p.x + p.ty * half).toFixed(3)},${(p.y - p.tx * half).toFixed(3)}`,
    );
  }
  return `M${top.join("L")}L${bottom.reverse().join("L")}Z`;
}

const rand = (range: [number, number]) =>
  range[0] + Math.random() * (range[1] - range[0]);

type DashState = {
  pos: number; // arclength along the outline
  swell: number; // 0..1, the travelling swell
  bump: number; // 1 -> 0, the swell from absorbing a dot
  glow: number; // 1 -> 0, the flare from absorbing dots
  reroll: () => void; // new random spikes and rotation for the next flash
  draw: () => void;
};

// Six spikes (thin triangles, wide at the centre) at 60 degree steps; each has
// its own length, so the star looks uneven and organic.
function starPath(halfWidth: number, lengths: number[]) {
  return lengths
    .map((len, k) => {
      const a = (k * Math.PI) / 3;
      const rot = (x: number, y: number) =>
        `${(x * Math.cos(a) - y * Math.sin(a)).toFixed(3)},${(x * Math.sin(a) + y * Math.cos(a)).toFixed(3)}`;
      return `M${rot(-halfWidth, 0)}L${rot(0, -len)}L${rot(halfWidth, 0)}Z`;
    })
    .join("");
}

const clampUnit = (x: number) => Math.min(1, Math.max(-1, x));

// Metaball neck joining two circles (the classic two-circle bridge): a closed
// path that is empty when the circles are too far apart or one swallows the
// other.
function metaballPath(
  ax: number,
  ay: number,
  ar: number,
  bx: number,
  by: number,
  br: number,
  maxDistance: number,
) {
  const d = Math.hypot(bx - ax, by - ay);
  if (ar <= 0 || br <= 0 || d >= maxDistance || d <= Math.abs(ar - br)) {
    return "";
  }
  const v = 0.5;
  let u1 = 0;
  let u2 = 0;
  if (d < ar + br) {
    u1 = Math.acos(clampUnit((ar * ar + d * d - br * br) / (2 * ar * d)));
    u2 = Math.acos(clampUnit((br * br + d * d - ar * ar) / (2 * br * d)));
  }
  const angle = Math.atan2(by - ay, bx - ax);
  const spread = Math.acos(clampUnit((ar - br) / d));
  const a1 = angle + u1 + (spread - u1) * v;
  const a2 = angle - u1 - (spread - u1) * v;
  const a3 = angle + Math.PI - u2 - (Math.PI - u2 - spread) * v;
  const a4 = angle - Math.PI + u2 + (Math.PI - u2 - spread) * v;
  const at = (cx: number, cy: number, r: number, a: number) => [
    cx + r * Math.cos(a),
    cy + r * Math.sin(a),
  ];
  const p1 = at(ax, ay, ar, a1);
  const p2 = at(ax, ay, ar, a2);
  const p3 = at(bx, by, br, a3);
  const p4 = at(bx, by, br, a4);
  const radiusSum = ar + br;
  let handle = Math.min(
    v * 2.4,
    Math.hypot(p1[0] - p3[0], p1[1] - p3[1]) / radiusSum,
  );
  handle *= Math.min(1, (d * 2) / radiusSum);
  const ra = ar * handle;
  const rb = br * handle;
  const h = (p: number[], a: number, len: number) =>
    `${(p[0] + len * Math.cos(a)).toFixed(3)},${(p[1] + len * Math.sin(a)).toFixed(3)}`;
  const f = (p: number[]) => `${p[0].toFixed(3)},${p[1].toFixed(3)}`;
  const half = Math.PI / 2;
  const large = d > radiusSum ? 1 : 0;
  return (
    `M${f(p1)}C${h(p1, a1 - half, ra)} ${h(p3, a3 + half, rb)} ${f(p3)}` +
    `A${br},${br} 0 ${large} 0 ${f(p4)}` +
    `C${h(p4, a4 - half, rb)} ${h(p2, a2 + half, ra)} ${f(p2)}` +
    `A${ar},${ar} 0 ${large} 0 ${f(p1)}Z`
  );
}

type RingMode = "mixed" | "sharp" | "sine";

type RingZone = {
  center: number; // radians
  halfWidth: number; // radians
  amp: number; // 0..1 envelope (swell in, calm out)
  mode: "sharp" | "sine";
  phase: number; // radians, fixes where on the ring the trace's peaks sit
  cycles: number; // sine: cycles around the ring; sharp: base cycles
};

const TWO_PI = Math.PI * 2;

// C2-continuous 0..1 ramp (zero slope AND curvature at both ends).
const smootherstep = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * t * (t * (t * 6 - 15) + 10);
};

// Outward-only smooth trace, fixed in ring coordinates.
function trace(zone: RingZone, theta: number) {
  if (zone.mode === "sine") {
    return 0.5 + 0.5 * Math.sin(zone.cycles * theta + zone.phase);
  }
  // Sum of incommensurate triangle waves = an uneven zigzag with real corners
  // (a triangle wave has a point at its peak, unlike a sine); raised to a
  // power for tall narrow peaks over a low floor, like a data trace.
  const tri = (phase: number) => {
    const f = (((phase / TWO_PI) % 1) + 1) % 1;
    return 1 - Math.abs(2 * f - 1);
  };
  const n =
    tri(zone.cycles * theta + zone.phase) * 0.55 +
    tri(zone.cycles * 2.3 * theta + zone.phase * 1.7) * 0.3 +
    tri(zone.cycles * 4.1 * theta + zone.phase * 2.9) * 0.15;
  return Math.pow(n, RING_SHARP_PEAKINESS);
}

function ringOffset(zone: RingZone, theta: number) {
  // Signed shortest angular distance from the zone's center.
  let d = theta - zone.center;
  d = ((((d + Math.PI) % TWO_PI) + TWO_PI) % TWO_PI) - Math.PI;
  const u = Math.abs(d) / zone.halfWidth;
  if (u >= 1) return 0;
  // Smooth window: eases to flat so the zone melts into the plain border.
  return zone.amp * smootherstep(1 - u) * trace(zone, theta);
}

export default function CubeLattice({
  className,
  count = 9,
  size: sizeProp = 400,
  floatPx = DEFAULT_FLOAT_PX,
  periodSeconds = DEFAULT_PERIOD_SECONDS,
  staggerCycles = DEFAULT_STAGGER_CYCLES,
  outlineOffsetPx = DEFAULT_OUTLINE_OFFSET_PX,
  ringMode = "sharp",
}: {
  className?: string;
  count?: number;
  /** Lattice width in px before the container is measured; afterwards the
   *  figure is sized so the Insights ring fills its container's width. */
  size?: number;
  floatPx?: number;
  periodSeconds?: number;
  staggerCycles?: number;
  outlineOffsetPx?: number;
  // "sharp" = line-chart zigzags, "sine" = smooth waves, "mixed" = each zone
  // picks one at random.
  ringMode?: RingMode;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const gradientIdBase = useId().replace(/:/g, "");
  const hexGradientId = `hex-fill-${gradientIdBase}`;
  const ringGradientId = `ring-fill-${gradientIdBase}`;
  const webId = `insight-web-${gradientIdBase}`;
  const flareBlurId = `flare-blur-${gradientIdBase}`;
  const webOutsideClipId = `insight-web-out-${gradientIdBase}`;
  const webInsideClipId = `insight-web-in-${gradientIdBase}`;
  const rootRef = useRef<HTMLDivElement>(null);
  const solidCubeRef = useRef<SVGGElement>(null);
  // Prototype-frame geometry (see the measure effect), null until measured.
  const [frame, setFrame] = useState<{
    origin: number;
    textWidth: number;
    calloutOffset: number;
  } | null>(null);
  // Live state of each travelling dash, shared with the data-dot effect.
  const dashesRef = useRef<DashState[]>([]);
  // Called when a dot lands on a dash; the Insights web listens to it.
  // Live radius of the (distorting) Insights ring at an angle; set by the ring
  // effect, read by the Insights web so it stays inside the moving shape.
  const ringRadiusRef = useRef<((theta: number) => number) | null>(null);
  const landRef = useRef<
    ((x: number, y: number, kind: DotKind) => void) | null
  >(null);
  // The Asset Profile cube's real center (root-local px), read from the DOM
  // so the Profiles pointer lands on what is actually painted.
  const [profileCenter, setProfileCenter] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const lattice = useMemo(() => buildLattice(count), [count]);

  // Fill the container: size the lattice so the whole figure (Insights ring
  // diameter) is exactly the container's width. Ring diameter =
  // 2 * (cubeSpan * px/unit + outlineOffset/cos30 + RING_OFFSET).
  const [containerWidth, setContainerWidth] = useState<number | null>(null);
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => setContainerWidth(root.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);
  const size =
    containerWidth === null
      ? sizeProp
      : ((containerWidth / 2 - outlineOffsetPx / COS30 - RING_OFFSET_PX) *
          lattice.width) /
        (count - (1 - CUBE_RATIO));

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const cubeEls = svg.querySelectorAll<SVGGElement>("[data-cube]");
    // Rendered px -> viewBox units.
    const unitsPerPx = lattice.width / size;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      cubeEls.forEach((el) => {
        const phase = Number(el.dataset.phase ?? 0);
        const tween = gsap.to(el, {
          y: -floatPx * unitsPerPx,
          duration: periodSeconds / 2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
        tween.totalTime(phase * staggerCycles * periodSeconds);
      });
    });
    return () => mm.revert();
  }, [lattice, size, floatPx, periodSeconds, staggerCycles]);

  // The lattice's isometric silhouette is a regular pointy-top hexagon
  // centered on the projection origin. The outline pushes every edge out by
  // outlineOffsetPx (apothem + offset), so vertices move out by offset/cos30.
  const pxPerUnit = size / lattice.width;
  const cubeSpan = count - 2 * ((1 - CUBE_RATIO) / 2);
  const outlineR = cubeSpan + outlineOffsetPx / pxPerUnit / COS30;
  const outlineVerts: Vertex[] = [
    [0, -outlineR],
    [outlineR * COS30, -outlineR / 2],
    [outlineR * COS30, outlineR / 2],
    [0, outlineR],
    [-outlineR * COS30, outlineR / 2],
    [-outlineR * COS30, -outlineR / 2],
  ];
  // Insights ring: circumscribes the hexagon, clearing its top/bottom corners.
  const ringR = outlineR + RING_OFFSET_PX / pxPerUnit;
  const flareLength = FLARE_SIZE_PX / pxPerUnit;
  const outlinePoints = outlineVerts
    .map(([x, y]) => `${x.toFixed(3)},${y.toFixed(3)}`)
    .join(" ");

  // Organic pulses: each is a spindle swell that travels a random distance
  // around the outline (random direction, speed, start), fades in/out, then
  // respawns after a random pause. Staggered so they never sync.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const pulseEls = svg.querySelectorAll<SVGPathElement>("[data-pulse]");
    const flareEls = svg.querySelectorAll<SVGGElement>("[data-flare]");
    const lengths = outlineVerts.map((v, n) => {
      const w = outlineVerts[(n + 1) % outlineVerts.length];
      return Math.hypot(w[0] - v[0], w[1] - v[1]);
    });
    const total = lengths.reduce((sum, l) => sum + l, 0);
    const length = PULSE_LENGTH_PX / pxPerUnit;
    // At swell 0 the sliver is exactly the outline's own 1px thickness, so it
    // sits invisibly on the line; swell 1 is the full bulge.
    const restThickness = 1 / pxPerUnit;
    const peak = PULSE_PEAK_PX / pxPerUnit;
    const bumpThickness = DASH_BUMP_PX / pxPerUnit;
    let alive = true;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      pulseEls.forEach((el, index) => {
        const state: DashState = {
          pos: 0,
          swell: 0,
          bump: 0,
          glow: 0,
          reroll: () => {},
          draw: () => {},
        };
        const flare = flareEls[index];
        const flarePathEl =
          flare.querySelector<SVGPathElement>("[data-flare-path]");
        let flareAngle = 0;
        const flareLen = FLARE_SIZE_PX / pxPerUnit;
        state.reroll = () => {
          flareAngle = Math.random() * 360;
          flarePathEl?.setAttribute(
            "d",
            starPath(
              flareLen * 0.09,
              Array.from(
                { length: 6 },
                () => flareLen * rand([FLARE_SPIKE_MIN, 1]),
              ),
            ),
          );
        };
        state.reroll();
        const draw = () => {
          // The flare follows the dash and brightens/grows with its glow.
          const p = sampleLoop(outlineVerts, lengths, total, state.pos);
          flare.setAttribute(
            "transform",
            `translate(${p.x.toFixed(3)} ${p.y.toFixed(3)}) rotate(${flareAngle.toFixed(1)}) scale(${(0.5 + 0.5 * state.glow).toFixed(3)})`,
          );
          flare.setAttribute(
            "opacity",
            (state.glow * FLARE_MAX_OPACITY).toFixed(3),
          );
          el.setAttribute(
            "d",
            spindlePath(
              outlineVerts,
              lengths,
              total,
              state.pos,
              length,
              restThickness +
                (peak - restThickness) * state.swell +
                bumpThickness * state.bump,
            ),
          );
        };
        state.draw = draw;
        dashesRef.current[index] = state;
        const run = () => {
          if (!alive) return;
          const duration = rand(PULSE_DURATION_SECONDS);
          const direction = Math.random() < 0.5 ? -1 : 1;
          state.pos = Math.random() * total;
          const tl = gsap.timeline({
            onComplete: () => {
              gsap.delayedCall(rand(PULSE_GAP_SECONDS), run);
            },
          });
          state.swell = 0;
          // The line itself swells into the bulge and settles back into it —
          // no fade, the sliver just thickens/thins over the same 1px line.
          tl.set(el, { opacity: 1 })
            .to(
              state,
              {
                pos: state.pos + direction * total * rand(PULSE_TRAVEL_RATIO),
                duration,
                ease: "sine.inOut",
                onUpdate: draw,
              },
              0,
            )
            .to(
              state,
              { swell: 1, duration: duration / 2, ease: "sine.inOut" },
              0,
            )
            .to(
              state,
              { swell: 0, duration: duration / 2, ease: "sine.inOut" },
              duration / 2,
            );
        };
        gsap.delayedCall(
          index * PULSE_FIRST_STAGGER_SECONDS + Math.random(),
          run,
        );
      });
    });
    return () => {
      alive = false;
      dashesRef.current = [];
      mm.revert();
    };
    // outlineVerts is derived from outlineR/count/size/offset below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outlineR, pxPerUnit]);

  // Data dots: a flock leaves a random cube in a wave, holds together as a
  // cloud while pulled toward the nearest dash (chasing where it is now),
  // stretches a metaball neck to it, then each dot shrinks in and makes the
  // dash swell. Dashes keep their size; they only absorb.
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const cubeEls = svg.querySelectorAll<SVGGElement>("[data-cube]");
    const dotEls = svg.querySelectorAll<SVGCircleElement>("[data-dot]");
    const bridgeEls = svg.querySelectorAll<SVGPathElement>("[data-bridge]");
    const lengths = outlineVerts.map((v, n) => {
      const w = outlineVerts[(n + 1) % outlineVerts.length];
      return Math.hypot(w[0] - v[0], w[1] - v[1]);
    });
    const total = lengths.reduce((sum, l) => sum + l, 0);
    const unit = 1 / pxPerUnit;
    const dotRadius = DOT_RADIUS_PX * unit;
    const restThickness = 1 * unit;
    const peak = PULSE_PEAK_PX * unit;
    const bumpThickness = DASH_BUMP_PX * unit;
    const bridgeDistance = DOT_BRIDGE_DISTANCE_PX * unit;
    const absorbStart = DOT_ABSORB_START_PX * unit;
    const absorbDistance = DOT_ABSORB_DISTANCE_PX * unit;
    const cloudRadius = DOT_CLOUD_RADIUS_PX * unit;
    const apothem = outlineR * COS30;
    type Phase = "rest" | "pending" | "fly";
    const dots = Array.from(dotEls, (_, n) => ({
      group: n % DOT_GROUP_COUNT,
      phase: "rest" as Phase,
      delay: 0,
      age: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      originX: 0,
      originY: 0,
      cube: 0,
      kind: dotKind(n),
      strength: 1,
    }));
    type Dot = (typeof dots)[number];
    // Fixed kind per cube; set its glow colour once.
    const cubeKinds = lattice.cubes.map((_, n) => dotKind(n));
    cubeEls.forEach((el, n) => {
      el.style.setProperty("--emit-color", EMIT_COLOR[cubeKinds[n]]);
    });
    const groups = Array.from({ length: DOT_GROUP_COUNT }, (_, n) => ({
      active: false,
      // The first few flocks leave right away, so the animation opens with a
      // spurt instead of waiting; the rest start their normal pause.
      wait: n < EMIT_MAX_CUBES ? 0 : rand(DOT_GROUP_WAIT_SECONDS),
      target: 0,
      swirl: 0,
      heading: 0,
    }));
    const emit = lattice.cubes.map(() => 0);
    let alive = true;

    const rest = (dot: Dot, index: number) => {
      dot.phase = "rest";
      dotEls[index].setAttribute("r", "0");
      bridgeEls[index].setAttribute("d", "");
    };

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // A wave: pick the cube and the nearest dash for the whole flock, then
      // give every member a spot in the cloud and a short random delay.
      // Cubes lit right now (glowing, fading, or about to launch) — refilled
      // every tick, and added to as flocks launch within the same tick.
      const lit = new Set<number>();
      const launch = (groupIndex: number) => {
        const group = groups[groupIndex];
        const dashes = dashesRef.current;
        if (!dashes.length) return;
        const cubeIndex = Math.floor(Math.random() * lattice.cubes.length);
        // Over the cap: leave the flock waiting; it tries again next frame.
        if (!lit.has(cubeIndex) && lit.size >= EMIT_MAX_CUBES) return;
        lit.add(cubeIndex);
        const cube = lattice.cubes[cubeIndex];
        let nearest = 0;
        let best = Infinity;
        dashes.forEach((dash, n) => {
          const p = sampleLoop(outlineVerts, lengths, total, dash.pos);
          const gap = Math.hypot(p.x - cube.cx, p.y - cube.cy);
          if (gap < best) {
            best = gap;
            nearest = n;
          }
        });
        group.target = nearest;
        group.swirl = rand(DOT_SWIRL);
        group.heading = Math.atan2(cube.cy, cube.cx);
        group.active = true;
        const kind = cubeKinds[cubeIndex];
        dots.forEach((dot, index) => {
          if (dot.group !== groupIndex) return;
          // The flock releases only its cube's colour.
          if (dot.kind !== kind) {
            dot.kind = kind;
            const dotClass = `${styles.dot} ${styles[kind]}`;
            dotEls[index].setAttribute("class", dotClass);
            bridgeEls[index].setAttribute("class", dotClass);
          }
          const angle = Math.random() * TWO_PI;
          // sqrt keeps the cloud evenly filled rather than bunched at the core.
          const r = Math.sqrt(Math.random()) * cloudRadius;
          dot.cube = cubeIndex;
          dot.originX = cube.cx + Math.cos(angle) * r;
          dot.originY = cube.cy + Math.sin(angle) * r;
          dot.delay = Math.min(
            -Math.log(1 - Math.random()) * DOT_STAGGER_MEAN_SECONDS,
            DOT_STAGGER_MAX_SECONDS,
          );
          dot.strength = rand(DOT_ATTRACT_STRENGTH);
          dot.phase = "pending";
        });
      };

      const tick = (_time: number, deltaMs: number) => {
        if (!alive) return;
        const dt = Math.min(deltaMs / 1000, 0.05);
        const dashes = dashesRef.current;

        // Flock centers (position + velocity of the members in flight).
        const flock = groups.map(() => ({ x: 0, y: 0, vx: 0, vy: 0, n: 0 }));
        dots.forEach((dot) => {
          if (dot.phase !== "fly") return;
          const f = flock[dot.group];
          f.x += dot.x;
          f.y += dot.y;
          f.vx += dot.vx;
          f.vy += dot.vy;
          f.n += 1;
        });

        lit.clear();
        emit.forEach((level, n) => {
          if (level > 0) lit.add(n);
        });
        dots.forEach((dot) => {
          if (dot.phase === "pending") lit.add(dot.cube);
        });

        groups.forEach((group, groupIndex) => {
          if (group.active) {
            if (
              dots.every((d) => d.group !== groupIndex || d.phase === "rest")
            ) {
              group.active = false;
              group.wait = rand(DOT_GROUP_WAIT_SECONDS);
            }
            return;
          }
          group.wait -= dt;
          if (group.wait <= 0) launch(groupIndex);
        });

        // A cube lights up while any of its dots is still waiting to leave, then
        // fades. A new flock mid-fade rises again from where it is.
        const leaving = new Set<number>();
        dots.forEach((dot) => {
          if (dot.phase === "pending") leaving.add(dot.cube);
        });
        emit.forEach((level, n) => {
          if (lattice.cubes[n].solid) return;
          const next = leaving.has(n)
            ? Math.min(1, level + dt / EMIT_RISE_SECONDS)
            : Math.max(0, level - dt / EMIT_FADE_SECONDS);
          if (next === level) return;
          emit[n] = next;
          cubeEls[n].style.setProperty(
            "--emit",
            (next * EMIT_PEAK[cubeKinds[n]]).toFixed(3),
          );
        });

        dots.forEach((dot, index) => {
          if (dot.phase === "rest") return;
          const group = groups[dot.group];
          if (dot.phase === "pending") {
            dot.delay -= dt;
            if (dot.delay > 0) return;
            // Leave from where the floating cube is right now.
            dot.x = dot.originX;
            dot.y =
              dot.originY +
              (Number(gsap.getProperty(cubeEls[dot.cube], "y")) || 0);
            const heading =
              group.heading +
              (Math.random() * 2 - 1) * DOT_LAUNCH_SPREAD_RADIANS;
            const speed = DOT_LAUNCH_SPEED_PX * unit;
            dot.vx = Math.cos(heading) * speed;
            dot.vy = Math.sin(heading) * speed;
            dot.age = 0;
            dot.phase = "fly";
            return;
          }
          const dash = dashes[group.target];
          if (!dash || dot.age > DOT_MAX_SECONDS) {
            rest(dot, index);
            return;
          }
          const goal = sampleLoop(outlineVerts, lengths, total, dash.pos);
          const dx = goal.x - dot.x;
          const dy = goal.y - dot.y;
          const gap = Math.hypot(dx, dy) || 1e-6;
          const ux = dx / gap;
          const uy = dy / gap;
          const pull =
            DOT_ATTRACT_PX *
            unit *
            dot.strength *
            Math.min(1, dot.age / DOT_ATTRACT_RAMP_SECONDS);
          dot.vx += pull * (ux - uy * group.swirl) * dt;
          dot.vy += pull * (uy + ux * group.swirl) * dt;
          // Flock: spring to the group's center and match its heading, fading
          // out near the dash so dots can still get in one by one.
          const f = flock[dot.group];
          if (f.n > 1) {
            const hold = Math.min(1, gap / (DOT_FLOCK_RELEASE_PX * unit));
            dot.vx +=
              hold *
              (DOT_COHESION * (f.x / f.n - dot.x) * dt +
                DOT_ALIGNMENT * (f.vx / f.n - dot.vx) * dt);
            dot.vy +=
              hold *
              (DOT_COHESION * (f.y / f.n - dot.y) * dt +
                DOT_ALIGNMENT * (f.vy / f.n - dot.vy) * dt);
          }
          const wobble = DOT_WOBBLE_PX * unit * dt;
          dot.vx += (Math.random() - 0.5) * 2 * wobble;
          dot.vy += (Math.random() - 0.5) * 2 * wobble;
          const damp = Math.exp(-DOT_DAMPING * dt);
          dot.vx *= damp;
          dot.vy *= damp;
          dot.x += dot.vx * dt;
          dot.y += dot.vy * dt;
          dot.age += dt;
          // Stay inside the hexagon: push back onto any edge crossed and drop
          // the velocity heading out through it.
          for (let k = 0; k < 6; k++) {
            const nx = Math.cos(k * (Math.PI / 3));
            const ny = Math.sin(k * (Math.PI / 3));
            const over = dot.x * nx + dot.y * ny - apothem;
            if (over > 0) {
              dot.x -= over * nx;
              dot.y -= over * ny;
              const out = dot.vx * nx + dot.vy * ny;
              if (out > 0) {
                dot.vx -= out * nx;
                dot.vy -= out * ny;
              }
            }
          }

          const left = Math.hypot(goal.x - dot.x, goal.y - dot.y);
          if (left < absorbDistance) {
            gsap.fromTo(
              dash,
              { bump: 1 },
              {
                bump: 0,
                duration: DASH_BUMP_SECONDS,
                ease: "power2.out",
                onUpdate: dash.draw,
                overwrite: "auto",
              },
            );
            // Flash: every landing adds glow (so a busy dash flares brighter),
            // then it fades out.
            // A fresh flash (not one still fading) gets new random spikes and
            // rotation; landings during a flash just make it brighter.
            if (dash.glow < 0.05) dash.reroll();
            dash.glow = Math.min(1, dash.glow + FLARE_PER_DOT);
            gsap.to(dash, {
              glow: 0,
              duration: FLARE_SECONDS,
              ease: "power2.out",
              onUpdate: dash.draw,
              overwrite: "auto",
            });
            landRef.current?.(goal.x, goal.y, dot.kind);
            rest(dot, index);
            return;
          }
          const radius = dotRadius * Math.min(1, left / absorbStart);
          const dotEl = dotEls[index];
          dotEl.setAttribute("cx", dot.x.toFixed(3));
          dotEl.setAttribute("cy", dot.y.toFixed(3));
          dotEl.setAttribute("r", radius.toFixed(3));
          const thickness =
            restThickness +
            (peak - restThickness) * dash.swell +
            bumpThickness * dash.bump;
          bridgeEls[index].setAttribute(
            "d",
            metaballPath(
              dot.x,
              dot.y,
              radius,
              goal.x,
              goal.y,
              Math.max(thickness / 2, dotRadius * 0.5),
              bridgeDistance,
            ),
          );
        });
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    });
    return () => {
      alive = false;
      mm.revert();
    };
    // outlineVerts is derived from outlineR/count/size/offset below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lattice, outlineR, pxPerUnit]);

  // Insights web: each landing dot can grow a hub with spokes just outside the
  // hexagon edge. A d3-force simulation keeps the clusters drifting; springs
  // hold each spoke near its hub and link nearby hubs into a web. Clusters
  // scale in, pile up to INSIGHT_HUB_MAX, then the oldest fades out (retire).
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const nodeEls = svg.querySelectorAll<SVGCircleElement>(
      "[data-insight-node]",
    );
    const spokeEls = svg.querySelectorAll<SVGLineElement>(
      "[data-insight-spoke]",
    );
    const webEls = svg.querySelectorAll<SVGLineElement>("[data-insight-web]");
    const crossEls = svg.querySelectorAll<SVGLineElement>(
      "[data-insight-cross]",
    );
    const attachEls = svg.querySelectorAll<SVGLineElement>(
      "[data-insight-attach]",
    );
    const unit = 1 / pxPerUnit;
    const nodesPerHub = 1 + INSIGHT_SPOKE_COUNT;
    const slotCount = INSIGHT_HUB_MAX;
    const maxRadius = ringR - INSIGHT_EDGE_MARGIN_PX * unit;
    const apothem = outlineR * COS30 + INSIGHT_HEXAGON_MARGIN_PX * unit;
    const edgePush = INSIGHT_EDGE_PUSH_PX * unit;
    const hubRadius = INSIGHT_HUB_RADIUS_PX * unit;
    // Middle of the Insights space (hexagon edge to ring), for the spread pull.
    const midRadius = (outlineR * (1 + COS30) * 0.5 + ringR) / 2;
    const spokeRadius = INSIGHT_SPOKE_RADIUS_PX * unit;

    type Hub = {
      slot: number;
      scale: number;
      dying: boolean;
      nodes: SimNode[];
      spokeLinks: SimLink[];
      fresh: number; // 1 -> 0: how new the cluster still is (colour fades with it)
      freshApplied: boolean;
      children: number; // hubs attached to this one
      attach?: SimLink; // the link to the hub this one attached to
    };
    type SimNode = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      hub: Hub;
      isHub: boolean;
      el: number; // index into the node circles
      phase: number; // offsets this dot's slow drift from the others
    };
    type SimLink = { source: SimNode; target: SimNode; line: number };

    const hubs: Hub[] = [];
    const slotFree = Array.from({ length: slotCount }, () => true);
    let webLinks: SimLink[] = [];
    let lastSpawn = -Infinity;
    let alive = true;

    // d3 caches link lengths, so the spoke length is re-set every frame (below)
    // to follow each cluster's growing scale.
    const spokeLength = (l: SimLink) =>
      INSIGHT_SPOKE_DISTANCE_PX * unit * l.target.hub.scale;
    const spokeForce = forceLink<SimNode, SimLink>([])
      .distance(spokeLength)
      .strength(0.6);
    const crossForce = forceLink<SimNode, SimLink>([])
      .distance(INSIGHT_CROSS_LINK_REACH_PX * 0.7 * unit)
      .strength(0.02);
    let crossLinks: SimLink[] = [];
    // Permanent links from each hub to the hub it attached to: this is what
    // chains the clusters into one web that grows outward.
    const attachForce = forceLink<SimNode, SimLink>([])
      .distance(INSIGHT_ATTACH_DISTANCE_PX * unit)
      .strength(0);
    let attachLinks: SimLink[] = [];
    // Eases in with the new cluster's scale so it is not yanked toward its
    // parent the moment it appears. (Re-set every frame; d3 caches it.)
    const attachStrength = (l: SimLink) =>
      INSIGHT_ATTACH_STRENGTH * l.target.hub.scale * l.target.hub.scale;
    const webForce = forceLink<SimNode, SimLink>([])
      .distance(INSIGHT_WEB_DISTANCE_PX * unit)
      .strength(0.03);
    // Keep every dot in the Insights space: inside the live (distorting) ring
    // shape and outside the hexagon. The hexagon is drawn over them, so they
    // can sit right up against its edge.
    const band = () => {
      for (const n of sim.nodes()) {
        const r = Math.hypot(n.x, n.y);
        const limit =
          (ringRadiusRef.current?.(Math.atan2(n.y, n.x)) ?? ringR) -
          INSIGHT_EDGE_MARGIN_PX * unit;
        // Soft wall: near the ring, push inward harder the closer it gets, so
        // dots turn back before touching it instead of sliding along it.
        const soft = INSIGHT_EDGE_SOFT_PX * unit;
        if (r > limit - soft) {
          const push = (Math.min(r - (limit - soft), soft) / soft) * edgePush;
          n.vx -= (n.x / r) * push;
          n.vy -= (n.y / r) * push;
        }
        if (r > limit) {
          n.x *= limit / r;
          n.y *= limit / r;
          // Bounce back in: reverse part of the velocity heading out.
          const out = (n.vx * n.x + n.vy * n.y) / limit;
          if (out > 0) {
            n.vx -= ((1 + INSIGHT_EDGE_BOUNCE) * out * n.x) / limit;
            n.vy -= ((1 + INSIGHT_EDGE_BOUNCE) * out * n.y) / limit;
          }
        }
        let best = -Infinity;
        let bestK = 0;
        for (let k = 0; k < 6; k++) {
          const p =
            n.x * Math.cos(k * (Math.PI / 3)) +
            n.y * Math.sin(k * (Math.PI / 3));
          if (p > best) {
            best = p;
            bestK = k;
          }
        }
        if (!INSIGHT_BEHIND_HEXAGON && best < apothem) {
          n.x += Math.cos(bestK * (Math.PI / 3)) * (apothem - best);
          n.y += Math.sin(bestK * (Math.PI / 3)) * (apothem - best);
        }
      }
    };
    const sim = forceSimulation<SimNode>([])
      .alphaDecay(0)
      .alpha(INSIGHT_ENERGY)
      .velocityDecay(0.4)
      .force("spokes", spokeForce)
      .force("web", webForce)
      .force(
        "repel",
        forceManyBody<SimNode>()
          .strength(-INSIGHT_REPEL)
          .distanceMax(INSIGHT_REPEL_RANGE_PX * unit),
      )
      .force(
        "spread",
        forceRadial<SimNode>(midRadius, 0, 0).strength(INSIGHT_SPREAD),
      )
      .force("gravityX", forceX<SimNode>(0).strength(INSIGHT_GRAVITY))
      .force("gravityY", forceY<SimNode>(0).strength(INSIGHT_GRAVITY))
      .force("attach", attachForce)
      .force("cross", crossForce)
      .force("band", band)
      .stop();

    // Each live hub links to its nearest hubs, but only ones within reach, so
    // the web never stretches across the figure. Re-checked every frame; the
    // simulation is only re-fed when the set of links actually changes.
    // Links are sticky: once made, a link stays (on the same line) until its
    // ends drift past INSIGHT_LINK_KEEP times the reach. New links are only
    // looked for every few frames, so lines don't flicker on and off.
    type Candidate = { key: string; a: SimNode; b: SimNode; d: number };
    const syncLinks = (
      map: Map<string, SimLink>,
      free: number[],
      els: NodeListOf<SVGLineElement>,
      candidates: Candidate[] | null,
      keepDistance: number,
      accept: (c: Candidate) => boolean,
    ) => {
      let changed = false;
      for (const [key, link] of Array.from(map.entries())) {
        const d = Math.hypot(
          link.source.x - link.target.x,
          link.source.y - link.target.y,
        );
        if (d > keepDistance) {
          map.delete(key);
          free.push(link.line);
          els[link.line].setAttribute("opacity", "0");
          changed = true;
        }
      }
      if (candidates) {
        for (const c of candidates) {
          if (!free.length) break;
          if (map.has(c.key) || !accept(c)) continue;
          map.set(c.key, { source: c.a, target: c.b, line: free.pop()! });
          changed = true;
        }
      }
      return changed;
    };

    const webMap = new Map<string, SimLink>();
    const webFree = Array.from(
      { length: webEls.length },
      (_, n) => n,
    ).reverse();
    const crossMap = new Map<string, SimLink>();
    const crossFree = Array.from(
      { length: crossEls.length },
      (_, n) => n,
    ).reverse();
    let scanFrame = 0;

    const updateLinks = (scan: boolean) => {
      // Hub to hub: each hub keeps up to INSIGHT_WEB_LINKS_PER_HUB links.
      const webReach = INSIGHT_WEB_MAX_REACH_PX * unit;
      let webCandidates: Candidate[] | null = null;
      const perHub = new Map<Hub, number>();
      for (const link of Array.from(webMap.values())) {
        perHub.set(link.source.hub, (perHub.get(link.source.hub) ?? 0) + 1);
        perHub.set(link.target.hub, (perHub.get(link.target.hub) ?? 0) + 1);
      }
      if (scan) {
        webCandidates = [];
        for (let i = 0; i < hubs.length; i++) {
          for (let j = i + 1; j < hubs.length; j++) {
            const a = hubs[i].nodes[0];
            const b = hubs[j].nodes[0];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d <= webReach) {
              webCandidates.push({
                key: `${hubs[i].slot}-${hubs[j].slot}`,
                a,
                b,
                d,
              });
            }
          }
        }
        webCandidates.sort((p, q) => p.d - q.d);
      }
      const webChanged = syncLinks(
        webMap,
        webFree,
        webEls,
        webCandidates,
        webReach * INSIGHT_LINK_KEEP,
        (c) => {
          const na = perHub.get(c.a.hub) ?? 0;
          const nb = perHub.get(c.b.hub) ?? 0;
          if (
            na >= INSIGHT_WEB_LINKS_PER_HUB ||
            nb >= INSIGHT_WEB_LINKS_PER_HUB
          ) {
            return false;
          }
          perHub.set(c.a.hub, na + 1);
          perHub.set(c.b.hub, nb + 1);
          return true;
        },
      );
      if (webChanged) {
        webLinks = Array.from(webMap.values());
        webForce.links(webLinks);
      }

      // Outer dots of different clusters: each dot joins at most one other.
      const crossReach = INSIGHT_CROSS_LINK_REACH_PX * unit;
      const usedNodes = new Set<SimNode>();
      for (const link of Array.from(crossMap.values())) {
        usedNodes.add(link.source);
        usedNodes.add(link.target);
      }
      let crossCandidates: Candidate[] | null = null;
      if (scan) {
        const outer = hubs.flatMap((h) => h.nodes.filter((n) => !n.isHub));
        crossCandidates = [];
        for (let i = 0; i < outer.length; i++) {
          for (let j = i + 1; j < outer.length; j++) {
            if (outer[i].hub === outer[j].hub) continue;
            const d = Math.hypot(
              outer[i].x - outer[j].x,
              outer[i].y - outer[j].y,
            );
            if (d <= crossReach) {
              crossCandidates.push({
                key: `${outer[i].el}-${outer[j].el}`,
                a: outer[i],
                b: outer[j],
                d,
              });
            }
          }
        }
        crossCandidates.sort((p, q) => p.d - q.d);
      }
      const crossChanged = syncLinks(
        crossMap,
        crossFree,
        crossEls,
        crossCandidates,
        crossReach * INSIGHT_LINK_KEEP,
        (c) => {
          if (usedNodes.has(c.a) || usedNodes.has(c.b)) return false;
          usedNodes.add(c.a);
          usedNodes.add(c.b);
          return true;
        },
      );
      if (crossChanged) {
        crossLinks = Array.from(crossMap.values());
        crossForce.links(crossLinks);
      }
    };

    // Re-feed the simulation after the set of clusters changes.
    const rebuild = () => {
      sim.nodes(hubs.flatMap((h) => h.nodes));
      spokeForce.links(hubs.flatMap((h) => h.spokeLinks));
      attachLinks = hubs.flatMap((h) => (h.attach ? [h.attach] : []));
      attachForce.links(attachLinks);
      updateLinks(true);
    };

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Take a cluster out of the web once it has faded: free its slot, drop
      // every link that touched it, and hide its elements.
      const removeHub = (hub: Hub) => {
        const index = hubs.indexOf(hub);
        if (index < 0) return;
        hubs.splice(index, 1);
        slotFree[hub.slot] = true;
        const mine = new Set(hub.nodes);
        const dropLinks = (
          map: Map<string, SimLink>,
          free: number[],
          els: NodeListOf<SVGLineElement>,
        ) => {
          for (const [key, link] of Array.from(map.entries())) {
            if (!mine.has(link.source) && !mine.has(link.target)) continue;
            map.delete(key);
            free.push(link.line);
            els[link.line].setAttribute("opacity", "0");
          }
        };
        dropLinks(webMap, webFree, webEls);
        dropLinks(crossMap, crossFree, crossEls);
        webLinks = Array.from(webMap.values());
        webForce.links(webLinks);
        crossLinks = Array.from(crossMap.values());
        crossForce.links(crossLinks);
        // Clusters that hung off this one lose their attach link; the one it
        // hung off has a free place again.
        for (const other of hubs) {
          if (other.attach && mine.has(other.attach.source)) {
            other.attach = undefined;
            attachEls[other.slot].setAttribute("opacity", "0");
          }
        }
        if (hub.attach) hub.attach.source.hub.children -= 1;
        attachEls[hub.slot].setAttribute("opacity", "0");
        hub.nodes.forEach((n) => nodeEls[n.el].setAttribute("r", "0"));
        hub.spokeLinks.forEach((l) =>
          spokeEls[l.line].setAttribute("opacity", "0"),
        );
        rebuild();
      };

      const retire = (hub: Hub | undefined) => {
        if (!hub || hub.dying) return;
        hub.dying = true;
        gsap.to(hub, {
          scale: 0,
          duration: INSIGHT_FADE_OUT_SECONDS,
          ease: "power1.in",
          overwrite: true,
          onComplete: () => removeHub(hub),
        });
      };

      const spawnHub = (
        x: number,
        y: number,
        kind: DotKind,
        ignoreGap: boolean,
      ) => {
        const now = gsap.ticker.time;
        if (!alive) return;
        if (INSIGHT_SPAWN_ANYWHERE) {
          // Appear at a random spot anywhere in the Insights space (cube area
          // included), not at the landing spot on the hexagon edge.
          const angle = Math.random() * TWO_PI;
          const radius = Math.sqrt(Math.random()) * maxRadius * 0.9;
          x = Math.cos(angle) * radius;
          y = Math.sin(angle) * radius;
        }
        if (!ignoreGap && now - lastSpawn < INSIGHT_SPAWN_GAP_SECONDS) return;
        // At the cap every slot is taken: fade out the oldest cluster (one at a
        // time) and skip this landing; its slot frees up when the fade ends.
        const slot = slotFree.indexOf(true);
        if (slot < 0) {
          if (!hubs.some((h) => h.dying)) retire(hubs[0]);
          return;
        }
        lastSpawn = now;
        slotFree[slot] = false;
        // One wander phase per cluster, so its dots drift together.
        const hubPhase = Math.random() * TWO_PI;
        const colour =
          INSIGHT_COLOR_MODE === "meaning" ? kind : INSIGHT_SINGLE_KIND;
        const hub: Hub = {
          slot,
          scale: 0.001,
          dying: false,
          nodes: [],
          spokeLinks: [],
          fresh: 1,
          freshApplied: false,
          children: 0,
        };
        for (let n = 0; n < nodesPerHub; n++) {
          // Everything starts on the landing spot; the springs spread it out.
          const node: SimNode = {
            x: x + (Math.random() - 0.5) * 0.01,
            y: y + (Math.random() - 0.5) * 0.01,
            vx: 0,
            vy: 0,
            hub,
            isHub: n === 0,
            el: slot * nodesPerHub + n,
            phase: hubPhase,
          };
          hub.nodes.push(node);
          nodeEls[node.el].setAttribute(
            "class",
            `${styles.dot} ${styles[colour]}`,
          );
          if (n > 0) {
            const line = slot * INSIGHT_SPOKE_COUNT + (n - 1);
            hub.spokeLinks.push({ source: hub.nodes[0], target: node, line });
            spokeEls[line].setAttribute(
              "class",
              `${styles.line} ${styles[`${colour}Line`]}`,
            );
          }
        }
        // Attach to the nearest hub already in the web (one with room left)
        // if one is close enough; otherwise this hub starts a web of its own.
        let parent: Hub | undefined;
        let best = INSIGHT_ATTACH_REACH_PX * unit;
        for (const other of hubs) {
          if (other.children >= INSIGHT_ATTACH_MAX_CHILDREN) continue;
          const gap = Math.hypot(other.nodes[0].x - x, other.nodes[0].y - y);
          if (gap < best) {
            best = gap;
            parent = other;
          }
        }
        if (parent) {
          parent.children += 1;
          hub.attach = {
            source: parent.nodes[0],
            target: hub.nodes[0],
            line: slot,
          };
        }
        hubs.push(hub);
        rebuild();
        gsap.to(hub, {
          scale: 1,
          duration: INSIGHT_GROW_SECONDS,
          ease: "power2.out",
          overwrite: true,
        });
        // New connections start light and slowly settle to their base colour.
        gsap.to(hub, {
          fresh: 0,
          duration: INSIGHT_COLOR_FADE_SECONDS,
          ease: "none",
        });
      };
      landRef.current = (x, y, kind) => spawnHub(x, y, kind, false);

      // A few hubs appear on the hexagon edge right at the start, so the web
      // begins forming within the first couple of seconds instead of waiting
      // for the first dot to land.
      const edgeLengths = outlineVerts.map((v, n) => {
        const w = outlineVerts[(n + 1) % outlineVerts.length];
        return Math.hypot(w[0] - v[0], w[1] - v[1]);
      });
      const edgeTotal = edgeLengths.reduce((sum, l) => sum + l, 0);
      for (let n = 0; n < INSIGHT_START_HUBS; n++) {
        gsap.delayedCall(
          INSIGHT_START_DELAY_SECONDS + n * INSIGHT_START_STAGGER_SECONDS,
          () => {
            const p = sampleLoop(
              outlineVerts,
              edgeLengths,
              edgeTotal,
              Math.random() * edgeTotal,
            );
            spawnHub(
              p.x,
              p.y,
              dotKind(Math.floor(Math.random() * DOT_COUNT)),
              true,
            );
          },
        );
      }

      const tick = () => {
        if (!alive || !hubs.length) return;
        const time = gsap.ticker.time;
        const drift = INSIGHT_DRIFT_PX * unit;
        const orbit = INSIGHT_ORBIT_PX * unit;
        for (const n of sim.nodes()) {
          n.vx += Math.sin(time * INSIGHT_WANDER_SPEED + n.phase) * drift;
          n.vy +=
            Math.cos(time * INSIGHT_WANDER_SPEED * 0.78 + n.phase * 1.7) *
            drift;
          // Slow circulation around the ring.
          const r = Math.hypot(n.x, n.y) || 1e-6;
          n.vx += (-n.y / r) * orbit;
          n.vy += (n.x / r) * orbit;
        }
        spokeForce.distance(spokeLength);
        scanFrame = (scanFrame + 1) % INSIGHT_LINK_SCAN_FRAMES;
        updateLinks(scanFrame === 0);
        attachForce.strength(attachStrength);
        sim.tick();
        hubs.forEach((hub) => {
          hub.nodes.forEach((n) => {
            const el = nodeEls[n.el];
            el.setAttribute("cx", n.x.toFixed(3));
            el.setAttribute("cy", n.y.toFixed(3));
            el.setAttribute(
              "r",
              ((n.isHub ? hubRadius : spokeRadius) * hub.scale).toFixed(3),
            );
          });
          hub.spokeLinks.forEach((l) => {
            const el = spokeEls[l.line];
            el.setAttribute("x1", l.source.x.toFixed(3));
            el.setAttribute("y1", l.source.y.toFixed(3));
            el.setAttribute("x2", l.target.x.toFixed(3));
            el.setAttribute("y2", l.target.y.toFixed(3));
            el.setAttribute("opacity", hub.scale.toFixed(3));
          });
          // Colour fade: --fresh goes 1 -> 0 (the CSS mixes grey-500 into the
          // base colour by that much). Only touched while it is changing.
          if (hub.fresh > 0 || hub.freshApplied) {
            const fresh = hub.fresh.toFixed(3);
            hub.nodes.forEach((n) =>
              nodeEls[n.el].style.setProperty("--fresh", fresh),
            );
            hub.spokeLinks.forEach((l) =>
              spokeEls[l.line].style.setProperty("--fresh", fresh),
            );
            if (hub.attach)
              attachEls[hub.slot].style.setProperty("--fresh", fresh);
            hub.freshApplied = hub.fresh > 0;
          }
        });
        attachLinks.forEach((l) => {
          const el = attachEls[l.line];
          el.setAttribute("x1", l.source.x.toFixed(3));
          el.setAttribute("y1", l.source.y.toFixed(3));
          el.setAttribute("x2", l.target.x.toFixed(3));
          el.setAttribute("y2", l.target.y.toFixed(3));
          el.setAttribute("opacity", l.target.hub.scale.toFixed(3));
        });
        crossLinks.forEach((l) => {
          const el = crossEls[l.line];
          el.style.setProperty(
            "--fresh",
            Math.max(l.source.hub.fresh, l.target.hub.fresh).toFixed(2),
          );
          el.setAttribute("x1", l.source.x.toFixed(3));
          el.setAttribute("y1", l.source.y.toFixed(3));
          el.setAttribute("x2", l.target.x.toFixed(3));
          el.setAttribute("y2", l.target.y.toFixed(3));
          el.setAttribute(
            "opacity",
            Math.min(l.source.hub.scale, l.target.hub.scale).toFixed(3),
          );
        });
        webLinks.forEach((l) => {
          const el = webEls[l.line];
          el.style.setProperty(
            "--fresh",
            Math.max(l.source.hub.fresh, l.target.hub.fresh).toFixed(2),
          );
          el.setAttribute("x1", l.source.x.toFixed(3));
          el.setAttribute("y1", l.source.y.toFixed(3));
          el.setAttribute("x2", l.target.x.toFixed(3));
          el.setAttribute("y2", l.target.y.toFixed(3));
          el.setAttribute(
            "opacity",
            Math.min(l.source.hub.scale, l.target.hub.scale).toFixed(3),
          );
        });
      };
      gsap.ticker.add(tick);
      return () => {
        landRef.current = null;
        gsap.ticker.remove(tick);
      };
    });
    return () => {
      alive = false;
      mm.revert();
    };
    // outlineR/ringR are derived from count/size/offset below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outlineR, ringR, pxPerUnit]);

  // Insights ring distortion: the circle is a RING_POINTS polyline; each zone
  // pushes the points in its arc outward by a waveform, travels a little,
  // then its envelope calms back to 0 so it dies into the plain border.
  useEffect(() => {
    const ringEl = svgRef.current?.querySelector<SVGPathElement>("[data-ring]");
    if (!ringEl) return;
    const baseR = ringR;
    const maxOffset = baseR * RING_AMPLITUDE_RATIO;
    const zones: RingZone[] = [];
    let alive = true;
    ringRadiusRef.current = (theta: number) => {
      let offset = 0;
      for (const zone of zones) offset += ringOffset(zone, theta);
      return baseR + Math.min(offset, 1) * maxOffset;
    };

    function draw() {
      const pts: [number, number][] = [];
      for (let n = 0; n < RING_POINTS; n++) {
        const theta = -Math.PI / 2 + (TWO_PI * n) / RING_POINTS;
        let offset = 0;
        for (const zone of zones) offset += ringOffset(zone, theta);
        const r = baseR + Math.min(offset, 1) * maxOffset;
        pts.push([Math.cos(theta) * r, Math.sin(theta) * r]);
      }
      // Straight segments between samples, so spike tips stay sharp corners.
      const d = `M${pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join("L")}`;
      ringEl!.setAttribute("d", `${d}Z`);
    }

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      for (let index = 0; index < RING_ZONE_COUNT; index++) {
        const zone: RingZone = {
          center: 0,
          halfWidth: 0.5,
          amp: 0,
          mode: "sine",
          phase: 0,
          cycles: 4,
        };
        zones.push(zone);
        const run = () => {
          if (!alive) return;
          const duration = rand(RING_ZONE_DURATION_SECONDS);
          const direction = Math.random() < 0.5 ? -1 : 1;
          zone.center = Math.random() * TWO_PI;
          zone.halfWidth = rand(RING_ZONE_WIDTH_RADIANS) / 2;
          zone.mode =
            ringMode === "mixed"
              ? Math.random() < 0.5
                ? "sharp"
                : "sine"
              : ringMode;
          zone.cycles =
            zone.mode === "sine"
              ? Math.round(rand(RING_SINE_CYCLES))
              : Math.round(rand(RING_SHARP_BASE_CYCLES));
          zone.phase = Math.random() * TWO_PI;
          zone.amp = 0;
          // One smooth progress 0 -> 1 drives travel and envelope together:
          // eased travel (zero velocity at both ends) and a sin^2-shaped
          // envelope, so the zone swells, holds a moment, and calms away.
          const life = { p: 0 };
          const startCenter = zone.center;
          const travel = direction * rand(RING_ZONE_TRAVEL_RADIANS);
          gsap.to(life, {
            p: 1,
            duration,
            ease: "sine.inOut",
            onUpdate: () => {
              zone.center = startCenter + travel * life.p;
              zone.amp = smootherstep(Math.sin(Math.PI * life.p) * 1.25);
            },
            onComplete: () => {
              zone.amp = 0;
              gsap.delayedCall(rand(RING_ZONE_GAP_SECONDS), run);
            },
          });
        };
        gsap.delayedCall(
          index * RING_ZONE_FIRST_STAGGER_SECONDS + Math.random(),
          run,
        );
      }
      gsap.ticker.add(draw);
      return () => gsap.ticker.remove(draw);
    });
    return () => {
      alive = false;
      ringRadiusRef.current = null;
      mm.revert();
    };
  }, [ringR, ringMode]);

  // Leader-line targets in the wrapper's local px (SVG origin = its center).
  const figurePx = 2 * ringR * pxPerUnit;
  const toPx = (ux: number, uy: number) => ({
    x: figurePx / 2 + ux * pxPerUnit,
    y: figurePx / 2 + uy * pxPerUnit,
  });
  // Horizontal pointers end where a line at the label's y meets each shape.
  // y is container-local px; shapes are centered on (figurePx/2, figurePx/2).
  const center = figurePx / 2;
  const hexRightX = (radiusPx: number) => (labelY: number) => {
    const y = Math.min(Math.abs(labelY - center), radiusPx);
    const halfWidth =
      y <= radiusPx / 2
        ? radiusPx * COS30
        : (radiusPx * COS30 * (radiusPx - y)) / (radiusPx / 2);
    return center + halfWidth;
  };
  const ringLeftX = (labelY: number) => {
    const ringPx = ringR * pxPerUnit;
    const y = Math.min(Math.abs(labelY - center), ringPx);
    return center - Math.sqrt(ringPx * ringPx - y * y);
  };
  const profileAnchorPx =
    profileCenter ?? toPx(lattice.profileAnchor.px, lattice.profileAnchor.py);
  const hexR = outlineR * pxPerUnit;
  // Overview marker: exactly on the border, at the centre of the top panel's
  // top-right edge (hexagon's top vertex to its upper-right vertex).
  const overviewMarker = {
    x: center + (hexR * COS30) / 2,
    y: center - (hexR * 3) / 4,
  };
  const insightsMarker = {
    x: center - 0.5 * ringR * pxPerUnit,
    y: center - COS30 * ringR * pxPerUnit,
  };
  const allAssetsPoint = toPx(
    lattice.allAssetsAnchor.px,
    lattice.allAssetsAnchor.py,
  );
  const rightCallouts = [
    {
      title: "Overview",
      body: "High-level view of assets across lifecycle stages, filterable from a single worksite to global operations.",
      targetX: hexRightX(outlineR * pxPerUnit), // hexagon
      // Marker on the border, centre of the top panel's top-right edge.
      targetPoint: overviewMarker,
    },
    {
      title: "All Assets",
      body: "A catalog of every asset owned.",
      targetX: hexRightX(cubeSpan * pxPerUnit), // lattice silhouette
      // Marker on the outer edge of the 3rd cube down's right face.
      targetPoint: allAssetsPoint,
    },
    {
      title: "Profiles",
      body: "The source of truth for a unique asset, capturing core attributes, relationships and lifecycle events from purchased to retired.",
      targetX: () => profileAnchorPx.x, // solid cube, label is aligned to it
      // The cube floats, so its pointer follows its live center every frame.
      track: () => {
        const figure = svgRef.current;
        const cube = solidCubeRef.current;
        if (!figure || !cube) return null;
        const rootRect = figure.getBoundingClientRect();
        const r = cube.getBoundingClientRect();
        // The centre of the cube's right face: the cube's projected centre
        // shifted by (edge * cos30 / 2, edge / 4) viewBox units.
        return {
          x:
            r.left +
            r.width / 2 +
            ((CUBE_RATIO * COS30) / 2) * pxPerUnit -
            rootRect.left,
          y:
            r.top +
            r.height / 2 +
            (CUBE_RATIO / 4) * pxPerUnit -
            rootRect.top,
        };
      },
      trackOnTarget: true, // the marker sits exactly on that point
    },
  ];
  const leftCallouts = [
    {
      title: "Insights",
      body: "Translates lifecycle data into clear trends and signals to maximize operational efficiency, unlock cost reductions, and validate autonomous execution.",
      targetX: ringLeftX, // ring
      // Marker on the ring's border, mirroring Overview's: the upper-left, in
      // the same direction (60° above horizontal) from the centre.
      targetPoint: insightsMarker,
    },
  ];

  useLayoutEffect(() => {
    const root = rootRef.current;
    const figure = svgRef.current;
    const cube = solidCubeRef.current;
    if (!root || !figure || !cube) return;
    const measure = () => {
      // Coordinates are the figure's own (its SVG box), not the wider root's.
      const rootRect = figure.getBoundingClientRect();
      const r = cube.getBoundingClientRect();
      // The root spans 6 grid columns (4-9) plus one gap into the outer gaps on
      // each side, with the figure centred in it. The tooltip columns keep the
      // Prototype 1 columns (1-2 and 11-12): their text is 2 columns + the gap
      // wide, and its inner edge is one column + one gap outside the root.
      // Column width c = (W - 2 gaps - 5 gaps) / 6.
      const frameWidth = root.clientWidth;
      const gridGap = parseFloat(getComputedStyle(root).columnGap) || 32;
      const colWidth = (frameWidth - 7 * gridGap) / 6;
      setFrame({
        origin: (frameWidth - figurePx) / 2,
        textWidth: 2 * colWidth + gridGap,
        calloutOffset: colWidth + gridGap,
      });
      // Rest position: remove the cube's current float offset (viewBox
      // units -> px), so the label aligns to where it sits at rest.
      const floatOffsetPx = Number(gsap.getProperty(cube, "y")) * pxPerUnit;
      const next = {
        x: r.left + r.width / 2 - rootRect.left,
        y: r.top + r.height / 2 - rootRect.top - (floatOffsetPx || 0),
      };
      setProfileCenter((prev) =>
        prev &&
        Math.abs(prev.x - next.x) < 0.5 &&
        Math.abs(prev.y - next.y) < 0.5
          ? prev
          : next,
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [figurePx, pxPerUnit]);

  return (
    <div
      ref={rootRef}
      className={`${styles.root}${className ? ` ${className}` : ""}`}
    >
      <svg
        ref={svgRef}
        className={styles.lattice}
        width={figurePx}
        viewBox={`${-ringR} ${-ringR} ${2 * ringR} ${2 * ringR}`}
        aria-hidden="true"
      >
        <circle
          className={styles.threshold}
          cx={0}
          cy={0}
          r={ringR + THRESHOLD_OFFSET_PX / pxPerUnit}
        />
        <path
          className={styles.ring}
          fill={`url(#${ringGradientId})`}
          data-ring
          d={`M${Array.from({ length: RING_POINTS }, (_, n) => {
            const theta = -Math.PI / 2 + (TWO_PI * n) / RING_POINTS;
            return `${(Math.cos(theta) * ringR).toFixed(2)},${(Math.sin(theta) * ringR).toFixed(2)}`;
          }).join("L")}Z`}
        />
        <defs>
          <filter id={flareBlurId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={flareLength * 0.05} />
          </filter>
          {/* The Insights web is drawn twice: outside the hexagon in its normal
              colour, and inside the hexagon (via <use>) dimmed. */}
          <clipPath id={webOutsideClipId}>
            <path
              clipRule="evenodd"
              d={`M${-2 * ringR},${-2 * ringR}H${2 * ringR}V${2 * ringR}H${-2 * ringR}ZM${outlineVerts
                .map(([x, y]) => `${x.toFixed(3)},${y.toFixed(3)}`)
                .join("L")}Z`}
            />
          </clipPath>
          <clipPath id={webInsideClipId}>
            <polygon points={outlinePoints} />
          </clipPath>
          {/* Hexagon fill: page colour at the center out to the card colour at
              the corners (circle of radius outlineR, centered on the origin). */}
          <radialGradient
            id={hexGradientId}
            gradientUnits="userSpaceOnUse"
            cx={0}
            cy={0}
            r={outlineR}
          >
            <stop offset="0" className={styles.hexGradientCenter} />
            <stop offset="1" className={styles.hexGradientEdge} />
          </radialGradient>
          {/* Insights fill: same page-to-card gradient, sized to the ring. */}
          <radialGradient
            id={ringGradientId}
            gradientUnits="userSpaceOnUse"
            cx={0}
            cy={0}
            r={ringR}
          >
            <stop offset="0" className={styles.hexGradientCenter} />
            <stop offset="1" className={styles.hexGradientEdge} />
          </radialGradient>
        </defs>
        <g clipPath={`url(#${webOutsideClipId})`}>
          <g id={webId} className={`${styles.dotGroup} ${styles.insightWeb}`}>
            {Array.from({ length: INSIGHT_HUB_MAX }, (_, n) => (
              <line
                key={`a${n}`}
                className={`${styles.line} ${styles.webLine}`}
                data-insight-attach
                opacity={0}
              />
            ))}
            {Array.from({ length: INSIGHT_CROSS_LINK_MAX }, (_, n) => (
              <line
                key={`c${n}`}
                className={`${styles.line} ${styles.webLine}`}
                data-insight-cross
                opacity={0}
              />
            ))}
            {Array.from(
              { length: (INSIGHT_HUB_MAX + 1) * INSIGHT_WEB_LINKS_PER_HUB },
              (_, n) => (
                <line
                  key={`w${n}`}
                  className={`${styles.line} ${styles.webLine}`}
                  data-insight-web
                  opacity={0}
                />
              ),
            )}
            {Array.from(
              { length: (INSIGHT_HUB_MAX + 1) * INSIGHT_SPOKE_COUNT },
              (_, n) => (
                <line
                  key={`s${n}`}
                  className={styles.line}
                  data-insight-spoke
                  opacity={0}
                />
              ),
            )}
            {Array.from(
              { length: (INSIGHT_HUB_MAX + 1) * (1 + INSIGHT_SPOKE_COUNT) },
              (_, n) => (
                <circle
                  key={`n${n}`}
                  className={styles.dot}
                  data-insight-node
                  r={0}
                />
              ),
            )}
          </g>
        </g>
        <use
          href={`#${webId}`}
          clipPath={`url(#${webInsideClipId})`}
          className={styles.webInside}
        />
        {lattice.cubes.map((cube) => (
          <g
            key={cube.key}
            ref={cube.solid ? solidCubeRef : undefined}
            data-cube=""
            data-phase={cube.phase}
          >
            {[cube.left, cube.right, cube.top].map((points, n) => (
              <polygon
                key={n}
                className={cube.solid ? styles.faceSolid : styles.face}
                points={points}
              />
            ))}
          </g>
        ))}
        {/* The hexagon is the silhouette of an isometric cube: three faces meeting at
            the center — top, left and right. */}
        {[
          { name: styles.hexFaceTop, vertices: [5, 0, 1] },
          { name: styles.hexFaceLeft, vertices: [5, 4, 3] },
          { name: styles.hexFaceRight, vertices: [1, 2, 3] },
        ].map(({ name, vertices }) => (
          <polygon
            key={name}
            className={name}
            points={[
              "0,0",
              ...vertices.map(
                (v) =>
                  `${outlineVerts[v][0].toFixed(3)},${outlineVerts[v][1].toFixed(3)}`,
              ),
            ].join(" ")}
          />
        ))}
        {/* Inner edges of the cube: center to three alternate corners, drawn like
            the hexagon border. */}
        <path
          className={styles.outline}
          d={[1, 3, 5]
            .map(
              (v) =>
                `M0,0L${outlineVerts[v][0].toFixed(3)},${outlineVerts[v][1].toFixed(3)}`,
            )
            .join("")}
        />
        <polygon
          data-hexagon
          className={styles.outline}
          fill={`url(#${hexGradientId})`}
          points={outlinePoints}
        />
        {Array.from({ length: PULSE_COUNT }, (_, n) => (
          <path key={n} className={styles.pulse} data-pulse opacity={0} />
        ))}
        {Array.from({ length: PULSE_COUNT }, (_, n) => (
          <g key={n} data-flare opacity={0} filter={`url(#${flareBlurId})`}>
            <path className={styles.flare} data-flare-path />
            <circle className={styles.flare} r={flareLength * 0.14} />
          </g>
        ))}
        {Array.from({ length: DOT_COUNT }, (_, n) => (
          <g key={n} className={styles.dotGroup}>
            <path
              className={`${styles.dot} ${styles[dotKind(n)]}`}
              data-bridge
            />
            <circle
              className={`${styles.dot} ${styles[dotKind(n)]}`}
              data-dot
              r={0}
            />
          </g>
        ))}
      </svg>
      {frame && (
        <>
          <FrameworkLevelCallouts
            items={rightCallouts}
            side="right"
            offsetX={frame.origin}
            centerFrom={1}
            edgeX={figurePx + frame.origin + frame.calloutOffset}
            centerY={figurePx / 2}
            topAlign={0}
            width={frame.textWidth}
            gap={CALLOUT_STACK_GAP_PX}
          />
          <FrameworkLevelCallouts
            items={leftCallouts}
            side="left"
            offsetX={frame.origin}
            edgeX={-frame.origin - frame.calloutOffset}
            centerY={figurePx / 2}
            topAlign={0}
            width={frame.textWidth}
          />
        </>
      )}
    </div>
  );
}
