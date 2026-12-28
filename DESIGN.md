# Crease: design

Crease is a paper folding puzzle for someone who wants to think without being hurried. The
player looks straight down at a sheet of paper on a cutting mat, on a wooden desk, under a lamp, on
a rainy evening. Everything that matters is on the paper: ink dots, dotted creases, one red stamp.
The tools of the trade stand round it (a steel rule, a pencil, a bone folder, an ink bottle, a cup
of tea, the stamp and a tray for finished sheets) and a moth keeps the player company. They are
darker than the paper and never touch it, so the paper stays the brightest thing in view.

Two sources make up what is on screen:

- `src/game` draws the desk, the paper and the pointer. This file documents it.
- `src/platform` (the Tokies kit, read-only) draws the title, pause, settings, controls and end
  cards, the counters, the notice line and the touch buttons. The game gives it three theme
  colours and its words, and changes nothing else.

## Rules of play the design has to show

- A fold turns over everything on the side of the crease the player points at.
- A fold goes through every layer. A line can be folded only where every layer it crosses is
  creased. A hole is no paper, so it never blocks a fold (`src/game/paper.ts`).
  Holes come in on sheet 6 and dots on the back on sheet 7.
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
| `stamp` | `#cf3127` | The stamp mark, its ripple and its seal, and nothing else on the desk |
| `held` | `#c77b12` | The crease in hand |
| `pointer`, `pointerEdge` | `#fffaf0`, `#14201f` | Pointer and arrow, light line with a dark edge |
| `lamp`, `sky`, `window`, `night` | `#fff0d8`, `#c9dbe6`, `#8fb4d8`, `#0b0f12` | Lamp, fill light, evening light from the right, and the dark the desk fades into |
| `wood`, `woodDark`, `woodLight` | `#4a2f20`, `#24140c`, `#7a5438` | Desk boards, their grain, the tray |
| `brass`, `steel`, `bone`, `glaze`, `tea`, `handle`, `pencil`, `bottle`, `moth` | see the file | One each for the things on the desk |
| `spark`, `dust` | `#ffc46b`, `#ffe9c8` | Particles |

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

- What stands on the desk is placed by `Berth` (`src/game/clutter.ts`): a side, a distance out from
  the paper's box, and a distance along it. In a view wider than tall things stand left and right of
  the paper; in a taller one, below and above it. When folded paper needs the room, they slide out
  of its way as the fold begins.

There are no breakpoints in the game. The kit has three shapes: wide, upright phone (600 wide or
less) and short (500 tall or less).

## Elevation & Depth

Depth is what tells a player how the paper lies, so there are three separate cues:

- Each layer sits 0.012 squares above the last (`LAYER`, `src/game/sheetview.ts`).
- Resting paper has a drawn shade round every edge, 0.13 squares wide, longer on the side away
  from the lamp (`SHADE`).
- Paper in the air casts a real shadow from the lamp (`src/game/table.ts`). At low quality, where the
  kit turns shadows off, the paper draws its own from the same lamp position (`cast`,
  `src/game/sheetview.ts`).
- The flap bends as it turns (`roll`, `src/game/bend.ts`): hollow while a finger lifts it, then with
  its edge held back by the air. It is flat at both ends of the turn.

Light: one warm spotlight with shadows, a weak cool light from the right, a hemisphere fill, and a
room built from a few glowing panels and baked into `scene.environment` (`src/game/room.ts`), so brass,
steel and glaze reflect the same place. The lamp follows the middle of the paper. Fog starts at the
desk's own distance and closes in towards the corners, whatever the zoom.

Everything on the desk has its own roughness and a texture drawn in code (`src/game/textures.ts`), and
a soft dark patch under it at every quality.

Glow (`src/game/glow.ts`): the frame is held to a sane brightness, then bloom is taken from what is
brighter than the paper (threshold 1.3): sparks, the ripple, a fresh seal, glints. Low quality skips
all of it and draws straight to the view.

Ink and creases soak through. Ink facing up with nothing over it is solid black. Any other dot
is a pale disc with a firm rim, on top of whatever covers it. No dot is ever hidden.

## Shapes

- Dot: radius 0.3 squares. Stamp ring: just wide enough to hold a dot, with a tick on each side.
- Creases: round dots, one every 0.125 squares, on a shared step so two layers line up.
- Seal: a scalloped red disc with a tick, 1.5 squares across, set at a slight angle.
- Things on the desk are round or have rounded edges; the paper is the only sharp-cornered shape.
- Pointer: a 10px ring with a centre point, 7px while pressed.

## Components

| Part | Source | States |
| --- | --- | --- |
| Paper | `SheetView`, `src/game/sheetview.ts` | Flat, flap in hand (lifted 0.035 of a half turn), pressed (0.09), turning, folded |
| Crease | `creaseLines`, `src/game/paper.ts` | Foldable, in hand, stiff, stiff in hand |
| Stamp and seal | `Table`, `src/game/table.ts` | On the mat, showing through paper, sealed |
| Pointer and arrow | `Pointer`, `Overlay` | Free, holding a crease, on a stiff crease, pressed |
| Desk things | `PropMaker`, `src/game/props.ts`; `Clutter`, `src/game/clutter.ts` | At rest, sliding clear, stamp pressing, moth resting or flying, tray filling |
| Effects | `Effects`, `src/game/effects.ts` | Dust in the light, puff, sparks, ripple, scraps |
| Level | `LEVELS`, `src/game/levels.ts` | Size, creases, dots, stamp, holes, best, hint |

Motion (`src/game/index.ts`, `src/game/play.ts`): fold 0.46s, unfold 0.32s, each fold of a
restart 0.13s, new sheet 0.55s. A finished sheet: the stamp comes down in 0.34s, lets go at 0.5s and
is home at 1.15s (`PRESS`), then the sheet shrinks into the tray in 0.5s.

What answers each event: a crease taken (tick, amber dots, lifted edge), a fold (crackle, bending
flap, dust along the edge that lands, thump), a dot landing (note, red ripple, sparks, the mark
swells), a refused fold (double knock, the sheet shakes, a cross on the paper that stops it), a
finished sheet (stamp, chord, sparks, scraps, the moth takes off), the last one (slow chord, scraps
falling behind the end card).

With the kit's Reduce motion setting on, folds, sheets and the seal change at once, the stamp tool
stays in its place, the flap in hand stays flat, the title sheet, dust, steam and moth are still, and
there are no sparks or scraps. The ripple only fades. Notices, counters and sound carry the news.

Sound (`src/game/audio.ts`), all from noise and oscillators: rain with single drops, a room hush, four
slow pad chords, and plucked notes that come closer together from sheet to sheet. Dots and the stamp
take their notes from the chord that is sounding. Paper, wood and ink are panned to where they happen.

## Do's and Don'ts

- Add a sheet by adding an entry to `LEVELS`. Work out `best` by trying every fold, and do not
  guess it: the score depends on it.
- Take colours from `PALETTE`. Keep red for the stamp.
- Give any new mark on the paper a shape of its own as well as a colour.
- Give anything new on the desk a texture, a roughness of its own, `castShadow`, a dark patch and a
  `Berth`. Keep roughness at 0.3 or more: a smoother surface mirrors the lamp as one blinding spot.
- Draw over the view only inside `kit.hud.layout().free`.
- Do not add text to the canvas. Use `kit.hud.say`, `objective` and `counter`.

## Validation record, stage 3 of 3

Build: `npm ci`, then `npm run build` (the publisher's source check, then Vite). Preview with
`npm run dev`. The README covers all three. `dist/` is the untouched output of that build.

### What was run on the final source

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | No errors |
| `npm run build` | Source check clean (20 files), build succeeds |
| All ten sheets played start to finish in Chromium through the kit's own input events: keyboard, mouse, simulated controller (1280x720), touch (390x844 and 844x390) | Every sheet stamped, 10,000 points, end card shown, Play again starts at sheet 1 |
| In the same runs: undo on a flat sheet, undo, restart, undo after a restart, two idle minutes (keyboard run), progress never falls, pointer stays in the kit's free area | Pass |
| `dist/` under a subpath with real key presses: Play, fold, undo, fold, restart, pause | Pass. Three requests, all its own files, none failed. No page errors |
| Sound rendered offline for 26 seconds of play | The bed never falls silent. Peak 0.53, no clipping |
| Design probe (`taste.mjs`) at 320, 390 and 1440 wide | 14 of 16, see "Not met" |
| Scene | 19,000 to 31,000 triangles and 77 to 102 draw calls a frame with bloom, 6,000 to 17,000 and 45 to 59 at low quality |

How those browser runs were made: the play runs used a test bundle of this source, with the kit's frame
loop stepped by hand and WebGL drawing skipped except for screenshots. The export and probe runs used
`dist/` itself, also without WebGL drawing. The keyboard run reported three misses of the test's own
aiming tolerance on sheets 8 to 10; the folds were still the right ones.

### Looked at on screenshots

Title, sheet 1, a fold in the air, a dot landing, the stamp coming down, the seal, sheets 7 and 10 and
the end card, between them at 1280x720, 390x844 and 844x390; low quality at 1280x720. Not every state
was seen at every size. Most used medium quality, several at reduced drawing resolution.

### Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: keyboard-only run, visible focus on Play, touch targets (probe), reduced motion from source. Not verified: screen reader, 200% zoom |
| Layout | Checked on the screenshots above and by the probe at 320 |
| Writing | Checked from source. Title, tagline and briefing kept: they already say what it is and what to do |
| Typography | Checked by the probe. The game sets no type |
| Colors | Checked by the probe for card text. Not measured: contrast on the lit paper, and of the kit's text over the desk |
| UI | Checked: idle, held, pressed, turning, stamped and end states |

Findings fixed:

- HIGH `src/game/table.ts` (`setPaper`): a flap lifted in the hand hid the stamp mark, so the goal
  went out of sight. The mark is now hidden only by a flap that is passing over.
- HIGH `src/game/glow.ts` (`TAME`): one overflowing pixel at a glancing edge turned the whole view white
  through the bloom. Such a pixel now takes the colour of a neighbour.
- MEDIUM `src/game/clutter.ts` (`Berth.tall`, `wideOnly`): on an upright phone the tray, moth and pencil
  lay behind the objective text and the buttons.
- MEDIUM `src/game/sheetview.ts` (`print`): reflected light washed the ink to grey.
- MEDIUM `src/game/index.ts` (`beginTurn`): a flap already in the hand dropped flat for a moment as its
  fold began. The turn now starts from where the hand holds it.
- LOW `src/game/props.ts`: steel and tea mirrored the lamp as a blinding patch.

### Not met, and why

- `index.html` has no description, favicon, `og:title` or `og:image`, and its static title is
  "Game" until the kit sets "Crease". This is the probe's `share` failure. The brief protects that
  file, so it was left alone.
- The probe's `chrome` failure is the border and shadow on the kit's card
  (`src/platform/shell.css`), also protected. So is the viewport tag that limits zoom.
- The kit gives a game no tap position, so a tap on a crease cannot be read as such. On touch the
  player drags to point, then taps Fold.
- The kit asks three for a soft shadow type it no longer has. Three logs one warning and uses another.

### Limits of the checks

- 30 frames a second was not measured. Chromium ran on a software renderer on a heavily shared machine,
  which says nothing about a laptop's graphics chip. What was measured there is the game's and kit's own
  script time, on sheet 10 at 1280x720: median 5.7 ms a frame at rest and 6.5 ms during a fold.
- No physical phone or controller, Safari or Firefox was used. Sound was measured, not listened to.
- High quality ran, but its full-size screenshots timed out, so it was seen only through medium, which
  differs in multisampling, bloom resolution and the number of dust motes.
