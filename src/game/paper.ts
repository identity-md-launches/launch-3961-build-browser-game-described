// The sheet of paper and the one move there is: fold it flat along a crease.
//
// A sheet is a pile of flat pieces. Each piece remembers where it was on the
// uncut sheet and carries a placement that says where on the table it lies now
// and which face is up. A fold cuts every piece the line crosses and mirrors
// everything on one side of the line, in one go, however thick the pile is.
//
// The rule for a crease: the fold goes through every layer, so a line can be
// folded only where every layer it crosses is creased. A hole is no paper, so
// it never stands in the way.
import {
  EPS, STAY, along, clipSegment, distance, inside, isFaceDown, joined, lineKey, lineThrough, mirrored, mix, place, uncovered,
  type Interval, type Line, type Placement, type Vec,
} from './geometry';

/** What an edge of a piece is: the rim of the paper, a fold, or a seam in one flat stretch of it that is not drawn. */
export type Edge = 'rim' | 'fold' | 'seam';
export type Face = 'front' | 'back';
/** Which side of a line folds over: the one its normal points to (1) or the other (-1). */
export type Side = 1 | -1;

export interface Piece {
  /** The outline on the flat sheet, anticlockwise. */
  readonly outline: readonly Vec[];
  /** What the edge from each corner to the next one is. */
  readonly edges: readonly Edge[];
  readonly at: Placement;
  /** 0 lies on the table; a higher number lies on top. */
  readonly layer: number;
}

/** A dot of ink, and the face it is printed on. */
export interface Dot { readonly x: number; readonly y: number; readonly face: Face }
export interface Crease { readonly from: Vec; readonly to: Vec }

export interface Sheet {
  readonly pieces: readonly Piece[];
  readonly creases: readonly Crease[];
  readonly dots: readonly Dot[];
}

export interface Fold { readonly line: Line; readonly side: Side }

/** A line on the table with at least one printed crease on it. */
export interface CreaseLine {
  readonly key: string;
  readonly line: Line;
  /** Where the creases are. */
  readonly creased: readonly Interval[];
  /** Where a layer without a crease crosses the line. Empty when the paper can be folded here. */
  readonly stiff: readonly Interval[];
  /** From the first paper on the line to the last. */
  readonly span: Interval;
  readonly foldable: boolean;
}

export interface SheetPlan {
  /** The sheet is this many squares wide and tall. Everything below is measured in squares from its bottom left corner. */
  readonly size: number;
  readonly creases: ReadonlyArray<readonly [number, number, number, number]>;
  readonly dots: ReadonlyArray<{ readonly x: number; readonly y: number; readonly face?: Face }>;
  /** Squares cut out of the sheet, by column and row. */
  readonly holes?: ReadonlyArray<readonly [number, number]>;
}

/** The flat sheet a plan describes, centred on the middle of the table. */
export function layFlat(plan: SheetPlan): Sheet {
  const half = plan.size / 2;
  const at = (x: number, y: number): Vec => ({ x: x - half, y: y - half });
  const pieces: Piece[] = [];
  const holes = plan.holes ?? [];
  if (holes.length === 0) {
    pieces.push({ outline: [at(0, 0), at(plan.size, 0), at(plan.size, plan.size), at(0, plan.size)], edges: ['rim', 'rim', 'rim', 'rim'], at: STAY, layer: 0 });
  } else {
    const paper = (i: number, j: number) => i >= 0 && j >= 0 && i < plan.size && j < plan.size && !holes.some(([x, y]) => x === i && y === j);
    const edge = (i: number, j: number): Edge => (paper(i, j) ? 'seam' : 'rim');
    for (let j = 0; j < plan.size; j += 1) {
      for (let i = 0; i < plan.size; i += 1) {
        if (!paper(i, j)) continue;
        pieces.push({
          outline: [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)],
          edges: [edge(i, j - 1), edge(i + 1, j), edge(i, j + 1), edge(i - 1, j)],
          at: STAY, layer: 0,
        });
      }
    }
  }
  return {
    pieces,
    creases: plan.creases.map(([x0, y0, x1, y1]) => ({ from: at(x0, y0), to: at(x1, y1) })),
    dots: plan.dots.map((dot) => ({ ...at(dot.x, dot.y), face: dot.face ?? 'front' })),
  };
}

export function outlineOnTable(piece: Piece): Vec[] {
  return piece.outline.map((p) => place(piece.at, p));
}

/** The part of a piece on one side of a line, or null. Both parts keep their place: nothing moves yet. */
function cut(piece: Piece, line: Line, side: Side): Piece | null {
  const count = piece.outline.length;
  const off = outlineOnTable(piece).map((p) => distance(line, p) * side);
  if (off.every((n) => n < EPS)) return null;
  const outline: Vec[] = [];
  const edges: Edge[] = [];
  for (let i = 0; i < count; i += 1) {
    const j = (i + 1) % count;
    const here = off[i];
    const next = off[j];
    const onLine = Math.abs(here) < EPS && Math.abs(next) < EPS;
    if (here > -EPS) {
      outline.push(piece.outline[i]);
      // Leaving through this corner: the next edge of the cut piece runs along the line.
      if (here < EPS && next < -EPS) edges.push('fold');
      else edges.push(onLine && piece.edges[i] === 'seam' ? 'fold' : piece.edges[i]);
    }
    if ((here > EPS && next < -EPS) || (here < -EPS && next > EPS)) {
      outline.push(mix(piece.outline[i], piece.outline[j], here / (here - next)));
      edges.push(here > 0 ? 'fold' : piece.edges[i]);
    }
  }
  return outline.length < 3 ? null : { outline, edges, at: piece.at, layer: piece.layer };
}

function topLayer(pieces: readonly Piece[]): number {
  return pieces.reduce((top, piece) => Math.max(top, piece.layer), 0);
}

/** The sheet cut along a fold, before anything moves: what stays, what turns over, and the height it turns about, in layers. */
export function split(sheet: Sheet, fold: Fold): { still: Piece[]; moving: Piece[]; hinge: number } {
  const still: Piece[] = [];
  const moving: Piece[] = [];
  const other: Side = fold.side === 1 ? -1 : 1;
  for (const piece of sheet.pieces) {
    const goes = cut(piece, fold.line, fold.side);
    const stays = cut(piece, fold.line, other);
    if (goes) moving.push(goes);
    if (stays) still.push(stays);
  }
  return { still, moving, hinge: (topLayer(still) + topLayer(moving) + 1) / 2 };
}

/** The sheet after a fold. The side that turns over lands face about, on top of everything, its layers in reverse. */
export function foldSheet(sheet: Sheet, fold: Fold): Sheet {
  const { still, moving, hinge } = split(sheet, fold);
  const turned = moving.map((piece) => ({ ...piece, at: mirrored(piece.at, fold.line), layer: Math.round(hinge * 2) - piece.layer }));
  return { ...sheet, pieces: [...still, ...turned] };
}

/** The creases on one piece, where they lie on the table. A crease already folded is an edge now, and is left out. */
export function creasesOn(sheet: Sheet, piece: Piece): Array<[Vec, Vec]> {
  const out: Array<[Vec, Vec]> = [];
  for (const crease of sheet.creases) {
    const part = clipSegment(piece.outline, crease.from, crease.to);
    if (!part) continue;
    const line = lineThrough(part[0], part[1]);
    const used = piece.outline.some((p, i) => piece.edges[i] !== 'seam' && Math.abs(distance(line, p)) < EPS
      && Math.abs(distance(line, piece.outline[(i + 1) % piece.outline.length])) < EPS);
    if (!used) out.push([place(piece.at, part[0]), place(piece.at, part[1])]);
  }
  return out;
}

/** Where paper crosses the line: through the middle of a piece, or across a seam. */
function crossing(piece: Piece, line: Line): Interval | null {
  const corners = outlineOnTable(piece);
  const off = corners.map((p) => distance(line, p));
  const hits: number[] = [];
  let seam = false;
  for (let i = 0; i < corners.length; i += 1) {
    const j = (i + 1) % corners.length;
    if (Math.abs(off[i]) < EPS) hits.push(along(line, corners[i]));
    if (Math.abs(off[i]) < EPS && Math.abs(off[j]) < EPS && piece.edges[i] === 'seam') seam = true;
    if ((off[i] > EPS && off[j] < -EPS) || (off[i] < -EPS && off[j] > EPS)) hits.push(along(line, mix(corners[i], corners[j], off[i] / (off[i] - off[j]))));
  }
  const through = off.some((n) => n > EPS) && off.some((n) => n < -EPS);
  if ((!through && !seam) || hits.length < 2) return null;
  return { from: Math.min(...hits), to: Math.max(...hits) };
}

/** Every line on the table that has a crease on it now, and whether the paper can be folded there. */
export function creaseLines(sheet: Sheet): CreaseLine[] {
  const found = new Map<string, { line: Line; parts: Interval[] }>();
  const perPiece: Array<Map<string, Interval[]>> = [];
  for (const piece of sheet.pieces) {
    const mine = new Map<string, Interval[]>();
    for (const [p, q] of creasesOn(sheet, piece)) {
      const line = lineThrough(p, q);
      const key = lineKey(line);
      const s = along(line, p);
      const e = along(line, q);
      const part: Interval = { from: Math.min(s, e), to: Math.max(s, e) };
      const entry = found.get(key) ?? { line, parts: [] };
      entry.parts.push(part);
      found.set(key, entry);
      mine.set(key, [...(mine.get(key) ?? []), part]);
    }
    perPiece.push(mine);
  }
  const out: CreaseLine[] = [];
  for (const [key, { line, parts }] of found) {
    const stiff: Interval[] = [];
    const paper: Interval[] = [];
    sheet.pieces.forEach((piece, i) => {
      const across = crossing(piece, line);
      if (!across) return;
      paper.push(across);
      stiff.push(...uncovered(across, joined(perPiece[i].get(key) ?? [])));
    });
    if (paper.length === 0) continue;
    const reach = joined(paper);
    out.push({
      key, line, creased: joined(parts), stiff: joined(stiff),
      span: { from: reach[0].from, to: reach[reach.length - 1].to },
      foldable: stiff.length === 0,
    });
  }
  return out;
}

/** Where a dot is now, on which layer, and whether its ink is on the upper face. */
export interface DotPlace { readonly p: Vec; readonly layer: number; readonly inkUp: boolean }

export function placeDot(pieces: readonly Piece[], dot: Dot): DotPlace | null {
  for (const piece of pieces) {
    if (inside(piece.outline, dot)) return { p: place(piece.at, dot), layer: piece.layer, inkUp: (dot.face === 'front') !== isFaceDown(piece.at) };
  }
  return null;
}

/** Where a dot is against the stamp: off it, on it with its ink face down, or on it ink up, which is the only way it counts. */
export type OnStamp = 'off' | 'down' | 'up';

/** How each dot sits against the stamp, in the order they are listed. */
export function dotsOnStamp(sheet: Sheet, stamp: Vec): OnStamp[] {
  return sheet.dots.map((dot) => {
    const now = placeDot(sheet.pieces, dot);
    if (now === null || Math.hypot(now.p.x - stamp.x, now.p.y - stamp.y) >= 0.01) return 'off';
    return now.inkUp ? 'up' : 'down';
  });
}

/** The room the paper takes up on the table. */
export function extent(sheet: Sheet): { left: number; right: number; bottom: number; top: number } {
  const out = { left: Infinity, right: -Infinity, bottom: Infinity, top: -Infinity };
  for (const piece of sheet.pieces) {
    for (const p of outlineOnTable(piece)) {
      out.left = Math.min(out.left, p.x);
      out.right = Math.max(out.right, p.x);
      out.bottom = Math.min(out.bottom, p.y);
      out.top = Math.max(out.top, p.y);
    }
  }
  return out;
}
