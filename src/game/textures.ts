// Textures drawn on canvases: paper fibre, the cutting mat, and the stamp.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { PALETTE } from './palette';

/** The same sheet of paper every time: a small random source of the game's own. */
function chance(seed: number): () => number {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

function draw(kit: Kit, size: number, paint: (ctx: CanvasRenderingContext2D, size: number) => void, colour: boolean): THREE.CanvasTexture {
  const canvas = kit.canvas2d(size, size);
  const ctx = canvas.getContext('2d');
  if (ctx) paint(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = colour ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function fibres(ctx: CanvasRenderingContext2D, size: number, seed: number, count: number, dark: string, light: string): void {
  const next = chance(seed);
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i += 1) {
    const x = next() * size;
    const y = next() * size;
    const turn = next() * Math.PI * 2;
    const reach = 6 + next() * 26;
    const bend = (next() - 0.5) * 14;
    ctx.strokeStyle = next() < 0.5 ? dark : light;
    ctx.lineWidth = 0.6 + next() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(turn) * reach * 0.5 + bend, y + Math.sin(turn) * reach * 0.5 - bend, x + Math.cos(turn) * reach, y + Math.sin(turn) * reach);
    ctx.stroke();
  }
}

export interface PaperTextures { front: THREE.Texture; back: THREE.Texture; relief: THREE.Texture }

export function paperTextures(kit: Kit): PaperTextures {
  const face = (base: string, seed: number, dark: string, light: string) => draw(kit, 1024, (ctx, size) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);
    fibres(ctx, size, seed, 2600, dark, light);
  }, true);
  return {
    front: face(PALETTE.paperFront, 11, 'rgba(120, 100, 70, 0.10)', 'rgba(255, 255, 255, 0.35)'),
    back: face(PALETTE.paperBack, 23, 'rgba(40, 70, 95, 0.13)', 'rgba(255, 255, 255, 0.22)'),
    relief: draw(kit, 1024, (ctx, size) => {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, size, size);
      fibres(ctx, size, 11, 4200, 'rgba(60, 60, 60, 0.35)', 'rgba(210, 210, 210, 0.35)');
    }, false),
  };
}

/** Ten by ten squares of cutting mat. It repeats. */
export function matTextures(kit: Kit): { colour: THREE.Texture; relief: THREE.Texture } {
  const grid = (ctx: CanvasRenderingContext2D, size: number, thin: string, thick: string) => {
    const cell = size / 10;
    for (let i = 0; i < 10; i += 1) {
      const heavy = i % 5 === 0;
      ctx.fillStyle = heavy ? thick : thin;
      const w = heavy ? 3 : 2;
      const at = i * cell - w / 2;
      for (const shift of i === 0 ? [0, size] : [0]) {
        ctx.fillRect(at + shift, 0, w, size);
        ctx.fillRect(0, at + shift, size, w);
      }
    }
  };
  const speckle = (ctx: CanvasRenderingContext2D, size: number, count: number, dark: string, light: string) => {
    const next = chance(5);
    for (let i = 0; i < count; i += 1) {
      ctx.fillStyle = next() < 0.5 ? dark : light;
      ctx.fillRect(next() * size, next() * size, 1 + next() * 2, 1 + next() * 2);
    }
  };
  const colour = draw(kit, 1024, (ctx, size) => {
    ctx.fillStyle = PALETTE.mat;
    ctx.fillRect(0, 0, size, size);
    speckle(ctx, size, 16000, 'rgba(0, 0, 0, 0.10)', 'rgba(255, 255, 255, 0.035)');
    grid(ctx, size, PALETTE.matGrid, PALETTE.matRule);
  }, true);
  const relief = draw(kit, 1024, (ctx, size) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    speckle(ctx, size, 22000, 'rgba(0, 0, 0, 0.35)', 'rgba(255, 255, 255, 0.3)');
    grid(ctx, size, '#a8a8a8', '#b8b8b8');
  }, false);
  for (const texture of [colour, relief]) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  return { colour, relief };
}

/** Rubs small gaps in what is drawn, the way a rubber stamp leaves them. */
function wear(ctx: CanvasRenderingContext2D, size: number, count: number): void {
  const next = chance(77);
  ctx.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < count; i += 1) {
    ctx.fillStyle = `rgba(0, 0, 0, ${(0.25 + next() * 0.6).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(next() * size, next() * size, 0.5 + next() * 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
}

/** The mark every dot has to reach: a ring a dot just fits inside, with a tick on each side. One square across. */
export function stampTexture(kit: Kit): THREE.Texture {
  return draw(kit, 256, (ctx, size) => {
    const mid = size / 2;
    ctx.strokeStyle = PALETTE.stamp;
    ctx.lineWidth = size * 0.055;
    ctx.beginPath();
    ctx.arc(mid, mid, size * 0.365, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = PALETTE.stamp;
    for (let i = 0; i < 4; i += 1) {
      ctx.save();
      ctx.translate(mid, mid);
      ctx.rotate((i * Math.PI) / 2);
      ctx.fillRect(-size * 0.0275, -size * 0.49, size * 0.055, size * 0.12);
      ctx.restore();
    }
    wear(ctx, size, 260);
  }, true);
}

/** What the stamp leaves when every dot is on it: a full disc with a tick cut out. */
export function sealTexture(kit: Kit): THREE.Texture {
  return draw(kit, 512, (ctx, size) => {
    const mid = size / 2;
    ctx.fillStyle = PALETTE.stamp;
    ctx.beginPath();
    for (let i = 0; i <= 96; i += 1) {
      const turn = (i / 96) * Math.PI * 2;
      const r = size * (0.455 + 0.02 * Math.cos(turn * 16));
      ctx.lineTo(mid + Math.cos(turn) * r, mid + Math.sin(turn) * r);
    }
    ctx.fill();
    ctx.strokeStyle = PALETTE.paperFront;
    ctx.lineWidth = size * 0.02;
    ctx.beginPath();
    ctx.arc(mid, mid, size * 0.385, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = size * 0.085;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(size * 0.33, size * 0.52);
    ctx.lineTo(size * 0.455, size * 0.645);
    ctx.lineTo(size * 0.69, size * 0.375);
    ctx.stroke();
    wear(ctx, size, 420);
  }, true);
}
