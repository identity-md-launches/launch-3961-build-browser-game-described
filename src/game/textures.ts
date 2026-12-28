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

/** The faint lines a paper mould leaves. */
function laid(ctx: CanvasRenderingContext2D, size: number): void {
  ctx.fillStyle = 'rgba(150, 120, 80, 0.055)';
  for (let y = 0; y < size; y += 8) ctx.fillRect(0, y, size, 2);
}

/** Rows of ripples, the way folding paper is printed on its coloured side. Kept faint: the creases and dots lie over it. */
function waves(ctx: CanvasRenderingContext2D, size: number): void {
  const wide = size / 12;
  ctx.lineWidth = 2;
  for (let row = 0; row * wide * 0.25 < size + wide; row += 1) {
    for (let x = row % 2 === 0 ? 0 : wide / 2; x <= size + wide; x += wide) {
      const y = row * wide * 0.25;
      ctx.fillStyle = PALETTE.paperBack;
      ctx.beginPath();
      ctx.arc(x, y, wide / 2, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(235, 246, 252, 0.3)';
      for (const r of [0.48, 0.33, 0.18]) {
        ctx.beginPath();
        ctx.arc(x, y, wide * r, Math.PI, Math.PI * 2);
        ctx.stroke();
      }
    }
  }
}

export interface PaperTextures { front: THREE.Texture; back: THREE.Texture; relief: THREE.Texture }

export function paperTextures(kit: Kit): PaperTextures {
  const face = (base: string, seed: number, dark: string, light: string, print: (ctx: CanvasRenderingContext2D, size: number) => void) => draw(kit, 1024, (ctx, size) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);
    print(ctx, size);
    fibres(ctx, size, seed, 2600, dark, light);
  }, true);
  return {
    front: face(PALETTE.paperFront, 11, 'rgba(120, 100, 70, 0.10)', 'rgba(255, 255, 255, 0.35)', laid),
    back: face(PALETTE.paperBack, 23, 'rgba(40, 70, 95, 0.13)', 'rgba(255, 255, 255, 0.22)', waves),
    relief: draw(kit, 1024, (ctx, size) => {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, size, size);
      fibres(ctx, size, 11, 4200, 'rgba(60, 60, 60, 0.35)', 'rgba(210, 210, 210, 0.35)');
    }, false),
  };
}

/** The whole cutting mat, `squares` wide and tall: a grid, a frame round it, and ticks along the frame. */
export function matTextures(kit: Kit, squares: number): { colour: THREE.Texture; relief: THREE.Texture } {
  const print = (ctx: CanvasRenderingContext2D, size: number, thin: string, thick: string) => {
    const cell = size / squares;
    const edge = cell * 0.42;
    const line = Math.max(1, size / 680);
    ctx.fillStyle = thin;
    for (let i = 1; i < squares; i += 1) {
      ctx.fillRect(i * cell - line / 2, edge, line, size - edge * 2);
      ctx.fillRect(edge, i * cell - line / 2, size - edge * 2, line);
    }
    ctx.strokeStyle = thick;
    ctx.lineWidth = line * 1.8;
    ctx.strokeRect(edge, edge, size - edge * 2, size - edge * 2);
    ctx.fillStyle = thick;
    for (let i = 5; i < squares * 10 - 4; i += 1) {
      const long = i % 10 === 0 ? 0.2 : i % 5 === 0 ? 0.14 : 0.08;
      const at = (i * cell) / 10 - line / 2;
      ctx.fillRect(at, edge - long * cell, line, long * cell);
      ctx.fillRect(at, size - edge, line, long * cell);
      ctx.fillRect(edge - long * cell, at, long * cell, line);
      ctx.fillRect(size - edge, at, long * cell, line);
    }
  };
  const speckle = (ctx: CanvasRenderingContext2D, size: number, count: number, dark: string, light: string) => {
    const next = chance(5);
    for (let i = 0; i < count; i += 1) {
      ctx.fillStyle = next() < 0.5 ? dark : light;
      ctx.fillRect(next() * size, next() * size, 1 + next() * 2, 1 + next() * 2);
    }
  };
  /** Old knife marks: a mat that has been worked on. */
  const cuts = (ctx: CanvasRenderingContext2D, size: number, colour: string) => {
    const next = chance(41);
    ctx.strokeStyle = colour;
    for (let i = 0; i < 46; i += 1) {
      const x = next() * size;
      const y = next() * size;
      const turn = Math.floor(next() * 4) * (Math.PI / 4) + (next() - 0.5) * 0.12;
      const reach = size * (0.03 + next() * 0.14);
      ctx.lineWidth = (size / 1024) * (0.5 + next() * 0.7);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(turn) * reach, y + Math.sin(turn) * reach);
      ctx.stroke();
    }
  };
  return {
    colour: draw(kit, 2048, (ctx, size) => {
      ctx.fillStyle = PALETTE.mat;
      ctx.fillRect(0, 0, size, size);
      speckle(ctx, size, 52000, 'rgba(0, 0, 0, 0.12)', 'rgba(255, 255, 255, 0.04)');
      cuts(ctx, size, 'rgba(190, 220, 215, 0.13)');
      print(ctx, size, PALETTE.matGrid, PALETTE.matRule);
    }, true),
    relief: draw(kit, 1024, (ctx, size) => {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, size, size);
      speckle(ctx, size, 22000, 'rgba(0, 0, 0, 0.35)', 'rgba(255, 255, 255, 0.3)');
      cuts(ctx, size, 'rgba(0, 0, 0, 0.6)');
      print(ctx, size, '#a8a8a8', '#b8b8b8');
    }, false),
  };
}

export interface Surface { map: THREE.Texture; bumpMap: THREE.Texture }

function repeating(surface: Surface): Surface {
  for (const texture of [surface.map, surface.bumpMap]) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  return surface;
}

/** Desk boards. The grain runs across and comes round again at the edge, so the picture repeats. */
export function woodTextures(kit: Kit): Surface {
  const boards = 4;
  const paint = (ctx: CanvasRenderingContext2D, size: number, base: string, dark: string, light: string, gap: string) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);
    const next = chance(19);
    const tall = size / boards;
    for (let b = 0; b < boards; b += 1) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, b * tall, size, tall);
      ctx.clip();
      ctx.globalAlpha = 0.05 + next() * 0.22;
      ctx.fillStyle = next() < 0.5 ? dark : light;
      ctx.fillRect(0, b * tall, size, tall);
      const phase = next() * Math.PI * 2;
      const sway = tall * (0.02 + next() * 0.06);
      for (let i = 0; i < 90; i += 1) {
        const y = (b + next()) * tall;
        ctx.globalAlpha = 0.05 + next() * 0.2;
        ctx.strokeStyle = next() < 0.62 ? dark : light;
        ctx.lineWidth = 0.6 + next() * 2.6;
        ctx.beginPath();
        for (let x = 0; x <= size; x += 16) {
          const turn = (x / size) * Math.PI * 2;
          const at = y + Math.sin(turn + phase) * sway + Math.sin(turn * 3 + phase * 2 + y * 0.02) * sway * 0.35;
          if (x === 0) ctx.moveTo(x, at); else ctx.lineTo(x, at);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = gap;
      ctx.fillRect(0, b * tall, size, 3);
      const joint = next() * size;
      ctx.fillRect(joint, b * tall, 3, tall);
      ctx.restore();
    }
  };
  return repeating({
    map: draw(kit, 1024, (ctx, size) => paint(ctx, size, PALETTE.wood, PALETTE.woodDark, PALETTE.woodLight, 'rgba(8, 4, 2, 0.85)'), true),
    bumpMap: draw(kit, 1024, (ctx, size) => paint(ctx, size, '#808080', '#303030', '#c0c0c0', '#000000'), false),
  });
}

/** A surface with marks along it: brushed metal when they are long, glaze, bone or felt when they are short. */
export function grainTextures(kit: Kit, base: string, seed: number, reach: number, depth: number): Surface {
  const paint = (ctx: CanvasRenderingContext2D, size: number, fill: string, strength: number) => {
    ctx.fillStyle = fill;
    ctx.fillRect(0, 0, size, size);
    const next = chance(seed);
    for (const shade of ['#000000', '#ffffff']) {
      ctx.fillStyle = shade;
      for (let i = 0; i < 700; i += 1) {
        ctx.globalAlpha = next() * strength;
        const long = 1 + next() * reach;
        ctx.fillRect(next() * (size + long) - long, next() * size, long, 1 + next() * 1.6);
      }
    }
    ctx.globalAlpha = 1;
  };
  return repeating({
    map: draw(kit, 256, (ctx, size) => paint(ctx, size, base, depth), true),
    bumpMap: draw(kit, 256, (ctx, size) => paint(ctx, size, '#808080', 0.5), false),
  });
}

/** The scale on a steel rule: ticks along both long edges. One picture for the whole rule. */
export function ruleTexture(kit: Kit): THREE.Texture {
  const canvas = kit.canvas2d(1024, 128);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = PALETTE.steel;
    ctx.fillRect(0, 0, 1024, 128);
    const next = chance(8);
    for (let i = 0; i < 900; i += 1) {
      const shade = next() < 0.5 ? 40 : 255;
      ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${(next() * 0.12).toFixed(3)})`;
      ctx.fillRect(next() * 1024 - 100, next() * 128, 60 + next() * 240, 1);
    }
    ctx.fillStyle = '#1b2226';
    for (let i = 0; i <= 100; i += 1) {
      const long = i % 10 === 0 ? 44 : i % 5 === 0 ? 32 : 20;
      const x = 12 + i * 10;
      ctx.fillRect(x - 1, 0, 2, long);
      if (i % 2 === 0) ctx.fillRect(x - 1, 128 - long * 0.7, 2, long * 0.7);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/** A soft round spot, white in the middle and clear at the rim: dust, sparks, steam and the dark under things. */
export function softTexture(kit: Kit, hard: number): THREE.Texture {
  return draw(kit, 128, (ctx, size) => {
    const mid = size / 2;
    const spot = ctx.createRadialGradient(mid, mid, 0, mid, mid, mid);
    spot.addColorStop(0, 'rgba(255, 255, 255, 1)');
    spot.addColorStop(hard, 'rgba(255, 255, 255, 0.75)');
    spot.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, size, size);
  }, true);
}

/** A thin ring, for the ripple that runs out from the stamp. */
export function rippleTexture(kit: Kit): THREE.Texture {
  return draw(kit, 256, (ctx, size) => {
    const mid = size / 2;
    const ring = ctx.createRadialGradient(mid, mid, mid * 0.72, mid, mid, mid);
    ring.addColorStop(0, 'rgba(255, 255, 255, 0)');
    ring.addColorStop(0.62, 'rgba(255, 255, 255, 0.95)');
    ring.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = ring;
    ctx.fillRect(0, 0, size, size);
  }, true);
}

/** One moth wing, root at the left: pale, barred, with a dark eye. */
export function wingTexture(kit: Kit): THREE.Texture {
  return draw(kit, 128, (ctx, size) => {
    ctx.fillStyle = PALETTE.moth;
    ctx.fillRect(0, 0, size, size);
    const next = chance(61);
    for (let i = 0; i < 700; i += 1) {
      ctx.fillStyle = next() < 0.6 ? 'rgba(90, 60, 30, 0.16)' : 'rgba(255, 250, 235, 0.25)';
      ctx.fillRect(next() * size, next() * size, 4 + next() * 9, 1);
    }
    ctx.strokeStyle = 'rgba(84, 56, 32, 0.6)';
    ctx.lineWidth = 5;
    for (const r of [0.62, 0.86]) {
      ctx.beginPath();
      ctx.arc(0, size * 0.5, size * r, -1.2, 1.2);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(52, 34, 22, 0.85)';
    ctx.beginPath();
    ctx.arc(size * 0.6, size * 0.4, size * 0.07, 0, Math.PI * 2);
    ctx.fill();
  }, true);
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
