// Crease: fold a sheet of paper flat, seen from straight above, until every ink
// dot lies on the red stamp. This file runs the levels one after another and
// joins the parts: the paper (paper.ts, play.ts), how it is drawn (sheetview.ts,
// table.ts, framing.ts), the pointer (pointer.ts, overlay.ts) and the sound.
import type { Action, Game, GameDefinition, InputState, Kit, RunSnapshot } from '../platform/kit/types';
import { Framing, type Box, type Window2D } from './framing';
import { LEVELS, TITLE_FOLDS, TITLE_SHEET, TITLE_STAMP, stampOf } from './levels';
import { Overlay } from './overlay';
import { creaseLines, extent, foldSheet, layFlat, type CreaseLine, type Fold, type Sheet } from './paper';
import { PALETTE } from './palette';
import { Play } from './play';
import { Pointer } from './pointer';
import { SheetView } from './sheetview';
import { Sound } from './audio';
import { Table } from './table';

type Stage = 'arriving' | 'playing' | 'stamped' | 'leaving';

const ARRIVE = 0.5;
const LEAVE = 0.4;
const STAMPED = 2.1;
/** How far off the desk a new sheet comes from. */
const AWAY = 9;
/** How far the flap in hand is lifted, as a share of a full turn. */
const LIFT_HELD = 0.035;
const LIFT_PRESSED = 0.09;
/** How long a sheet shakes when the crease in hand will not fold. */
const NUDGE = 0.28;

/** A press longer than this, with the pointer moved further than that, was a drag and not a click. */
const CLICK_SECONDS = 0.3;
const DRAG_PIXELS = 24;

const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

const HOW: Record<InputState['device'], string> = {
  keyboard: 'Point at one side of a dotted crease, then click to fold it. Or use the arrow keys and F.',
  touch: 'Drag to point at one side of a dotted crease, then tap Fold.',
  gamepad: 'Use a stick to point at one side of a dotted crease, then pull the right trigger.',
};

class Crease implements Game {
  readonly scene;
  readonly camera;
  private readonly table: Table;
  private readonly paper: SheetView;
  private readonly framing = new Framing();
  private readonly pointer = new Pointer();
  private readonly overlay: Overlay;
  private readonly sound: Sound;

  private index = 0;
  private play = new Play(LEVELS[0]);
  private stage: Stage = 'arriving';
  private clock = 0;
  private turnClock = 0;
  private lift = 0;
  private lastHold: Pointer['hold'] = null;
  private pressing = false;
  private pressedFor = 0;
  private waiting: Action | null = null;
  private finished = false;
  private solved = 0;
  private score = 0;
  private folds = 0;
  private undos = 0;
  private restarts = 0;
  private over = 0;
  private hinted = false;
  private told: InputState['device'] | null = null;
  private shownOnStamp = 0;
  /** Time left on the shake of a fold that would not go. */
  private nudge = 0;

  private demoClock = 0;
  private readonly demo: ReadonlyArray<{ sheet: Sheet; lines: CreaseLine[]; fold: Fold | null }>;

  constructor(private readonly kit: Kit) {
    this.table = new Table(kit);
    this.paper = new SheetView(kit);
    this.overlay = new Overlay(kit);
    this.sound = new Sound(kit);
    this.scene = this.table.scene;
    this.camera = this.framing.camera;
    this.scene.add(this.paper.group);
    let sheet = layFlat(TITLE_SHEET);
    const demo: Array<{ sheet: Sheet; lines: CreaseLine[]; fold: Fold | null }> = [];
    for (const fold of TITLE_FOLDS) {
      demo.push({ sheet, lines: creaseLines(sheet), fold });
      sheet = foldSheet(sheet, fold);
    }
    demo.push({ sheet, lines: creaseLines(sheet), fold: null });
    this.demo = demo;
  }

  start(): void {
    this.table.setQuality();
    this.finished = false;
    this.solved = 0;
    this.score = 0;
    this.folds = 0;
    this.undos = 0;
    this.restarts = 0;
    this.over = 0;
    this.told = null;
    this.framing.jump();
    this.lay(0);
  }

  private lay(index: number): void {
    this.index = index;
    const level = LEVELS[index];
    this.play = new Play(level);
    this.stage = 'arriving';
    this.clock = 0;
    this.turnClock = 0;
    this.lift = 0;
    this.pressing = false;
    this.waiting = null;
    this.hinted = false;
    this.shownOnStamp = 0;
    this.pointer.reset({ x: 0.35, y: -level.size / 4 });
    this.table.alignTo(level.size);
    this.table.setStamp(stampOf(level));
    const dots = level.dots.length === 1 ? 'the dot' : `${level.dots.length} dots`;
    this.kit.hud.objective(`Sheet ${index + 1} of ${LEVELS.length}: ${dots} onto the stamp, ink up`);
    if (index > 0) this.kit.hud.say(`${level.name}. ${level.news ?? `It can be done in ${level.best} folds.`}`, level.news ? 9 : 4);
    this.nudge = 0;
    this.sound.sheet();
  }

  update(dt: number, input: InputState): void {
    this.sound.update(dt);
    this.clock += dt;
    if (this.stage === 'arriving' && this.clock >= (this.kit.reducedMotion ? 0 : ARRIVE)) { this.stage = 'playing'; this.clock = 0; }
    if (this.stage === 'playing') this.playing(dt, input);
    else this.waiting = null;
    if (this.stage === 'stamped') {
      const skip = input.pressed('primary') && this.clock > 0.6;
      if (this.clock > STAMPED || skip) this.next();
    }
    if (this.stage === 'leaving' && this.clock >= (this.kit.reducedMotion ? 0 : LEAVE)) this.lay(this.index + 1);

    this.frame(dt);
    this.show(dt);
    this.readouts();
    if (this.stage === 'playing' && this.play.turns.length === 0) this.overlay.draw(this.framing, this.pointer, this.pressing);
    else this.overlay.clear();
  }

  private playing(dt: number, input: InputState): void {
    const { play, pointer } = this;
    if (this.told !== input.device && this.index === 0 && this.folds === 0) {
      this.told = input.device;
      this.kit.hud.say(HOW[input.device], 600);
    }
    const before = pointer.hold;
    pointer.update(dt, input, play.lines, this.framing.box, this.framing.scale);
    if (play.turns.length === 0 && pointer.hold && pointer.hold !== before && pointer.hold.crease.key !== before?.crease.key) this.sound.touch();

    if (input.pressed('primary')) { this.pressing = true; this.pressedFor = 0; pointer.dragged = 0; }
    this.pressedFor += dt;
    // A press counts when it is let go. Where the browser will not capture the mouse, holding the button
    // and dragging moves the pointer, and that must not fold the paper. A quick click always counts.
    if (this.pressing && !input.held('primary')) {
      this.pressing = false;
      if (pointer.dragged < DRAG_PIXELS || this.pressedFor < CLICK_SECONDS) this.waiting = 'primary';
    }
    if (input.pressed('secondary')) this.waiting = 'secondary';
    if (input.pressed('use')) this.waiting = 'use';

    if (play.turns.length > 0) { this.turning(dt); return; }
    const action = this.waiting;
    this.waiting = null;
    if (action === 'primary') this.foldHere();
    else if (action === 'secondary') {
      if (play.undo()) this.undos += 1; else this.kit.hud.say('The sheet is flat. There is no fold to undo.', 3);
    } else if (action === 'use') {
      if (play.restart()) { this.restarts += 1; this.kit.hud.say('Sheet laid flat. Undo brings your folds back.', 4); }
      else this.kit.hud.say('The sheet is already flat.', 3);
    }
    if (play.turns.length > 0) this.beginTurn();
  }

  private foldHere(): void {
    const fold = this.pointer.fold();
    if (!fold) {
      this.sound.stiff();
      this.nudge = NUDGE;
      this.kit.hud.say(this.pointer.hold
        ? 'A layer here has no crease, so this line will not fold yet.'
        : 'Point closer to a dotted crease to fold it.', 4);
      return;
    }
    this.folds += 1;
    this.play.fold(fold);
    if (!this.hinted) {
      this.hinted = true;
      this.kit.hud.say(LEVELS[this.index].hint, 9);
    }
  }

  private beginTurn(): void {
    const turn = this.play.turns[0];
    // A flap that was already lifted in the hand carries on from there.
    this.turnClock = turn.back ? 0 : clamp01(this.lift) * turn.seconds;
    this.sound.turn(turn.seconds, turn.back);
  }

  private turning(dt: number): void {
    const { turns } = this.play;
    this.turnClock += this.kit.reducedMotion ? 10 : dt;
    if (this.turnClock < turns[0].seconds) return;
    const done = turns.shift();
    this.lift = 0;
    if (turns.length > 0) { this.beginTurn(); this.turnClock = 0; return; }
    if (done) this.sound.land(this.play.sheet.pieces.length);
    const count = this.play.onStamp;
    if (count > this.shownOnStamp) { this.sound.dot(count); this.table.flash(0.7); }
    this.shownOnStamp = count;
    if (this.play.solved) { this.stampIt(); return; }
    const down = this.play.faceDown;
    if (down > 0 && done && !done.back) {
      this.kit.hud.say(down === 1
        ? 'A dot is on the stamp with its ink face down. Turn it over to count it.'
        : `${down} dots are on the stamp with their ink face down. Turn them over to count them.`, 5);
    }
  }

  private stampIt(): void {
    const { play } = this;
    const extra = Math.max(0, play.folds - play.level.best);
    this.stage = 'stamped';
    this.clock = 0;
    this.pressing = false;
    this.solved += 1;
    this.over += extra;
    this.score += Math.max(400, 1000 - extra * 100);
    this.sound.solved();
    this.table.flash(1.4);
    this.kit.hud.say(extra === 0
      ? `Stamped in ${play.folds} folds, the fewest there are.`
      : `Stamped in ${play.folds} folds. It can be done in ${play.level.best}.`, STAMPED + 0.4);
  }

  private next(): void {
    if (this.index + 1 < LEVELS.length) {
      this.stage = 'leaving';
      this.clock = 0;
      return;
    }
    if (this.finished) return;
    this.finished = true;
    this.overlay.clear();
    this.kit.end({
      won: true,
      title: 'Every sheet stamped',
      reason: this.over === 0
        ? 'You brought every dot to the stamp in the fewest folds there are.'
        : 'You brought every dot to the stamp. Fewer folds on a sheet score more.',
      results: [
        { label: 'Sheets stamped', value: `${this.solved} of ${LEVELS.length}` },
        { label: 'Folds over the fewest', value: String(this.over) },
        { label: 'Folds made', value: String(this.folds) },
        { label: 'Folds undone', value: String(this.undos) },
        { label: 'Restarts', value: String(this.restarts) },
      ],
    });
  }

  /** Aims the camera: the flat sheet with room round it, and more when folded paper reaches further out. */
  private frame(dt: number): void {
    const layout = this.kit.hud.layout();
    const half = this.play.level.size / 2 + 0.55;
    const paper = extent(this.play.sheet);
    const box: Box = {
      left: Math.min(-half, paper.left - 0.4), right: Math.max(half, paper.right + 0.4),
      bottom: Math.min(-half, paper.bottom - 0.4), top: Math.max(half, paper.top + 0.4),
    };
    const pad = layout.shape === 'wide' ? 12 : 4;
    const into: Window2D = { left: layout.free.left + pad, right: layout.free.right - pad, top: layout.free.top + pad, bottom: layout.free.bottom - pad };
    if (this.kit.reducedMotion) this.framing.jump();
    this.framing.aim(box, layout.width, layout.height, into, dt);
  }

  private show(dt: number): void {
    const { play, paper, table } = this;
    const turn = play.turns[0];
    let air = false;
    if (turn) {
      const k = clamp01(this.turnClock / turn.seconds);
      paper.show({ sheet: turn.flat, lines: play.lines, fold: turn.fold, held: null });
      paper.lift(turn.back ? 1 - ease(k) : ease(Math.max(k, 0)));
      air = true;
    } else {
      const inHand = this.stage === 'playing' ? this.pointer.fold() : null;
      const held = this.stage === 'playing' && this.pointer.hold ? this.pointer.hold.crease : null;
      const same = this.lastHold === this.pointer.hold;
      this.lastHold = this.pointer.hold;
      if (!same) this.lift = 0;
      paper.show({ sheet: play.sheet, lines: play.lines, fold: inHand, held });
      const goal = inHand ? (this.pressing ? LIFT_PRESSED : LIFT_HELD) : 0;
      this.lift = this.kit.reducedMotion ? 0 : this.lift + (goal - this.lift) * (1 - Math.exp(-16 * dt));
      if (inHand) paper.lift(this.lift);
    }
    const slide = this.kit.reducedMotion ? 0
      : this.stage === 'arriving' ? -AWAY * (1 - clamp01(this.clock / ARRIVE)) ** 3
        : this.stage === 'leaving' ? AWAY * clamp01(this.clock / LEAVE) ** 3 : 0;
    paper.group.position.y = slide;
    // A fold that will not go: the sheet shakes its head.
    this.nudge = Math.max(0, this.nudge - dt);
    paper.group.position.x = this.kit.reducedMotion ? 0 : Math.sin(this.nudge * 60) * 0.06 * (this.nudge / NUDGE);
    table.tick(dt);
    table.setPaper(paper.height, air, this.stage === 'leaving' ? 0 : 0.92);
    table.slide(this.stage === 'leaving' ? slide : 0, stampOf(play.level));
    if (this.stage === 'stamped') table.setSeal(this.kit.reducedMotion ? 1 : clamp01((this.clock - 0.02) / 0.13), paper.height);
  }

  private readouts(): void {
    const { hud } = this.kit;
    hud.counter('dots', 'On the stamp', `${this.play.turns.length > 0 ? this.shownOnStamp : this.play.onStamp}/${this.play.sheet.dots.length}`);
    hud.counter('folds', 'Folds', `${this.play.folds} (fewest ${this.play.level.best})`);
    hud.counter('score', 'Score', String(this.score));
  }

  /**
   * The part of the view a card of the kit's leaves for the paper. The card stands on the left of a wide
   * view and across the middle of a tall one, `card` tall: the paper lies beside it in the first, above it in the second.
   */
  private besideCard(sheet: Sheet, card: number, dt: number): void {
    const { width, height } = this.kit.hud.layout();
    const wide = width > height;
    const into: Window2D = wide ? { left: width * 0.46, right: width, top: 0, bottom: height } : { left: 0, right: width, top: 0, bottom: Math.max(height * 0.2, (height - card) / 2) };
    const paper = extent(sheet);
    const room = wide ? 1 : 0.3;
    this.framing.aim({ left: paper.left - room, right: paper.right + room, bottom: paper.bottom - room, top: paper.top + room }, width, height, into, dt);
  }

  /** Behind the title, a sheet folds and unfolds itself. Behind the end screen lies the last sheet, stamped. */
  idle(dt: number): void {
    if (this.finished) {
      if (this.kit.reducedMotion) this.framing.jump();
      this.besideCard(this.play.sheet, 510, dt);
      return;
    }
    this.demoClock += dt;
    const beat = 1.5;
    const steps = TITLE_FOLDS.length;
    const at = this.kit.reducedMotion ? 0 : (this.demoClock / beat) % (steps * 2 + 1.5);
    const step = Math.floor(at);
    const part = clamp01((at - step) * 1.7);
    const back = step >= steps;
    const n = step >= steps * 2 ? 0 : back ? steps * 2 - 1 - step : step;
    const now = this.demo[n];
    this.table.setStamp(TITLE_STAMP);
    this.table.alignTo(TITLE_SHEET.size);
    this.paper.group.position.y = 0;
    const up = step >= steps * 2 ? 0 : back ? 1 - ease(part) : ease(part);
    this.paper.show({ sheet: now.sheet, lines: now.lines, fold: up > 0 ? now.fold : null, held: null });
    if (up > 0) this.paper.lift(up);
    this.table.setPaper(this.paper.height, up > 0 && up < 1, 0.92);
    this.framing.jump();
    this.besideCard(this.demo[0].sheet, 390, dt);
  }

  snapshot(): RunSnapshot {
    const { play } = this;
    return {
      score: this.score,
      progress: this.solved / LEVELS.length,
      health: 1,
      stats: {
        level: this.index + 1,
        levels: LEVELS.length,
        moves: play.folds,
        fewestMoves: play.level.best,
        totalMoves: this.folds,
        undos: this.undos,
        restarts: this.restarts,
        dots: play.sheet.dots.length,
        dotsOnStamp: play.onStamp,
        creasesFoldable: play.lines.filter((line) => line.foldable).length,
      },
    };
  }
}

export const gameDefinition: GameDefinition = {
  title: 'Crease',
  tagline: 'A paper folding puzzle',
  briefing: 'Fold the sheet along its dotted creases until every ink dot lies on the red stamp, ink side up. Ten sheets, no clock, and any fold can be undone.',
  theme: { accent: PALETTE.stamp, ink: '#f7f3ea', surface: '#16201f' },
  actions: { primary: 'Fold', secondary: 'Undo', use: 'Restart' },
  setup: (kit) => new Crease(kit),
};
