import React from 'react'

/** The orange half with a drop from the head of the company's own site, redrawn flat. */
const C = 320 // centre of the slice, on the upper edge of the drawing
const R = 262 // outer radius of the flesh
const N = 5 // segments in the visible half
const GAP = 17 // half of the pith between two segments, rounding included

const at = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180
  return `${(C + r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`
}

const segment = (i: number) => {
  const step = 180 / N
  const [a, b] = [i * step, (i + 1) * step]
  const inset = (Math.asin(GAP / R) * 180) / Math.PI
  const tip = GAP / Math.sin((step / 2) * (Math.PI / 180))
  return `M${at((a + b) / 2, tip)}L${at(a + inset, R)}A${R} ${R} 0 0 1 ${at(b - inset, R)}Z`
}

const vesicles = (i: number) => {
  const step = 180 / N
  const mid = (i + 0.5) * step
  return [
    [-9.5, 158, 236],
    [-3, 104, 190],
    [4, 172, 246],
    [10, 142, 206],
  ].map(([d, from, to]) => `M${at(mid + d!, from!)}L${at(mid + d! * 1.12, to!)}`)
}

export const Slice: React.FC = () => (
  <svg aria-hidden="true" className="slice" viewBox="0 0 640 452">
    <circle cx={C} cy="0" fill="#ef7f1a" r="320" />
    <circle cx={C} cy="0" fill="#fff4e6" r="294" />
    <g fill="#f79433" stroke="#f79433" strokeLinejoin="round" strokeWidth="20">
      {Array.from({ length: N }, (_, i) => (
        <path d={segment(i)} key={i} />
      ))}
    </g>
    <g stroke="#fbb871" strokeLinecap="round" strokeWidth="7">
      {Array.from({ length: N }, (_, i) => (
        <path d={vesicles(i).join('')} key={i} />
      ))}
    </g>
    <path className="slice-drop" d="M320 334C334 366 350 384 350 408A30 30 0 0 1 290 408C290 384 306 366 320 334Z" fill="#ef7f1a" />
    <path className="slice-drop" d="M306 402A15 15 0 0 0 317 422" fill="none" stroke="#fbb871" strokeLinecap="round" strokeWidth="6" />
  </svg>
)
