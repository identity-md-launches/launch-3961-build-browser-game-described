// The sheets, in the order they are played. Everything is measured in squares
// from the bottom left corner of the flat sheet; the middle of a square is at .5.
import type { Vec } from './geometry';
import type { Fold, SheetPlan } from './paper';

export interface Level extends SheetPlan {
  readonly name: string;
  /** Where the red stamp is on the table. It stays put while the paper moves over it. */
  readonly stamp: readonly [number, number];
  /** The fewest folds that solve it, found by trying every fold. */
  readonly best: number;
  /** Said once, when the player has made the first fold on this sheet. */
  readonly hint: string;
}

export const LEVELS: readonly Level[] = [
  {
    name: 'Corner to corner',
    size: 4,
    creases: [[2, 0, 2, 4], [0, 2, 4, 2]],
    dots: [{ x: 0.5, y: 3.5 }],
    stamp: [3.5, 0.5],
    best: 2,
    hint: 'The side you point at turns over. The stamp stays where it is.',
  },
  {
    name: 'First things first',
    size: 4,
    creases: [[1, 0, 1, 4], [2, 0, 2, 4], [0, 3, 4, 3]],
    dots: [{ x: 0.5, y: 3.5 }, { x: 1.5, y: 2.5 }],
    stamp: [2.5, 3.5],
    best: 3,
    hint: 'A fold goes through every layer, so each layer needs a crease there. Order matters.',
  },
];

/** The sheet that folds itself behind the title: two folds bring both dots to the stamp. */
export const TITLE_SHEET: SheetPlan = {
  size: 4,
  creases: [[0, 4, 4, 0], [0, 0, 4, 4]],
  dots: [{ x: 0.9, y: 2 }, { x: 2, y: 3.1 }],
};
export const TITLE_STAMP: Vec = { x: 1.1, y: 0 };
const DIAGONAL = Math.SQRT1_2;
export const TITLE_FOLDS: readonly Fold[] = [
  { line: { nx: DIAGONAL, ny: DIAGONAL, d: 0 }, side: -1 },
  { line: { nx: DIAGONAL, ny: -DIAGONAL, d: 0 }, side: -1 },
];

export function stampOf(level: Level): Vec {
  return { x: level.stamp[0] - level.size / 2, y: level.stamp[1] - level.size / 2 };
}
