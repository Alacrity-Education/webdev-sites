import React from 'react'

/*
 * The outer contour of the stadium as 40 bays of 18 m: 15 in the zone of stand 1, 25 in the rest.
 * The contour is a rounded oval cut into 40 pieces of equal length; the first 15 are centred
 * on the long side at the bottom.
 */
const N = 40
const FIRST = 15
const contour = () => {
  const steps = 4000
  const pts: [number, number][] = []
  for (let i = 0; i <= steps; i++) {
    const t = Math.PI / 2 + (i / steps) * 2 * Math.PI
    const [c, s] = [Math.cos(t), Math.sin(t)]
    const r = (v: number) => Math.sign(v) * Math.abs(v) ** 0.86
    pts.push([320 + 292 * r(c), 230 + 204 * r(s)])
  }
  const at = [0]
  for (let i = 1; i <= steps; i++)
    at.push(at[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]))
  const total = at[steps]!
  const cut = (from: number, to: number) => {
    const d: string[] = []
    const a = ((from % total) + total) % total
    const len = to - from
    for (let k = 0; k <= 8; k++) {
      const want = (a + (len * k) / 8) % total
      const i = Math.max(1, at.findIndex((x) => x >= want))
      d.push(`${pts[i]![0].toFixed(1)} ${pts[i]![1].toFixed(1)}`)
    }
    return `M${d.join('L')}`
  }
  const bay = total / N
  return Array.from({ length: N }, (_, i) => {
    const start = (i - FIRST / 2) * bay
    return cut(start + 3, start + bay - 3)
  })
}

export const Bays: React.FC = () => (
  <figure className="drawing">
    <svg aria-hidden="true" viewBox="0 0 640 460">
      <rect className="pitch" height="150" width="236" x="202" y="155" />
      {contour().map((d, i) => (
        <path className={i < FIRST ? 'bay bay-first' : 'bay'} d={d} key={i} />
      ))}
    </svg>
    <figcaption>
      <ul className="legend">
        <li className="legend-first">Zona tribunei 1: 15 travei × 18 m = 270 m</li>
        <li>Restul perimetrului: 25 de travei × 18 m = 450 m</li>
      </ul>
      Schemă a conturului exterior. Un segment este o travee.
    </figcaption>
  </figure>
)

/** Storeys above ground of the nine blocks, ground floor included, over two levels of parking. */
const BLOCKS = [5, 5, 17, 17, 25, 17, 17, 5, 5]
const H = 14
const GROUND = 25 * H + 10

export const Storeys: React.FC = () => (
  <figure className="drawing drawing-wide">
    <svg aria-hidden="true" viewBox={`0 0 760 ${GROUND + 2 * H + 6}`}>
      {BLOCKS.map((n, b) => (
        <g key={b}>
          {Array.from({ length: n }, (_, i) => (
            <rect
              className="storey"
              height={H - 3}
              key={i}
              width="62"
              x={14 + b * 83.5}
              y={GROUND - (i + 1) * H}
            />
          ))}
        </g>
      ))}
      {[0, 1].map((i) => (
        <rect className="parking" height={H - 3} key={i} width="760" x="0" y={GROUND + 4 + i * H} />
      ))}
    </svg>
    <figcaption>
      <ul className="legend">
        <li>{'4\u00a0blocuri P+4, 4\u00a0blocuri P+16 și 1\u00a0bloc\u00a0P+24'}</li>
        <li className="legend-first">Parcaje subterane pe două niveluri, 10.000&nbsp;m²</li>
      </ul>
      Schemă a numărului de niveluri, nu plan de situație.
    </figcaption>
  </figure>
)
