// Shared connector geometry (Prototype 1 questions map, Learnings map and the
// Framework callouts): start dot → horizontal → 45° diagonal → vertical tail →
// marker dot, every bend rounded.
export const MARKER_GAP = 4; // px between the marker dot and the target's edge (rule: 4px for every connector)
export const DOT_R = 2;

const ELBOW_RADIUS = 16; // px, corner radius at each bend

// Polyline through `pts` with every interior corner rounded by an arc of
// ELBOW_RADIUS (shrunk where the adjacent segments are too short to fit it).
export function roundedPath(raw: { x: number; y: number }[]): string {
  const pts = raw.filter(
    (p, i) => i === 0 || Math.hypot(p.x - raw[i - 1].x, p.y - raw[i - 1].y) > 0.01,
  );
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[i - 1];
    const p = pts[i];
    const b = pts[i + 1];
    const l1 = Math.hypot(p.x - a.x, p.y - a.y);
    const l2 = Math.hypot(b.x - p.x, b.y - p.y);
    const d1 = { x: (p.x - a.x) / l1, y: (p.y - a.y) / l1 };
    const d2 = { x: (b.x - p.x) / l2, y: (b.y - p.y) / l2 };
    const cross = d1.x * d2.y - d1.y * d2.x;
    const turn = Math.atan2(Math.abs(cross), d1.x * d2.x + d1.y * d2.y);
    if (turn < 0.001) {
      d += `L${p.x} ${p.y}`;
      continue;
    }
    const tan = Math.tan(turn / 2);
    const t = Math.min(ELBOW_RADIUS * tan, l1 / 2, l2 / 2);
    const r = t / tan;
    d +=
      `L${p.x - d1.x * t} ${p.y - d1.y * t}` +
      `A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${p.x + d2.x * t} ${p.y + d2.y * t}`;
  }
  const last = pts[pts.length - 1];
  return `${d}L${last.x} ${last.y}`;
}


/** The full connector path from the start dot (sx, sy) to the marker (ex, ey).
 *  `dir` is +1 when the line travels rightwards (callout on the left), -1
 *  leftwards. The diagonal's run equals its rise (45°); a shorter horizontal
 *  leaves a vertical tail. */
export function elbowPath(
  sx: number,
  sy: number,
  ex: number,
  ey: number,
  dir: 1 | -1,
): string {
  const dy = Math.abs(ey - sy);
  const dx = Math.abs(ex - sx);
  const run = Math.min(dy, dx);
  const hx = ex - dir * run;
  const diagEndY = sy + Math.sign(ey - sy) * run;
  return roundedPath([
    { x: sx, y: sy },
    { x: hx, y: sy },
    { x: ex, y: diagEndY },
    { x: ex, y: ey },
  ]);
}
