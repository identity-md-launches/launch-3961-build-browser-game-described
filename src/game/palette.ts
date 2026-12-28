// Every colour in the game, by the job it does.
export const PALETTE = {
  /** The cutting mat on the desk, its printed grid, and the heavier line round it. */
  mat: '#24403f',
  matGrid: '#3d6160',
  matRule: '#54807d',
  /** The desk under the mat: the wood, its grain, and the gaps between the boards. */
  wood: '#4a2f20',
  woodDark: '#24140c',
  woodLight: '#7a5438',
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
  /** Light: the desk lamp, the sky through the window, and the dark the desk fades into. */
  lamp: '#fff0d8',
  sky: '#c9dbe6',
  window: '#8fb4d8',
  night: '#0b0f12',
  /** The things on the desk. */
  brass: '#c9a050',
  steel: '#b9c0c4',
  bone: '#e6d8b8',
  glaze: '#5f8a86',
  tea: '#7a3d12',
  handle: '#5b3420',
  pencil: '#2f5d7c',
  bottle: '#142232',
  moth: '#d9c7a0',
  /** Sparks and dust in the lamp light. */
  spark: '#ffc46b',
  dust: '#ffe9c8',
} as const;
