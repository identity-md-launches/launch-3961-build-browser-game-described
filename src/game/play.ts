// One level being played: the sheet as it lies, the folds made so far, and the
// turns still to be shown. Nothing here draws or makes a sound.
import { creaseLines, dotsOnStamp, foldSheet, layFlat, type CreaseLine, type Fold, type Sheet } from './paper';
import { stampOf, type Level } from './levels';

interface Move { readonly fold: Fold; readonly before: Sheet; readonly after: Sheet }

/** One flap turning over, or turning back. */
export interface Turn { readonly fold: Fold; readonly flat: Sheet; readonly back: boolean; readonly seconds: number }

const FOLD_SECONDS = 0.46;
const UNFOLD_SECONDS = 0.32;
const QUICK_SECONDS = 0.13;

export class Play {
  sheet: Sheet;
  lines: CreaseLine[];
  /** Turns waiting to be shown, in order. The sheet above is already as it will be after the last of them. */
  readonly turns: Turn[] = [];
  private moves: Move[] = [];
  /** The folds a restart took away, so undo can bring them back. */
  private shelved: Move[] = [];

  constructor(readonly level: Level) {
    this.sheet = layFlat(level);
    this.lines = creaseLines(this.sheet);
  }

  get folds(): number { return this.moves.length; }
  /** Dots on the stamp ink up: the ones that count. */
  get onStamp(): number { return dotsOnStamp(this.sheet, stampOf(this.level)).filter((one) => one === 'up').length; }
  /** Dots on the stamp with their ink face down, which do not count yet. */
  get faceDown(): number { return dotsOnStamp(this.sheet, stampOf(this.level)).filter((one) => one === 'down').length; }
  get solved(): boolean { return this.onStamp === this.sheet.dots.length; }
  get canUndo(): boolean { return this.moves.length > 0 || this.shelved.length > 0; }

  fold(fold: Fold): void {
    const move: Move = { fold, before: this.sheet, after: foldSheet(this.sheet, fold) };
    this.moves.push(move);
    this.shelved = [];
    this.turns.push({ fold, flat: move.before, back: false, seconds: FOLD_SECONDS });
    this.lie(move.after);
  }

  /** Takes back the last fold. Straight after a restart, brings back the folds the restart took away. */
  undo(): boolean {
    const move = this.moves.pop();
    if (move) {
      this.turns.push({ fold: move.fold, flat: move.before, back: true, seconds: UNFOLD_SECONDS });
      this.lie(move.before);
      return true;
    }
    if (this.shelved.length === 0) return false;
    this.moves = this.shelved;
    this.shelved = [];
    for (const one of this.moves) this.turns.push({ fold: one.fold, flat: one.before, back: false, seconds: QUICK_SECONDS });
    this.lie(this.moves[this.moves.length - 1].after);
    return true;
  }

  /** Lays the sheet flat again. */
  restart(): boolean {
    if (this.moves.length === 0) return false;
    this.shelved = this.moves;
    this.moves = [];
    for (const one of [...this.shelved].reverse()) this.turns.push({ fold: one.fold, flat: one.before, back: true, seconds: QUICK_SECONDS });
    this.lie(this.shelved[0].before);
    return true;
  }

  private lie(sheet: Sheet): void {
    this.sheet = sheet;
    this.lines = creaseLines(sheet);
  }
}
