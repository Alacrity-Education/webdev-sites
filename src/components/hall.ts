/** Geometry of the hall on the first screen: columns, beams, trusses, purlins and cladding,
 *  projected from metres to the drawing and listed from back to front. */
export type Part = 'stalpi' | 'grinzi' | 'ferme' | 'pane' | 'inchideri'
export type Shape = { part: Part; d: string; w?: number; seam?: boolean; shade?: boolean }

const SPAN = 18
const EAVES = 6
const RIDGE = 9.6
const BAY = 5
const BAYS = 7
/** The bays from here to the far end are clad; the nearer ones show the structure. */
const CLAD = 4
const S = 24

type P = [number, number, number]
const xy = ([x, y, z]: P) => `${((x * 0.8 + y * 0.86) * S + 14).toFixed(1)} ${((-z + x * 0.24 - y * 0.25) * S + 446).toFixed(1)}`
const line = (...ps: P[]) => `M${ps.map(xy).join('L')}`
const area = (...ps: P[]) => `${line(...ps)}Z`
const roof = (x: number) => EAVES + (RIDGE - EAVES) * (1 - Math.abs(x - SPAN / 2) / (SPAN / 2))

export const VIEW = '-18 0 1118 580'
export const GROUND = area([-1, -1.2, 0], [SPAN + 1, -1.2, 0], [SPAN + 1, BAY * BAYS, 0], [-1, BAY * BAYS, 0])

const frame = (y: number): Shape[] => {
  const n = 6
  const xs = Array.from({ length: n + 1 }, (_, i) => (SPAN / n) * i)
  const web = xs.slice(1, -1).flatMap((x, i) => {
    const post = line([x, y, EAVES], [x, y, roof(x)])
    // Diagonals run towards the ridge from both sides.
    const from = i < n / 2 - 1 ? i + 2 : i
    return x === SPAN / 2 ? [post] : [post, line([x, y, roof(x)], [xs[from]!, y, EAVES])]
  })
  return [
    { part: 'stalpi', d: line([0, y, 0], [0, y, EAVES]) + line([SPAN, y, 0], [SPAN, y, EAVES]), w: 9 },
    { part: 'ferme', d: web.join(''), w: 2.75 },
    { part: 'ferme', d: area([0, y, EAVES], [SPAN / 2, y, RIDGE], [SPAN, y, EAVES]), w: 5.5 },
  ]
}

const bay = (y: number): Shape[] => {
  const to = y + BAY
  return [
    { part: 'grinzi', d: line([0, y, EAVES], [0, to, EAVES]) + line([SPAN, y, EAVES], [SPAN, to, EAVES]), w: 6 },
    { part: 'grinzi', d: line([0, y, 3.2], [0, to, 3.2]) + line([SPAN, y, 3.2], [SPAN, to, 3.2]), w: 3 },
    { part: 'pane', d: [1.5, 3, 4.5, 6, 7.5, 9, 10.5, 12, 13.5, 15, 16.5].map((x) => line([x, y, roof(x) + 0.12], [x, to, roof(x) + 0.12])).join(''), w: 2.5 },
  ]
}

const cladding = (): Shape[] => {
  const a = BAY * CLAD
  const b = BAY * BAYS + 0.4
  const o = 0.3
  const out = SPAN + 0.25
  const top = EAVES + 0.35
  const ys = Array.from({ length: 11 }, (_, i) => a + ((b - a) / 12) * (i + 1))
  return [
    { part: 'inchideri', d: area([-o, a, EAVES], [SPAN / 2, a, RIDGE + o], [SPAN / 2, b, RIDGE + o], [-o, b, EAVES]), shade: true },
    { part: 'inchideri', d: area([SPAN / 2, a, RIDGE + o], [out + o, a, top - 0.1], [out + o, b, top - 0.1], [SPAN / 2, b, RIDGE + o]) },
    { part: 'inchideri', d: area([out, a, 0], [out, a, top - 0.2], [out, b, top - 0.2], [out, b, 0]), shade: true },
    {
      part: 'inchideri',
      seam: true,
      w: 1.5,
      d: ys.map((y) => line([SPAN / 2, y, RIDGE + o], [out + o, y, top - 0.1])).join('') + [1.5, 3, 4.5].map((z) => line([out, a, z], [out, b, z])).join('') + line([out + o, a, top - 0.1], [out + o, b, top - 0.1]),
    },
  ]
}

export const HALL: Shape[] = [
  ...Array.from({ length: BAYS - CLAD }, (_, i) => BAYS - i).flatMap((k) => frame(k * BAY)),
  ...cladding(),
  ...Array.from({ length: CLAD }, (_, i) => CLAD - i).flatMap((k) => [...frame(k * BAY), ...bay((k - 1) * BAY)]),
  ...frame(0),
]
