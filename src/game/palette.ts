// Every colour in the game, by the job it does.
export const PALETTE = {
  /** The cutting mat on the desk, its printed grid, and the heavier line every fifth square. */
  mat: '#24403f',
  matGrid: '#3d6160',
  matRule: '#54807d',
  /** The two faces of the paper, and the line round its edges. */
  paperFront: '#f2e2c4',
  paperBack: '#7faac6',
  paperEdge: '#8f8672',
  /** Ink printed on the paper: dots, and creases that can be folded. */
  ink: '#0d0f18',
  crease: '#1c3468',
  /** A crease that cannot be folded now, and the uncreased paper that stops it. */
  creaseStiff: '#8d8573',
  stiff: '#0d0f18',
  /** The stamp, and nothing else, is red. */
  stamp: '#cf3127',
  /** What the pointer has hold of. */
  held: '#c77b12',
  /** Drawn over the view: the pointer and the arrow. */
  pointer: '#fffaf0',
  pointerEdge: '#14201f',
  lamp: '#fff0d8',
  sky: '#c9dbe6',
} as const;
