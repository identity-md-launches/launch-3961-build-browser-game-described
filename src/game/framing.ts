// The camera: fixed, straight above the desk. It only slides and rises so the
// paper fills the part of the view the kit leaves free, on any screen.
import * as THREE from 'three';
import type { Vec } from './geometry';

export interface Box { readonly left: number; readonly right: number; readonly bottom: number; readonly top: number }
/** Part of the view, in pixels from its top left corner. */
export interface Window2D { readonly left: number; readonly top: number; readonly right: number; readonly bottom: number }

const FOV = 32;

export class Framing {
  readonly camera = new THREE.PerspectiveCamera(FOV, 1, 1, 80);
  /** Squares of the desk to one pixel of the view. */
  scale = 0.01;
  /** What is kept in view now, on the desk. */
  box: Box = { left: -3, right: 3, bottom: -3, top: 3 };
  private width = 1;
  private height = 1;
  private middle = { x: 0, y: 0 };
  private settled = false;

  /** Jump to the next aim instead of gliding there. */
  jump(): void { this.settled = false; }

  aim(want: Box, width: number, height: number, into: Window2D, dt: number): void {
    const k = this.settled ? 1 - Math.exp(-7 * dt) : 1;
    this.settled = true;
    const glide = (from: number, to: number) => from + (to - from) * k;
    this.box = {
      left: glide(this.box.left, want.left), right: glide(this.box.right, want.right),
      bottom: glide(this.box.bottom, want.bottom), top: glide(this.box.top, want.top),
    };
    this.width = width;
    this.height = height;
    const wide = Math.max(40, into.right - into.left);
    const tall = Math.max(40, into.bottom - into.top);
    this.scale = Math.max((this.box.right - this.box.left) / wide, (this.box.top - this.box.bottom) / tall);
    this.middle = {
      x: (this.box.left + this.box.right) / 2 - ((into.left + into.right) / 2 - width / 2) * this.scale,
      y: (this.box.bottom + this.box.top) / 2 + ((into.top + into.bottom) / 2 - height / 2) * this.scale,
    };
    this.camera.position.set(this.middle.x, this.middle.y, (this.scale * height) / 2 / Math.tan((FOV * Math.PI) / 360));
    this.camera.lookAt(this.middle.x, this.middle.y, 0);
  }

  /** Where a point on the desk is in the view, in pixels. */
  toView(p: Vec): Vec {
    return { x: this.width / 2 + (p.x - this.middle.x) / this.scale, y: this.height / 2 - (p.y - this.middle.y) / this.scale };
  }
}
