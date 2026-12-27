// What the game draws over the view: the pointer, and an arrow that says which
// way the paper will turn. Both stay on the desk area the camera keeps inside
// the free part of the kit's layout, so they never touch the kit's own pieces.
import type { Kit } from '../platform/kit/types';
import type { Framing } from './framing';
import { along, pointOn, type Vec } from './geometry';
import { PALETTE } from './palette';
import type { Pointer } from './pointer';

export class Overlay {
  private readonly ctx: CanvasRenderingContext2D | null;

  constructor(private readonly kit: Kit) {
    this.ctx = kit.hud.canvas.getContext('2d');
  }

  clear(): void {
    this.ctx?.clearRect(0, 0, this.kit.hud.canvas.width, this.kit.hud.canvas.height);
  }

  draw(framing: Framing, pointer: Pointer, pressed: boolean): void {
    const { ctx } = this;
    if (!ctx) return;
    this.clear();
    const { free } = this.kit.hud.layout();
    ctx.save();
    ctx.beginPath();
    ctx.rect(free.left, free.top, free.right - free.left, free.bottom - free.top);
    ctx.clip();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const { hold } = pointer;
    if (hold) {
      const { line, span, foldable } = hold.crease;
      // Beside the pointer rather than under it, on whichever side of it has the room.
      const at = along(line, pointer.at);
      const aside = at + 0.5 < span.to - 0.45 ? 0.5 : -0.5;
      const t = Math.min(span.to - 0.45, Math.max(span.from + 0.45, at + aside));
      const on = (off: number, slip: number) => framing.toView(pointOn(line, t + slip, off * hold.side));
      if (foldable) this.arrow(ctx, on(0.62, 0), on(0, 0.36), on(-0.62, 0));
      else {
        const gap = hold.crease.stiff[0];
        const middle = framing.toView(pointOn(line, gap ? (gap.from + gap.to) / 2 : t));
        this.stroke(ctx, () => { ctx.moveTo(middle.x - 8, middle.y - 8); ctx.lineTo(middle.x + 8, middle.y + 8); ctx.moveTo(middle.x + 8, middle.y - 8); ctx.lineTo(middle.x - 8, middle.y + 8); });
      }
    }
    const p = framing.toView(pointer.at);
    const r = pressed ? 7 : 10;
    this.stroke(ctx, () => { ctx.moveTo(p.x + r, p.y); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); });
    ctx.fillStyle = PALETTE.pointer;
    ctx.beginPath();
    ctx.arc(p.x, p.y, pressed ? 4 : 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private arrow(ctx: CanvasRenderingContext2D, from: Vec, bend: Vec, to: Vec): void {
    const turn = Math.atan2(to.y - bend.y, to.x - bend.x);
    this.stroke(ctx, () => {
      ctx.moveTo(from.x, from.y);
      ctx.quadraticCurveTo(bend.x, bend.y, to.x, to.y);
      ctx.moveTo(to.x - Math.cos(turn - 0.55) * 12, to.y - Math.sin(turn - 0.55) * 12);
      ctx.lineTo(to.x, to.y);
      ctx.lineTo(to.x - Math.cos(turn + 0.55) * 12, to.y - Math.sin(turn + 0.55) * 12);
    });
  }

  /** A light line with a dark edge, so it reads on paper and on the mat. */
  private stroke(ctx: CanvasRenderingContext2D, path: () => void): void {
    for (const [colour, width] of [[PALETTE.pointerEdge, 6], [PALETTE.pointer, 3]] as Array<[string, number]>) {
      ctx.strokeStyle = colour;
      ctx.lineWidth = width;
      ctx.beginPath();
      path();
      ctx.stroke();
    }
  }
}
