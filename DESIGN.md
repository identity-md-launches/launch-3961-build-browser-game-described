# Crease: design

Crease is a paper folding puzzle for someone who wants to think without being hurried. The
player looks straight down at a sheet of paper on a cutting mat under a desk lamp. Everything
that matters is on the paper: ink dots, dotted creases, one red stamp. The rest of the view is
kept dark and quiet so the paper is the brightest thing in it.

Two sources make up what is on screen:

- `src/game` draws the desk, the paper and the pointer. This file documents it.
- `src/platform` (the Tokies kit, read-only) draws the title, pause, settings, controls and end
  cards, the counters, the notice line and the touch buttons. The game gives it three theme
  colours and its words, and changes nothing else.

## Rules of play the design has to show

- A fold turns over everything on the side of the crease the player points at.
- A fold goes through every layer. A line can be folded only where every layer it crosses is
  creased. A hole is no paper, so it never blocks a fold (`src/game/paper.ts` supports holes and
  dots on either face; the first two sheets use neither).
- The stamp is on the desk and never moves. The paper moves over it.
- Nothing is timed and nothing can be lost. Undo takes back one fold. Restart lays the sheet
  flat, and Undo straight after a restart brings the folds back.

## Colors

All game colours are hex values in `PALETTE`, `src/game/palette.ts`, named by job.

| Token | Value | Job |
| --- | --- | --- |
| `mat`, `matGrid`, `matRule` | `#24403f`, `#3d6160`, `#54807d` | The desk, its grid, every fifth grid line |
| `paperFront` | `#f2e2c4` | The face the sheet starts on |
| `paperBack` | `#7faac6` | The other face, so a turned flap is seen at once |
| `paperEdge` | `#8f8672` | Rim and fold lines |
| `ink` | `#0d0f18` | Dots |
| `crease` | `#1c3468` | A crease that can be folded now |
| `creaseStiff` | `#8d8573` | A crease that cannot be folded now |
| `stiff` | `#0d0f18` | The bar over uncreased paper that stops the crease in hand |
| `stamp` | `#cf3127` | The stamp and its seal, and nothing else on the desk |
| `held` | `#c77b12` | The crease in hand |
| `pointer`, `pointerEdge` | `#fffaf0`, `#14201f` | Pointer and arrow, light line with a dark edge |
| `lamp`, `sky` | `#fff0d8`, `#c9dbe6` | Lamp light and fill light |

The kit's theme is `accent` = `PALETTE.stamp`, `ink` `#f7f3ea`, `surface` `#16201f`
(`gameDefinition`, `src/game/index.ts`). The accent is also the rule beside the level name and
the border of the Fold button. Those are the kit's own uses of it.

Colour is never the only sign. Dot and stamp differ in shape (disc, ring with four ticks). A
crease that cannot be folded has smaller dots, a solid bar and a cross. The crease in hand has
larger dots, a lifted flap and an arrow.

The scene is lit and tone mapped, so the rendered value differs from the token. No contrast
ratio is claimed for the paper or the mat.

## Typography

The game draws no text of its own. Every word goes through the kit:

- Cards: Rubik, 400 to 800, embedded in `src/platform/shell.css`. The title runs from 32 to 58px
  by view width, body text is 15px with a line height of 1.5.
- In play: the system sans stack. The level name and counter labels are set in capitals by the
  kit. Counter values use tabular figures.

Copy is sentence case and plain. It says "fold", "crease", "sheet", "stamp" and "dot", and uses
no synonyms for them. The controls line changes with the device: "click", "tap" or "pull the
right trigger" (`HOW`, `src/game/index.ts`).

## Layout

The desk is measured in squares. One sheet square is one unit and one square of the mat.

- `Framing.aim` (`src/game/framing.ts`) takes a box on the desk and a rectangle of the view, and
  moves the one fixed, straight-down camera so the box fills the rectangle.
- In play the rectangle is `kit.hud.layout().free`, read every frame, less 12px (wide) or 4px
  (phones). The box is the flat sheet with 0.55 squares round it, larger when folded paper
  reaches further out.
- The pointer is clamped to that box and the overlay is clipped to the free rectangle, so
  neither can touch the kit's pieces.
- On the title, the folding sheet stands to the right of the card in a wide view and above it in
  a tall one (`Crease.idle`).

There are no breakpoints in the game. The kit has three shapes: wide, upright phone (600 wide or
less) and short (500 tall or less).

## Elevation & Depth

Depth is what tells a player how the paper lies, so there are three separate cues:

- Each layer sits 0.012 squares above the last (`LAYER`, `src/game/sheetview.ts`).
- Resting paper has a drawn shade round every edge, 0.13 squares wide, longer on the side away
  from the lamp (`SHADE`).
- Paper in the air casts a real shadow from the lamp (`src/game/table.ts`).

Ink and creases soak through. Ink facing up with nothing over it is solid black. Any other dot
is a pale disc with a firm rim, on top of whatever covers it. No dot is ever hidden.

## Shapes

- Dot: radius 0.3 squares. Stamp ring: just wide enough to hold a dot, with a tick on each side.
- Creases: round dots, one every 0.125 squares, on a shared step so two layers line up.
- Seal: a scalloped red disc with a tick, 1.5 squares across, set at a slight angle.
- Pointer: a 10px ring with a centre point, 7px while pressed.

## Components

| Part | Source | States |
| --- | --- | --- |
| Paper | `SheetView`, `src/game/sheetview.ts` | Flat, flap in hand (lifted 0.035 of a half turn), pressed (0.09), turning, folded |
| Crease | `creaseLines`, `src/game/paper.ts` | Foldable, in hand, stiff, stiff in hand |
| Stamp and seal | `Table`, `src/game/table.ts` | On the mat, showing through paper, sealed |
| Pointer and arrow | `Pointer`, `Overlay` | Free, holding a crease, on a stiff crease, pressed |
| Level | `LEVELS`, `src/game/levels.ts` | Size, creases, dots, stamp, holes, best, hint |

Motion (`src/game/index.ts`, `src/game/play.ts`): fold 0.46s, unfold 0.32s, each fold of a
restart 0.13s, new sheet 0.5s, seal 0.13s. With the kit's Reduce motion setting on, folds,
sheets and the seal change at once, the flap in hand stays flat, and the title sheet is still.

Sound (`src/game/audio.ts`): paper is filtered noise, landings and refusals are low thumps, and
dots and the solved chord share one pentatonic scale with the background plucks.

## Do's and Don'ts

- Add a sheet by adding an entry to `LEVELS`. Work out `best` by trying every fold, and do not
  guess it: the score depends on it.
- Take colours from `PALETTE`. Keep red for the stamp.
- Give any new mark on the paper a shape of its own as well as a colour.
- Draw over the view only inside `kit.hud.layout().free`.
- Do not add text to the canvas. Use `kit.hud.say`, `objective` and `counter`.

## Validation record, stage 1 of 3

Build: `npm ci`, then `npm run build` (the publisher's source check, then Vite). Preview with
`npm run dev`. The README covers all three. `dist/` is the untouched output of that build.

### What was run on the final source

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | No errors |
| `npm run build` | Source check clean (14 files), build succeeds |
| Game code driven in Node with simulated input, for keyboard, touch and controller, in wide, upright and short layouts, two runs each | All checks pass |
| Every fold tried on both sheets | 2 and 3 folds are the true minimums |
| Chromium, `dist/` under a subpath, 1280x720 and 390x844: both sheets solved with the keyboard, end screen reached | Pass |
| Chromium with scripted touch events, 844x390: drag, Fold and Undo buttons | Pass |
| Design probe (`taste.mjs`) at 320, 390 and 1440 wide | 14 of 16, see below |

The Node checks cover a wrong fold, undo, undo on a flat sheet, restart, undo after a restart, a
crease that will not fold, a drag that must not fold, ten idle minutes with nothing lost, one
win per run, progress that never falls, and a pointer that stays in the free area.

Earlier builds of this stage also passed, in Chromium: a mouse drag, click and right-click undo
at 1280x720, touch at 390x844, and a reduced-motion run at 844x390 with Play again, pause and
Quit to title. The final build differs from those only in how the end screen is framed and in
how far from a crease the pointer still holds it.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: keyboard-only run, visible focus on Play, touch targets, reduced motion. Not verified: screen reader, 200% zoom |
| Layout | Checked on screenshots at 390x844, 844x390, 1280x720 and 1440x900, and by the probe at 320 |
| Writing | Checked from source |
| Typography | Checked by the probe. The game sets no type |
| Colors | Checked by the probe for card text. Not measured: contrast on the lit paper and mat |
| UI | Checked: idle, held, pressed, turning, stiff and sealed states |

Findings fixed:

- HIGH `src/game/index.ts` (`playing`): where the mouse cannot be captured, every drag folded the
  paper. A press now counts on release, and a long press that moved is a drag.
- MEDIUM `src/game/sheetview.ts` (`markHeld`): the crease in hand lost its dots as the flap
  lifted. It is now drawn over both parts.
- MEDIUM `src/game/index.ts` (`gameDefinition.actions`): "Restart level" made the touch buttons
  cover the notice at 390 wide. The label is now "Restart".
- MEDIUM `src/game/index.ts` (`besideCard`): the title and end cards hid the sheet on a phone. It
  now lies above them.
- MEDIUM `src/game/pointer.ts` (`REACH`): a short thumb drag on a small board let go of every
  crease.
- LOW `src/game/table.ts`: reflected light washed the ink to grey.

### Not met, and why

- `index.html` has no description, favicon, `og:title` or `og:image`, and its static title is
  "Game" until the kit sets "Crease". This is the probe's `share` failure. The brief protects
  that file, so it was left alone.
- The probe's `chrome` failure is the border and shadow on the kit's card
  (`src/platform/shell.css`), also protected. So is the viewport tag that limits zoom.
- The README was not edited, for the same reason, so this record is here.
- The kit gives a game no tap position. On touch the player drags to point, then taps Fold.
- The kit asks three for a soft shadow type it no longer has. Three logs one warning and uses
  another.

### Limits of the checks

- Chromium ran on a software renderer on a busy machine, so no frame rate was measured. For the
  run and probe checks WebGL draws were skipped except while a screenshot was taken.
- Controller input was simulated, not played on a real pad. No physical phone, Safari or Firefox
  was used. Sound was measured as present, not listened to.
