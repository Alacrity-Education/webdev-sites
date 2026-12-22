import React from 'react'

/** x, top of the glass, top of the liquid */
const TUBES = [
  [30, 40, 150],
  [150, 66, 196],
  [270, 92, 226],
  [390, 118, 272],
  [510, 144, 322],
] as const
const W = 84
const BOTTOM = 560

const tube = (x: number, top: number) =>
  `M${x} ${top}V${BOTTOM - W / 2}a${W / 2} ${W / 2} 0 0 0 ${W} 0V${top}z`

/** Test tubes in a rack, in the colours from lab.json: --liquid, --glass, --brand, --accent. */
export const Tubes: React.FC = () => (
  <svg aria-hidden="true" className="tubes" viewBox="0 0 660 580">
    {TUBES.map(([x, top, level]) => (
      <g key={x}>
        <path d={tube(x, top)} fill="var(--glass)" />
        <path d={tube(x, level)} fill="var(--liquid)" />
        <ellipse cx={x + W / 2} cy={level} fill="var(--surface)" rx={W / 2} ry="9" />
        <path d={`M${x + 16} ${top + 28}V${BOTTOM - 50}M${x + 27} ${top + 28}V${BOTTOM - 38}`} stroke="#fff" strokeLinecap="round" strokeOpacity=".55" strokeWidth="5" />
        <rect fill="var(--brand)" height="14" rx="7" width={W + 16} x={x - 8} y={top - 7} />
      </g>
    ))}
    {/* The drop above the last tube, as in the laboratory's own header picture. */}
    <path d="M552 58c12 18 17 27 17 36a17 17 0 0 1-34 0c0-9 5-18 17-36z" fill="var(--accent)" />
    <path d="M538 0h28v30l-9 18h-10l-9-18z" fill="var(--brand)" />
    <rect fill="var(--brand)" height="30" width="660" x="0" y="404" />
    <rect fill="var(--deep)" height="30" width="660" x="0" y="550" />
  </svg>
)
