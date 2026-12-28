// Draws the pile of paper: both faces of every piece, the edges, the shade each
// layer throws on the one below, and what is printed on it. Ink and creases soak
// through, so whatever lies under other layers still shows on top, paler.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { reach, roll, strips, type Corner, type Hinge } from './bend';
import { along, inside, isFaceDown, joined, lineKey, lineThrough, pointOn, type Interval, type Line, type Vec } from './geometry';
import { PALETTE } from './palette';
import { creasesOn, outlineOnTable, placeDot, split, type CreaseLine, type Fold, type Piece, type Sheet } from './paper';
import { LAMP_AT } from './table';
import { grainTextures, paperTextures } from './textures';

const LAYER = 0.012;
const DOT = 0.3;
const PITCH = 0.125;
const SHADE = 0.13;

/** Triangles being gathered for one mesh. Those of a flap are cut into strips, so that it can bend. */
class Shape {
  constructor(private readonly hinge: Hinge | null) {}

  private readonly points: number[] = [];
  private readonly normals: number[] = [];
  private readonly uvs: number[] = [];
  private readonly colours: number[] = [];

  add(p: Vec, z: number, up: number, uv: Vec, colour: THREE.Color, alpha: number): void {
    this.points.push(p.x, p.y, z);
    this.normals.push(0, 0, up);
    this.uvs.push(uv.x, uv.y);
    this.colours.push(colour.r, colour.g, colour.b, alpha);
  }

  /** A convex polygon, seen from above (up 1) or from below (-1). `corners` run anticlockwise seen from above. */
  polygon(corners: readonly Vec[], z: number, up: number, colour: THREE.Color, alpha = 1, uvs: readonly Vec[] = corners): void {
    const whole: Corner[] = corners.map((p, i) => ({ p, uv: uvs[i] }));
    for (const part of this.hinge ? strips(whole, this.hinge) : [whole]) {
      for (let i = 1; i + 1 < part.length; i += 1) {
        const order = up > 0 ? [0, i, i + 1] : [0, i + 1, i];
        for (const n of order) this.add(part[n].p, z, up, part[n].uv, colour, alpha);
      }
    }
  }

  disc(middle: Vec, r: number, z: number, up: number, colour: THREE.Color, alpha: number, sides: number): void {
    const corners: Vec[] = [];
    for (let i = 0; i < sides; i += 1) {
      const turn = (i / sides) * Math.PI * 2;
      corners.push({ x: middle.x + Math.cos(turn) * r, y: middle.y + Math.sin(turn) * r });
    }
    this.polygon(corners, z, up, colour, alpha);
  }

  ring(middle: Vec, r: number, inner: number, z: number, up: number, colour: THREE.Color, alpha: number, sides: number): void {
    const at = (i: number, reach: number): Vec => ({ x: middle.x + Math.cos((i / sides) * Math.PI * 2) * reach, y: middle.y + Math.sin((i / sides) * Math.PI * 2) * reach });
    for (let i = 0; i < sides; i += 1) this.polygon([at(i, inner), at(i, r), at(i + 1, r), at(i + 1, inner)], z, up, colour, alpha);
  }

  build(): THREE.BufferGeometry | null {
    if (this.points.length === 0) return null;
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.points, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(this.normals, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(this.uvs, 2));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(this.colours, 4));
    return geometry;
  }
}

const WHITE = new THREE.Color(1, 1, 1);
const BLACK = new THREE.Color(0, 0, 0);
const INK = new THREE.Color(PALETTE.ink);
const EDGE = new THREE.Color(PALETTE.paperEdge);
const CREASE = new THREE.Color(PALETTE.crease);
const CREASE_STIFF = new THREE.Color(PALETTE.creaseStiff);
const STIFF = new THREE.Color(PALETTE.stiff);
const HELD = new THREE.Color(PALETTE.held);

export interface Showing {
  readonly sheet: Sheet;
  readonly lines: readonly CreaseLine[];
  /** The fold that is lifted or in the air. null: the whole sheet lies flat. */
  readonly fold: Fold | null;
  /** The crease under the pointer. */
  readonly held: CreaseLine | null;
}

/** A mesh of the flap: what it was when flat, to be rolled from. */
interface Bending { readonly geometry: THREE.BufferGeometry; readonly flat: Float32Array; readonly up: Float32Array; readonly places: Float32Array; readonly facing: Float32Array }

export class SheetView {
  readonly group = new THREE.Group();
  /** The top of the pile. */
  height = 0;
  private readonly still = new THREE.Group();
  private readonly flap = new THREE.Group();
  private readonly front: THREE.MeshStandardMaterial;
  private readonly back: THREE.MeshStandardMaterial;
  private readonly rim: THREE.MeshStandardMaterial;
  private readonly print: THREE.MeshStandardMaterial;
  private readonly shade: THREE.MeshBasicMaterial;
  private readonly flapShade: THREE.MeshBasicMaterial;
  private readonly built: THREE.BufferGeometry[] = [];
  private showing: Showing | null = null;
  private hinge: Hinge | null = null;
  private readonly bending: Bending[] = [];
  /** At low quality the kit draws no shadows, so the one under a flap in the air is drawn here. */
  private readonly cast: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private castFrom: Bending | null = null;

  constructor(private readonly kit: Kit) {
    const paper = paperTextures(kit);
    const sheet = (map: THREE.Texture, roughness: number) => new THREE.MeshStandardMaterial({
      // Thin paper lets a little of the lamp through, so the side in shade is never black.
      map, bumpMap: paper.relief, bumpScale: 0.8, roughness, emissiveMap: map, emissive: 0xffffff, emissiveIntensity: 0.12,
    });
    // Ink lies in the paper: it takes a little of its tooth, and is never one flat colour.
    const ink = grainTextures(kit, '#ffffff', 29, 10, 0.16);
    for (const texture of [ink.map, ink.bumpMap]) texture.repeat.set(0.7, 0.7);
    this.front = sheet(paper.front, 0.86);
    this.back = sheet(paper.back, 0.74);
    this.rim = new THREE.MeshStandardMaterial({ map: ink.map, bumpMap: ink.bumpMap, bumpScale: 0.4, vertexColors: true, roughness: 0.9, transparent: true, depthWrite: false });
    this.print = new THREE.MeshPhysicalMaterial({ map: ink.map, bumpMap: ink.bumpMap, bumpScale: 0.3, vertexColors: true, roughness: 1, specularIntensity: 0.12, transparent: true, depthWrite: false });
    this.shade = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false });
    this.flapShade = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false });
    this.cast = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3, depthFunc: THREE.LessDepth, side: THREE.DoubleSide }));
    this.cast.frustumCulled = false;
    this.cast.renderOrder = 6;
    this.cast.visible = false;
    this.group.add(this.still, this.flap, this.cast);
  }

  show(next: Showing): void {
    const last = this.showing;
    if (last && last.sheet === next.sheet && last.lines === next.lines && last.held === next.held && last.fold?.line === next.fold?.line && last.fold?.side === next.fold?.side) return;
    this.showing = next;
    this.clear();
    const { sheet, fold } = next;
    this.height = heightOf(sheet);
    if (!fold) {
      this.fill(this.still, sheet.pieces, next, this.shade, null);
      return;
    }
    const { still, moving, hinge } = split(sheet, fold);
    const { line, side } = fold;
    this.hinge = { at: pointOn(line, 0), out: { x: line.nx * side, y: line.ny * side }, run: { x: -line.ny, y: line.nx }, z: hinge * LAYER };
    this.fill(this.still, still, next, this.shade, null);
    this.fill(this.flap, moving, next, this.flapShade, this.hinge);
    if (next.held) this.markHeld(next.held);
    this.lift(0);
  }

  /** How far the flap has turned: 0 flat where it was, 1 flat on the other side. */
  lift(k: number): void {
    const { hinge } = this;
    if (!hinge) return;
    for (const one of this.bending) {
      roll(one.flat, one.up, one.places, one.facing, hinge, k);
      one.geometry.getAttribute('position').needsUpdate = true;
      one.geometry.getAttribute('normal').needsUpdate = true;
    }
    // Lying flat the flap has the drawn shade of the rest; off the table the lamp throws the real one.
    const off = Math.min(k, 1 - k);
    this.flapShade.opacity = Math.max(0, 1 - off * 40);
    this.cast.visible = this.kit.quality === 'low' && off > 0.01 && this.castFrom !== null;
    if (this.cast.visible && this.castFrom) {
      // Each corner goes on down the line from the lamp through it, to the top of the pile.
      const ground = this.height + 0.004;
      const { places } = this.castFrom;
      const fallen = this.cast.geometry.getAttribute('position');
      for (let i = 0; i < fallen.count; i += 1) {
        const far = (LAMP_AT.z - ground) / (LAMP_AT.z - Math.max(ground, places[i * 3 + 2]));
        fallen.setXYZ(i, LAMP_AT.x + (places[i * 3] - LAMP_AT.x) * far, LAMP_AT.y + (places[i * 3 + 1] - LAMP_AT.y) * far, ground);
      }
      fallen.needsUpdate = true;
      this.cast.material.opacity = Math.min(1, off * 8) * 0.32;
    }
  }

  /** The edges of the flap away from the hinge, where they come down: for the dust they raise. */
  landing(sheet: Sheet, fold: Fold): Array<[Vec, Vec]> {
    const { line, side } = fold;
    const over: Hinge = { at: pointOn(line, 0), out: { x: -line.nx * side, y: -line.ny * side }, run: { x: 0, y: 0 }, z: 0 };
    const out: Array<[Vec, Vec]> = [];
    const highest = sheet.pieces.reduce((most, piece) => Math.max(most, piece.layer), 0);
    for (const piece of sheet.pieces) {
      if (piece.layer !== highest) continue;
      const corners = outlineOnTable(piece);
      corners.forEach((p, i) => {
        const q = corners[(i + 1) % corners.length];
        if (piece.edges[i] !== 'seam' && Math.max(reach(over, p), reach(over, q)) > 0.05) out.push([p, q]);
      });
    }
    return out;
  }

  /** Takes down every mesh and frees what it was made of. */
  private clear(): void {
    this.still.clear();
    this.flap.clear();
    for (const geometry of this.built) geometry.dispose();
    this.built.length = 0;
    this.bending.length = 0;
    this.hinge = null;
    this.castFrom = null;
    this.cast.visible = false;
  }

  private put(group: THREE.Group, shape: Shape, material: THREE.Material, order: number, solid: boolean): void {
    const geometry = shape.build();
    if (!geometry) return;
    this.built.push(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.renderOrder = order;
    mesh.castShadow = solid;
    mesh.receiveShadow = material !== this.shade && material !== this.flapShade;
    group.add(mesh);
    if (group !== this.flap) return;
    mesh.frustumCulled = false;
    const places = new Float32Array(geometry.getAttribute('position').array);
    const facing = new Float32Array(geometry.getAttribute('normal').array);
    geometry.setAttribute('position', new THREE.BufferAttribute(places, 3).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute('normal', new THREE.BufferAttribute(facing, 3).setUsage(THREE.DynamicDrawUsage));
    const one: Bending = { geometry, flat: places.slice(), up: facing.slice(), places, facing };
    this.bending.push(one);
    if (material !== this.front || this.kit.quality !== 'low') return;
    this.castFrom = one;
    this.cast.geometry.dispose();
    this.cast.geometry = new THREE.BufferGeometry();
    this.cast.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(places.length), 3));
  }

  private fill(group: THREE.Group, pieces: readonly Piece[], showing: Showing, shadeMaterial: THREE.Material, hinge: Hinge | null): void {
    if (pieces.length === 0) return;
    const front = new Shape(hinge);
    const back = new Shape(hinge);
    const rim = new Shape(hinge);
    const shade = new Shape(null);
    let low = Infinity;
    let high = 0;
    for (const piece of pieces) {
      const z = piece.layer * LAYER;
      low = Math.min(low, z);
      high = Math.max(high, z + LAYER * 0.4);
      const faceDown = isFaceDown(piece.at);
      let corners = outlineOnTable(piece);
      let uvs = piece.outline.map((p) => ({ x: p.x / 6 + 0.5, y: p.y / 6 + 0.5 }));
      let edges = [...piece.edges];
      if (faceDown) {
        // Mirrored, the outline runs the other way: turn it round, and the edges with it.
        corners = corners.reverse();
        uvs = uvs.reverse();
        edges = edges.slice(0, -1).reverse().concat(edges[edges.length - 1]);
      }
      (faceDown ? back : front).polygon(corners, z + LAYER * 0.4, 1, WHITE, 1, uvs);
      (faceDown ? front : back).polygon(corners, z, -1, WHITE, 1, uvs);
      corners.forEach((p, i) => {
        if (edges[i] === 'seam') return;
        const q = corners[(i + 1) % corners.length];
        const length = Math.hypot(q.x - p.x, q.y - p.y) || 1;
        // The outside of an anticlockwise outline is on the right of each edge.
        const out = { x: (q.y - p.y) / length, y: -(q.x - p.x) / length };
        const inset = (v: Vec): Vec => ({ x: v.x - out.x * 0.02, y: v.y - out.y * 0.02 });
        const alpha = edges[i] === 'fold' ? 0.5 : 0.75;
        const strip = [p, q, inset(q), inset(p)];
        rim.polygon(strip, z + LAYER * 0.5, 1, EDGE, alpha);
        rim.polygon(strip, z - LAYER * 0.1, -1, EDGE, alpha);
        // Shade falls away from the lamp, down and to the right.
        const reach = SHADE * (0.55 + 0.45 * (out.x * 0.6 - out.y * 0.8));
        const wide = (v: Vec): Vec => ({ x: v.x + out.x * reach, y: v.y + out.y * reach });
        const under = z - LAYER * 0.35;
        const ends: Array<[Vec, number]> = [[p, 0.42], [wide(p), 0], [wide(q), 0], [p, 0.42], [wide(q), 0], [q, 0.42]];
        for (const [v, a] of ends) shade.add(v, under, 1, v, BLACK, a);
        const next = corners[(i + 2) % corners.length];
        const run = Math.hypot(next.x - q.x, next.y - q.y) || 1;
        const turn = { x: (next.y - q.y) / run, y: -(next.x - q.x) / run };
        const turnReach = SHADE * (0.55 + 0.45 * (turn.x * 0.6 - turn.y * 0.8));
        const corner: Array<[Vec, number]> = [[q, 0.42], [wide(q), 0], [{ x: q.x + turn.x * turnReach, y: q.y + turn.y * turnReach }, 0]];
        for (const [v, a] of corner) shade.add(v, under, 1, v, BLACK, a);
      });
    }
    const print = new Shape(hinge);
    const planes: Array<[number, number]> = [[high + LAYER * 0.3, 1], [low - LAYER * 0.3, -1]];
    this.printCreases(print, pieces, showing, planes);
    this.printDots(print, pieces, showing.sheet, planes);
    this.put(group, shade, shadeMaterial, 1, false);
    this.put(group, front, this.front, 0, true);
    this.put(group, back, this.back, 0, true);
    this.put(group, rim, this.rim, 2, false);
    this.put(group, print, this.print, 3, false);
  }

  /** The crease in hand runs along the edge where the flap lifts, so it is drawn by itself over both parts. */
  private markHeld(held: CreaseLine): void {
    const mark = new Shape(null);
    for (const part of held.creased) dotted(held.line, part, 0.042, (p) => mark.disc(p, 0.042, this.height + LAYER, 1, HELD, 1, 10));
    this.put(this.still, mark, this.print, 4, false);
  }

  private printCreases(print: Shape, pieces: readonly Piece[], showing: Showing, planes: ReadonlyArray<[number, number]>): void {
    const found = new Map<string, { line: Line; parts: Interval[] }>();
    for (const piece of pieces) {
      for (const [p, q] of creasesOn(showing.sheet, piece)) {
        const line = lineThrough(p, q);
        const key = lineKey(line);
        const entry = found.get(key) ?? { line, parts: [] };
        const s = along(line, p);
        const e = along(line, q);
        entry.parts.push({ from: Math.min(s, e), to: Math.max(s, e) });
        found.set(key, entry);
      }
    }
    for (const [key, { line, parts }] of found) {
      const state = showing.lines.find((one) => one.key === key);
      const foldable = state ? state.foldable : true;
      const r = foldable ? 0.03 : 0.022;
      const colour = foldable ? CREASE : CREASE_STIFF;
      for (const part of joined(parts)) {
        dotted(line, part, r, (p) => { for (const [z, up] of planes) print.disc(p, r, z, up, colour, 1, 8); });
      }
    }
    // Paper with no crease that stops the held line from folding: a solid bar across it.
    const { held } = showing;
    if (!held) return;
    for (const gap of held.stiff) {
      const bar = (w: number) => [pointOn(held.line, gap.from + 0.04, -w), pointOn(held.line, gap.from + 0.04, w), pointOn(held.line, gap.to - 0.04, w), pointOn(held.line, gap.to - 0.04, -w)];
      for (const [z, up] of planes) print.polygon(ccw(bar(0.035)), z + up * LAYER * 0.1, up, STIFF, 1);
    }
  }

  private printDots(print: Shape, pieces: readonly Piece[], sheet: Sheet, planes: ReadonlyArray<[number, number]>): void {
    for (const dot of sheet.dots) {
      const now = placeDot(pieces, dot);
      if (!now) continue;
      const covers = (piece: Piece, above: boolean) => (above ? piece.layer > now.layer : piece.layer < now.layer) && inside(outlineOnTable(piece), now.p);
      for (const [z, up] of planes) {
        const above = up > 0;
        const bare = now.inkUp === above && !pieces.some((piece) => covers(piece, above));
        if (bare) print.disc(now.p, DOT, z + up * LAYER * 0.2, up, INK, 1, 40);
        else {
          // Soaked through: a pale dot with a firm edge, so it is still a dot and not a shadow.
          print.disc(now.p, DOT, z + up * LAYER * 0.15, up, INK, 0.42, 40);
          print.ring(now.p, DOT, DOT * 0.86, z + up * LAYER * 0.2, up, INK, 0.7, 40);
        }
      }
    }
  }
}

/** How high the pile of a sheet is, lying flat. */
export function heightOf(sheet: Sheet): number {
  return (sheet.pieces.reduce((top, piece) => Math.max(top, piece.layer), 0) + 1) * LAYER;
}

/** Every dot sits at a whole step along its line, so dots on two layers fall on each other. */
function dotted(line: Line, part: Interval, r: number, each: (p: Vec) => void): void {
  for (let n = Math.ceil((part.from + r) / PITCH - 0.5); (n + 0.5) * PITCH < part.to - r; n += 1) each(pointOn(line, (n + 0.5) * PITCH));
}

/** The corners in anticlockwise order. */
function ccw(corners: Vec[]): Vec[] {
  let area = 0;
  corners.forEach((p, i) => { const q = corners[(i + 1) % corners.length]; area += p.x * q.y - p.y * q.x; });
  return area < 0 ? corners.reverse() : corners;
}
