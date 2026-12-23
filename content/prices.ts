/** Prices in lei, copied from the official home page (last changed on 5 November 2026). */
export type Price = { id?: string; label: string; note?: string; lei: number }

export const entry: Price[] = [
  { id: 'adult', label: 'Intrare adult', note: '2 ore', lei: 95 },
  { id: 'copil', label: 'Intrare copil, 0,85–1,20 m înălțime', note: '2 ore', lei: 50 },
]
export const passes: Price[] = [
  { label: '4 ședințe', note: 'circa 87 lei ședința', lei: 350 },
  { id: 'ab8', label: '8 ședințe', note: 'circa 58 lei ședința', lei: 465 },
  { label: '10 ședințe', note: 'circa 50 lei ședința', lei: 505 },
  { label: '14 ședințe', note: 'circa 48 lei ședința', lei: 680 },
  { label: '18 ședințe', note: 'circa 46 lei ședința', lei: 835 },
  { label: '24 de ședințe', note: 'circa 43 lei ședința, abonament nou', lei: 1035 },
  { id: 'nelimitat', label: 'Abonament nominal lunar, nelimitat', lei: 615 },
]
export const reduced: Price[] = [
  { label: 'Abonament 8 ședințe', lei: 355 },
  { label: 'Abonament 10 ședințe', lei: 395 },
  { label: 'O intrare', lei: 100 },
]
export const lessons: Price[] = [
  { label: 'Inițiere în grup', note: 'o ședință', lei: 160 },
  { id: 'init4', label: 'Curs de inițiere', note: '4 ședințe', lei: 435 },
  { id: 'init8', label: 'Curs de inițiere', note: '8 ședințe', lei: 545 },
  { label: 'Curs de avansați', note: '4 ședințe', lei: 350 },
  { label: 'Curs de avansați', note: '8 ședințe', lei: 515 },
  { label: 'Curs particular, o persoană', note: 'o ședință', lei: 350 },
  { label: 'Curs particular, 2–3 persoane', note: '8 ședințe', lei: 950 },
  { label: 'Curs particular, intrare/ședință', note: 'o ședință', lei: 200 },
]
export const aquagym: Price[] = [
  { label: 'Aquagym', note: '4 ședințe', lei: 410 },
  { id: 'aqua8', label: 'Aquagym', note: '8 ședințe', lei: 485 },
]
export const fitness: Price[] = [
  { label: 'Abonament fitness-aerobic', note: '8 ședințe', lei: 295 },
  { label: 'Abonament Tabata', note: '8 ședințe', lei: 295 },
  { label: 'Aerobic sau Tabata', note: 'o ședință', lei: 115 },
]
export const gear: Price[] = [{ label: 'Închiriere echipament', note: 'cască, plută, labe, baghetă', lei: 20 }]
export const massage: Price[] = [
  { label: 'Relaxare', note: '50 de minute', lei: 160 },
  { label: 'Tonifiere, anticelulitic', note: '50 de minute', lei: 160 },
  { label: 'Reflexoterapie', note: '30 de minute', lei: 145 },
  { label: 'Aroma-touch, 8 uleiuri doTERRA', note: '50 de minute', lei: 155 },
  { label: 'Facial', note: '30 de minute', lei: 125 },
  { label: 'Mixt', note: '60 de minute', lei: 205 },
  { label: 'Muscular-osos', note: '15 minute', lei: 135 },
  { label: 'Cu ventuze', lei: 180 },
  { label: 'Terapeutic', lei: 170 },
]
export const hotel: Price[] = [
  { id: 'hotelSpa', label: 'Cazare cu spa', lei: 320 },
  { id: 'hotel', label: 'Cazare fără spa', lei: 270 },
]
export const sport: Price[] = [
  { label: 'Teren de fotbal, ora de zi', lei: 50 },
  { label: 'Teren de fotbal, ora nocturnă', lei: 175 },
  { label: 'Tenis de picior, ora de zi', lei: 30 },
  { label: 'Tenis de picior, ora nocturnă', lei: 130 },
  { label: 'Tenis de masă', lei: 25 },
  { label: 'Închiriere sală, pe oră', lei: 70 },
]

const all = [...entry, ...passes, ...lessons, ...aquagym, ...hotel]
/** One price by its id, so that the home page always shows the same sum as the price list. */
export const price = (id: string) => all.find((p) => p.id === id)!
