// Plane geometry for folding: points, lines, reflections and convex polygons.
// Nothing here knows about paper or about drawing.

export interface Vec { readonly x: number; readonly y: number }

/** A line in the plane: every point p with nx * p.x + ny * p.y = d. The normal is one long and always points the same way. */
export interface Line { readonly nx: number; readonly ny: number; readonly d: number }

/** A stretch of a line, measured along it. */
export interface Interval { readonly from: number; readonly to: number }

/** A move of the plane that keeps lengths: a turn, a shift, a mirror, or any of them together. */
export interface Placement { readonly a: number; readonly b: number; readonly c: number; readonly d: number; readonly x: number; readonly y: number }

export const EPS = 1e-4;
export const STAY: Placement = { a: 1, b: 0, c: 0, d: 1, x: 0, y: 0 };

/** The line through two points. The same line comes back whichever way round they are given. */
export function lineThrough(p: Vec, q: Vec): Line {
  const length = Math.hypot(q.x - p.x, q.y - p.y);
  let nx = -(q.y - p.y) / length;
  let ny = (q.x - p.x) / length;
  if (nx < -EPS || (Math.abs(nx) <= EPS && ny < 0)) { nx = -nx; ny = -ny; }
  return { nx, ny, d: nx * p.x + ny * p.y };
}

/** A name for a line, equal for two lines that lie on each other. */
export function lineKey(line: Line): string {
  const round = (n: number) => String(Math.round(n * 500) + 0);
  return `${round(line.nx)}:${round(line.ny)}:${round(line.d)}`;
}

/** Which side of the line a point is on, and how far: above zero on the side the normal points to. */
export function distance(line: Line, p: Vec): number {
  return line.nx * p.x + line.ny * p.y - line.d;
}

/** How far along the line a point is. */
export function along(line: Line, p: Vec): number {
  return -line.ny * p.x + line.nx * p.y;
}

/** The point on the line that is `t` along it, moved `off` to the side. */
export function pointOn(line: Line, t: number, off = 0): Vec {
  return { x: line.nx * (line.d + off) - line.ny * t, y: line.ny * (line.d + off) + line.nx * t };
}

export function place(m: Placement, p: Vec): Vec {
  return { x: m.a * p.x + m.b * p.y + m.x, y: m.c * p.x + m.d * p.y + m.y };
}

/** The placement `m` followed by a mirror across the line. */
export function mirrored(m: Placement, line: Line): Placement {
  const { nx, ny, d } = line;
  const p = 1 - 2 * nx * nx;
  const q = -2 * nx * ny;
  const r = 1 - 2 * ny * ny;
  return {
    a: p * m.a + q * m.c, b: p * m.b + q * m.d, x: p * m.x + q * m.y + 2 * d * nx,
    c: q * m.a + r * m.c, d: q * m.b + r * m.d, y: q * m.x + r * m.y + 2 * d * ny,
  };
}

/** True when the placement leaves the paper face down. */
export function isFaceDown(m: Placement): boolean {
  return m.a * m.d - m.b * m.c < 0;
}

export function mix(p: Vec, q: Vec, k: number): Vec {
  return { x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k };
}

/** True when the point is inside the convex polygon, whichever way round the polygon runs. */
export function inside(poly: readonly Vec[], p: Vec, slack = EPS): boolean {
  let above = false;
  let below = false;
  for (let i = 0; i < poly.length; i += 1) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const cross = ((b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x)) / length;
    if (cross > slack) above = true;
    if (cross < -slack) below = true;
  }
  return !(above && below);
}

/** The part of the segment p to q inside a convex polygon that runs anticlockwise, or null. */
export function clipSegment(poly: readonly Vec[], p: Vec, q: Vec): [Vec, Vec] | null {
  let from = 0;
  let to = 1;
  for (let i = 0; i < poly.length; i += 1) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const inward = (v: Vec) => ((b.x - a.x) * (v.y - a.y) - (b.y - a.y) * (v.x - a.x)) / length;
    const s = inward(p);
    const e = inward(q);
    if (s < -EPS && e < -EPS) return null;
    if (Math.abs(e - s) < EPS * 0.01) continue;
    const cut = s / (s - e);
    if (s < -EPS) from = Math.max(from, cut);
    else if (e < -EPS) to = Math.min(to, cut);
  }
  if (to - from < EPS) return null;
  return [mix(p, q, from), mix(p, q, to)];
}

/** Overlapping and touching stretches joined up, in order. */
export function joined(list: readonly Interval[]): Interval[] {
  const sorted = [...list].sort((p, q) => p.from - q.from);
  const out: Interval[] = [];
  for (const next of sorted) {
    const last = out[out.length - 1];
    if (last && next.from <= last.to + 1e-3) out[out.length - 1] = { from: last.from, to: Math.max(last.to, next.to) };
    else out.push(next);
  }
  return out;
}

/** What is left of `whole` once every stretch in `covered` (joined and in order) is taken out of it. */
export function uncovered(whole: Interval, covered: readonly Interval[]): Interval[] {
  const out: Interval[] = [];
  let at = whole.from;
  for (const c of covered) {
    if (c.to <= at) continue;
    if (c.from >= whole.to) break;
    if (c.from > at + 1e-3) out.push({ from: at, to: c.from });
    at = Math.max(at, c.to);
  }
  if (whole.to > at + 1e-3) out.push({ from: at, to: whole.to });
  return out;
}
