import React from 'react'

/** The two arcs of the logo, each thickest at its spark and thin at the ends, between the battery's terminals. */
type Pt = [number, number]
const W = 1200
const BASE = 430

const band = (cx: number, rx: number, ry: number, from: number, to: number, thick: number, brk: number, step: number) => {
  const at = (u: number, lift: number): Pt => {
    const t = Math.PI * (1 - (from + (to - from) * u))
    return [cx + (rx + lift) * Math.cos(t), BASE - 76 - (ry + lift) * Math.sin(t)]
  }
  const width = (u: number) => thick * Math.pow(u < brk ? u / brk : (1 - u) / (1 - brk), 0.8)
  const side = (a: number, b: number, sign: number, lift: number) =>
    Array.from({ length: 25 }, (_, i) => a + ((b - a) * i) / 24).map((u) => at(u, lift + (sign * width(u)) / 2))
  // Left part, then the right part one step higher; the overlap makes the spark.
  const o = 0.022
  const pts = [
    ...side(0, brk - o, 1, 0),
    at(brk - o * 1.6, step + thick / 2),
    ...side(brk, 1, 1, step * 0.9),
    ...side(1, brk + o, -1, step * 0.9),
    at(brk + o * 1.7, -thick / 2),
    ...side(brk, 0, -1, 0),
  ]
  return `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`
}

export const Arc: React.FC = () => (
  <svg aria-hidden="true" className="arc" viewBox={`0 0 ${W} ${BASE}`}>
    <path d={band(600, 540, 306, 0, 1, 26, 0.42, 14)} fill="var(--ink)" />
    <path d={band(600, 486, 252, 0.06, 0.94, 18, 0.43, 11)} fill="var(--red)" />
    {/* Terminals: a foot on the battery's lid, with the sign from the logo. */}
    <g fill="var(--ink)">
      <rect height="26" rx="4" width="112" x="4" y={BASE - 26} />
      <circle cx="60" cy={BASE - 68} r="46" />
    </g>
    <g fill="var(--red)">
      <rect height="26" rx="4" width="112" x="1084" y={BASE - 26} />
      <circle cx="1140" cy={BASE - 68} r="46" />
    </g>
    <g stroke="#fff" strokeLinecap="round" strokeWidth="11">
      <path d={`M36 ${BASE - 64}l48 -8M1116 ${BASE - 64}l48 -8M1136 ${BASE - 92}l8 48`} />
    </g>
  </svg>
)

/** The same spark, small, in a line that closes the first screen of inner pages. */
export const SparkLine: React.FC = () => (
  <div aria-hidden="true" className="spark-line">
    <span />
    <svg height="26" viewBox="0 0 52 26" width="52">
      <path d="M0 17h27L15 3h9" fill="none" stroke="var(--ink)" strokeWidth="4" />
      <path d="M52 9H25l12 14h-9" fill="none" stroke="var(--red)" strokeWidth="4" />
    </svg>
    <span />
  </div>
)
