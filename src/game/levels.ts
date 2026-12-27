// The sheets, in the order they are played. Everything is measured in squares
// from the bottom left corner of the flat sheet; the middle of a square is at .5.
//
// Each sheet is made by hand. The comment above it gives one shortest solution,
// fold by fold, checked by a breadth-first search over every fold. "x=2, left over"
// folds the line x = 2 on the desk, turning everything left of it over to the right.
// Lines are measured on the desk in the squares of the flat sheet, so once paper is
// folded out past an edge a line can be at x=0 or below.
// A dot counts when it lies on the stamp with its ink face up: a dot printed on
// the back (face: 'back') has to be turned over an odd number of times.
//
// What each sheet brings in:
//   1  a fold turns one side over; the stamp stays put
//   2  a fold goes through every layer, so every layer needs a crease there
//   3  more dots than folds: one fold has to carry two dots at once
//   4  a bigger sheet, and a fold that has to be made from the far side
//   5  a slanted crease among the straight ones, and three dots
//   6  NEW PIECE: holes. No paper means no crease is needed there
//   7  NEW RULE: printed on both sides. A back dot must be turned an odd number of times
//   8  holes on a bigger sheet: creases broken by the holes
//   9  the same windows printed on both sides, with the stamp moved to the middle
//  10  everything at once: holes, broken creases and both faces
import type { Vec } from './geometry';
import type { Fold, SheetPlan } from './paper';

export interface Level extends SheetPlan {
  readonly name: string;
  /** Where the red stamp is on the table. It stays put while the paper moves over it. */
  readonly stamp: readonly [number, number];
  /** The fewest folds that solve it, found by trying every fold (test kept out of the build). */
  readonly best: number;
  /** Said as the sheet arrives, when it brings something new. */
  readonly news?: string;
  /** Said once, when the player has made the first fold on this sheet. */
  readonly hint: string;
}

export const LEVELS: readonly Level[] = [
  // 1. Corner to corner. Fewest 2: x=2, left over; y=2, top over.
  {
    name: 'Corner to corner',
    size: 4,
    creases: [[2, 0, 2, 4], [0, 2, 4, 2]],
    dots: [{ x: 0.5, y: 3.5 }],
    stamp: [3.5, 0.5],
    best: 2,
    hint: 'The side you point at turns over. The stamp stays where it is.',
  },
  // 2. First things first. Fewest 3: x=1, left over; x=2, left over; y=3, bottom over.
  // (x=1 must come before x=2: the strip left of x=1 has no crease at x=2 until it lies on its mirror.)
  {
    name: 'First things first',
    size: 4,
    creases: [[1, 0, 1, 4], [2, 0, 2, 4], [0, 3, 4, 3]],
    dots: [{ x: 0.5, y: 3.5 }, { x: 1.5, y: 2.5 }],
    stamp: [2.5, 3.5],
    best: 3,
    hint: 'A fold goes through every layer, so each layer needs a crease there. Order matters.',
  },
  // 3. Three to one. Fewest 3: x=2, left over; x=3, right over; y=1, bottom over.
  {
    name: 'Three to one',
    size: 4,
    creases: [[1, 0, 1, 4], [2, 0, 2, 4], [3, 0, 3, 4], [0, 1, 4, 1], [0, 3, 4, 3]],
    dots: [{ x: 0.5, y: 1.5 }, { x: 1.5, y: 0.5 }, { x: 3.5, y: 0.5 }],
    stamp: [2.5, 1.5],
    best: 3,
    hint: 'Three dots, three folds. Make each fold carry as much as it can.',
  },
  // 4. The long way round. Fewest 4: x=1, right over; y=3, top over; x=0, left over; x=2, left over.
  {
    name: 'The long way round',
    size: 5,
    creases: [[1, 0, 1, 5], [2, 0, 2, 5], [4, 0, 4, 5], [0, 1, 5, 1], [0, 3, 5, 3]],
    dots: [{ x: 3.5, y: 3.5 }, { x: 4.5, y: 2.5 }],
    stamp: [2.5, 2.5],
    best: 4,
    hint: 'Folding the stamp side over can be the way to bring a dot back to it.',
  },
  // 5. On the slant. Fewest 4: x=1, left over; y=2, top over; x=3, left over; y=0, bottom over.
  {
    name: 'On the slant',
    size: 5,
    creases: [[0, 0, 5, 5], [1, 0, 1, 5], [0, 2, 5, 2], [3, 0, 3, 5], [0, 4, 5, 4]],
    dots: [{ x: 0.5, y: 0.5 }, { x: 0.5, y: 4.5 }, { x: 1.5, y: 3.5 }],
    stamp: [4.5, 0.5],
    best: 4,
    news: 'A slanted crease joins the straight ones. Folded, it turns a row into a column.',
    hint: 'The slanted crease swaps left and right for top and bottom.',
  },
  // 6. Windows. Fewest 4: x=4, left over; y=2, bottom over; x=5, right over; x=3, right over.
  // (The last fold is on x=3, which runs along the rim of both holes: no crease is needed beside them.)
  {
    name: 'Windows',
    size: 5,
    holes: [[2, 1], [2, 3]],
    creases: [[1, 0, 1, 5], [0, 2, 5, 2], [0, 3, 5, 3], [3, 0, 3, 1], [3, 2, 3, 3], [3, 4, 3, 5], [2, 0, 2, 1], [2, 4, 2, 5], [4, 0, 4, 5]],
    dots: [{ x: 3.5, y: 2.5 }, { x: 4.5, y: 1.5 }],
    stamp: [1.5, 2.5],
    best: 4,
    news: 'New: holes. Where there is no paper, a fold needs no crease.',
    hint: 'A crease broken by a hole still folds: the gap is no paper at all.',
  },
  // 7. Both sides. Fewest 4: x=1, right over; y=3, top over; x=0, left over; x=2, left over.
  {
    name: 'Both sides',
    size: 6,
    creases: [[1, 0, 1, 6], [2, 0, 2, 6], [4, 0, 4, 6], [0, 1, 6, 1], [0, 3, 6, 3], [0, 4, 6, 4]],
    dots: [{ x: 3.5, y: 2.5, face: 'back' }, { x: 3.5, y: 3.5 }, { x: 4.5, y: 2.5 }],
    stamp: [2.5, 2.5],
    best: 4,
    news: 'New: printed on both sides. A faint dot is on the back: turn it over to show its ink.',
    hint: 'Every dot must lie on the stamp ink up. A back dot needs an odd number of turns.',
  },
  // 8. Cross windows. Fewest 5: x=1, right over; y=2, top over; x=0, left over; y=0, bottom over; x=2, right over.
  {
    name: 'Cross windows',
    size: 6,
    holes: [[2, 2], [3, 3]],
    creases: [[1, 0, 1, 6], [2, 0, 2, 2], [2, 3, 2, 6], [4, 0, 4, 3], [4, 4, 4, 6], [0, 2, 6, 2], [0, 4, 6, 4], [0, 5, 6, 5]],
    dots: [{ x: 0.5, y: 5.5 }, { x: 5.5, y: 2.5 }],
    stamp: [0.5, 1.5],
    best: 5,
    hint: 'Each piece of a broken crease folds once the hole lines up with the gap.',
  },
  // 9. Into the middle. Fewest 5: x=1, right over; y=2, top over; x=0, left over; y=0, bottom over; x=2, left over.
  {
    name: 'Into the middle',
    size: 6,
    holes: [[2, 2], [3, 3]],
    creases: [[1, 0, 1, 6], [2, 0, 2, 2], [2, 3, 2, 6], [4, 0, 4, 3], [4, 4, 4, 6], [0, 2, 6, 2], [0, 4, 6, 4], [0, 5, 6, 5]],
    dots: [{ x: 0.5, y: 1.5, face: 'back' }, { x: 0.5, y: 2.5 }, { x: 5.5, y: 5.5 }],
    stamp: [3.5, 1.5],
    best: 5,
    hint: 'The same windows, a new stamp, and a dot on the back. Count the turns each dot makes.',
  },
  // 10. The last sheet. Fewest 6: y=1, top over; x=2, right over; x=1, left over; y=0, bottom over; x=3, left over; y=2, top over.
  {
    name: 'The last sheet',
    size: 6,
    holes: [[3, 2], [2, 3]],
    creases: [[1, 0, 1, 6], [2, 0, 2, 3], [2, 4, 2, 6], [3, 0, 3, 2], [3, 3, 3, 6], [5, 0, 5, 6], [0, 1, 6, 1], [0, 2, 3, 2], [4, 2, 6, 2], [0, 4, 6, 4]],
    dots: [{ x: 0.5, y: 0.5 }, { x: 0.5, y: 5.5, face: 'back' }, { x: 2.5, y: 0.5 }],
    stamp: [4.5, 0.5],
    best: 6,
    hint: 'Holes, broken creases and both faces. Plan from the stamp backwards.',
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
