// Paper bends as it turns. The flap is cut into strips along the fold, and every
// corner is rolled round a gentle curve that is flat again when the flap lands.
import type { Vec } from './geometry';

/** The hinge: a point on the fold, the way the flap reaches out from it, and the way the fold runs. */
export interface Hinge { readonly at: Vec; readonly out: Vec; readonly run: Vec; readonly z: number }

/** A corner of a flat shape and where it sits on its picture. */
export interface Corner { readonly p: Vec; readonly uv: Vec }

const STRIP = 0.3;

/** How far a point is from the fold, on the flap's side. */
export function reach(hinge: Hinge, p: Vec): number {
  return (p.x - hinge.at.x) * hinge.out.x + (p.y - hinge.at.y) * hinge.out.y;
}

/** The part of a convex shape where `off` is not below zero. */
function kept(corners: readonly Corner[], off: (p: Vec) => number): Corner[] {
  const out: Corner[] = [];
  corners.forEach((a, i) => {
    const b = corners[(i + 1) % corners.length];
    const s = off(a.p);
    const e = off(b.p);
    if (s >= -1e-6) out.push(a);
    if ((s > 1e-6 && e < -1e-6) || (s < -1e-6 && e > 1e-6)) {
      const k = s / (s - e);
      const between = (u: Vec, v: Vec): Vec => ({ x: u.x + (v.x - u.x) * k, y: u.y + (v.y - u.y) * k });
      out.push({ p: between(a.p, b.p), uv: between(a.uv, b.uv) });
    }
  });
  return out;
}

/** A convex shape cut into strips that run along the fold. */
export function strips(corners: readonly Corner[], hinge: Hinge): Corner[][] {
  const off = corners.map((c) => reach(hinge, c.p));
  const from = Math.floor(Math.min(...off) / STRIP + 1e-4);
  const to = Math.ceil(Math.max(...off) / STRIP - 1e-4);
  if (to - from <= 1) return [[...corners]];
  const out: Corner[][] = [];
  for (let i = from; i < to; i += 1) {
    const part = kept(kept(corners, (p) => reach(hinge, p) - i * STRIP), (p) => (i + 1) * STRIP - reach(hinge, p));
    if (part.length > 2) out.push(part);
  }
  return out;
}

const step = (k: number) => { const n = Math.min(1, Math.max(0, k)); return n * n * (3 - 2 * n); };

/**
 * Rolls a flat shape over the hinge. `flat` and `normals` are as it was built, three numbers to a corner;
 * the results go into `places` and `facing`. k runs from 0, flat where it was, to 1, flat on the other side.
 */
export function roll(flat: Float32Array, up: Float32Array, places: Float32Array, facing: Float32Array, hinge: Hinge, k: number): void {
  const turn = k * Math.PI;
  // A finger lifts the edge first, so the flap starts hollow; then the air holds the edge back.
  const begun = step((k - 0.04) / 0.26);
  const curve = Math.sin(turn) * (0.2 * (1 - begun) - 0.13 * begun);
  const { at, out, run, z } = hinge;
  for (let i = 0; i < flat.length; i += 3) {
    const dx = flat[i] - at.x;
    const dy = flat[i + 1] - at.y;
    const s = dx * out.x + dy * out.y;
    const t = dx * run.x + dy * run.y;
    const h = flat[i + 2] - z;
    const lean = turn + curve * s;
    const sin = Math.sin(lean);
    const cos = Math.cos(lean);
    const bent = Math.abs(curve) > 1e-4;
    const along = (bent ? (sin - Math.sin(turn)) / curve : s * cos) - h * sin;
    const high = (bent ? (Math.cos(turn) - cos) / curve : s * sin) + h * cos;
    places[i] = at.x + run.x * t + out.x * along;
    places[i + 1] = at.y + run.y * t + out.y * along;
    places[i + 2] = z + high;
    const face = up[i + 2];
    facing[i] = -out.x * sin * face;
    facing[i + 1] = -out.y * sin * face;
    facing[i + 2] = cos * face;
  }
}
