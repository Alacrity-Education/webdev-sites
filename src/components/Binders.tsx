import React from 'react'

const [W, H] = [640, 400]
/** The arc of the logo, as a curve from the left edge to the right one. */
const [LEFT, PEAK, RIGHT] = [262, -92, 206]
const arc = (x: number) => {
  const t = x / W
  return (1 - t) ** 2 * LEFT + 2 * t * (1 - t) * PEAK + t ** 2 * RIGHT
}

/** Width and colour of each binder, left to right. */
const ROW: [number, string][] = [
  [48, 'dark'], [58, 'red'], [44, 'pale'], [58, 'dark'], [50, 'grey'], [62, 'red'],
  [46, 'dark'], [56, 'pale'], [52, 'red'], [44, 'grey'], [58, 'dark'],
]
const GAP = 3

/** A shelf of binders whose tops follow the arc of the firm's logo. No readable labels. */
export const Binders: React.FC = () => {
  let x = 18
  return (
    <svg aria-hidden="true" className="binders" viewBox={`0 0 ${W} ${H}`}>
      <path className="arc" d={`M0 ${LEFT}Q${W / 2} ${PEAK} ${W} ${RIGHT}Q${W / 2} ${PEAK + 30} 0 ${LEFT}`} />
      {ROW.map(([w, colour], i) => {
        const left = x
        x += w + GAP
        const top = Math.round(Math.max(arc(left), arc(left + w)) + 34)
        const mid = left + w / 2
        const label = Math.min(74, (H - top) * 0.32)
        return (
          <g key={i}>
            <path className={`b-${colour}`} d={`M${left} ${H}V${top + 4}q0-4 4-4h${w - 8}q4 0 4 4V${H}z`} />
            <rect className="b-label" height={Math.round(label)} width={w - 20} x={left + 10} y={top + 20} />
            <path className="b-lines" d={`M${left + 16} ${top + 34}h${w - 32}M${left + 16} ${top + 44}h${w - 38}`} />
            <circle className="b-hole" cx={mid} cy={H - 34} r="9" />
          </g>
        )
      })}
    </svg>
  )
}
