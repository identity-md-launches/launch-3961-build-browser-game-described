// The player's pointer on the desk, and which side of which crease it has hold of.
// Look moves it freely (mouse, a drag, the right stick); move steps it from
// crease to crease (arrow keys, the touch stick, the left stick).
import type { InputState } from '../platform/kit/types';
import type { Box } from './framing';
import { along, distance, pointOn, type Vec } from './geometry';
import type { CreaseLine, Fold, Side } from './paper';

/** The kit turns pixels into radians; these turn them back, so a mouse or a finger moves the pointer about as far as itself. */
const PIXELS_MOUSE = 1 / 0.0024;
const PIXELS_TOUCH = 1.35 / 0.006;
const PIXELS_STICK = 300;
/** How near the pointer has to be to a crease to take hold of it, in squares. */
const REACH = 1.5;

export interface Hold { readonly crease: CreaseLine; readonly side: Side }

export class Pointer {
  at: Vec = { x: 0, y: 0 };
  hold: Hold | null = null;
  /** How far the pointer has travelled since the action button went down, in pixels. */
  dragged = 0;
  private ready = true;
  private wait = 0;

  reset(at: Vec): void {
    this.at = at;
    this.hold = null;
    this.ready = false;
    this.wait = 0;
  }

  update(dt: number, input: InputState, lines: readonly CreaseLine[], box: Box, scale: number): void {
    const perRadian = input.device === 'touch' ? PIXELS_TOUCH : input.device === 'gamepad' ? PIXELS_STICK : PIXELS_MOUSE;
    const dx = input.look.x * perRadian;
    const dy = input.look.y * perRadian;
    this.dragged += Math.hypot(dx, dy);
    if (dx !== 0 || dy !== 0) this.at = { x: this.at.x + dx * scale, y: this.at.y + dy * scale };
    const push = Math.hypot(input.move.x, input.move.y);
    this.wait -= dt;
    if (push < 0.3) { this.ready = true; this.wait = 0; } else if (push > 0.55 && (this.ready || this.wait <= 0)) {
      this.wait = this.ready ? 0.42 : 0.2;
      this.ready = false;
      this.step({ x: input.move.x / push, y: input.move.y / push }, lines);
    }
    const margin = 0.12;
    this.at = {
      x: Math.min(box.right - margin, Math.max(box.left + margin, this.at.x)),
      y: Math.min(box.top - margin, Math.max(box.bottom + margin, this.at.y)),
    };
    this.grab(lines);
  }

  /** Takes hold of the nearest crease within reach, on the side the pointer is on. */
  grab(lines: readonly CreaseLine[]): void {
    let best: Hold | null = null;
    let least = REACH;
    for (const crease of lines) {
      const off = distance(crease.line, this.at);
      const t = along(crease.line, this.at);
      const past = Math.max(crease.span.from - t, t - crease.span.to, 0);
      // One that can be folded wins over one that cannot when both are near.
      const away = Math.hypot(off, past) + (crease.foldable ? 0 : 0.12);
      if (away >= least) continue;
      least = away;
      const last = this.hold;
      const side: Side = Math.abs(off) < 0.03 && last && last.crease.key === crease.key ? last.side : off >= 0 ? 1 : -1;
      best = { crease, side };
    }
    const last = this.hold;
    if (best && last && best.crease === last.crease && best.side === last.side) return;
    this.hold = best;
  }

  /** Steps to the next crease, or to the other side of this one, in the direction pushed. */
  private step(way: Vec, lines: readonly CreaseLine[]): void {
    let goal: Vec | null = null;
    let least = Infinity;
    for (const crease of lines) {
      for (const side of [1, -1]) {
        const { from, to } = crease.span;
        const mid = (from + to) / 2;
        const near = Math.min(to - 0.3, Math.max(from + 0.3, along(crease.line, this.at)));
        for (const t of [mid, near, (from + mid) / 2, (to + mid) / 2]) {
          const p = pointOn(crease.line, t, side * 0.24);
          const taken = lines.some((other) => other !== crease && Math.abs(distance(other.line, p)) < 0.26);
          if (taken || (this.hold && this.hold.crease.key === crease.key && this.hold.side === side)) continue;
          const dx = p.x - this.at.x;
          const dy = p.y - this.at.y;
          const ahead = dx * way.x + dy * way.y;
          const aside = Math.abs(dx * way.y - dy * way.x);
          if (ahead < 0.08 || aside > ahead * 2.2) continue;
          const cost = ahead + aside * 1.8;
          if (cost < least) { least = cost; goal = p; }
        }
      }
    }
    if (goal) this.at = goal;
  }

  /** The fold the pointer would make, or null where nothing in reach can be folded. */
  fold(): Fold | null {
    return this.hold && this.hold.crease.foldable ? { line: this.hold.crease.line, side: this.hold.side } : null;
  }
}
