/** Drawings in public/ccs.svg, with the size of their viewBox. */
export const GLYPHS = {
  foto: [595, 370],
  dans: [480, 617],
  microfon: [379, 631],
  masca: [497, 520],
  chitara: [292, 807],
  mana: [381, 492],
  pana: [414, 547],
} as const

export type GlyphName = keyof typeof GLYPHS
