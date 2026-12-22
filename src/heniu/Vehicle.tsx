import React from 'react'
import type { Category } from './types'

/** Side views at one scale: a unit is 10 cm, the wheels stand on y = 36. */
const LENGTH = { B: 46, C: 86, CE: 172, D: 120 } as const

const Wheel: React.FC<{ x: number; r?: number }> = ({ x, r = 5 }) => (
  <>
    <circle className="v-gap" cx={x} cy={36 - r} r={r + 1.2} />
    <circle className="v-tyre" cx={x} cy={36 - r} r={r} />
    <circle className="v-body" cx={x} cy={36 - r} r={r * 0.42} />
  </>
)

/** A lorry facing right, 86 units long from x = 0. */
const Lorry = () => (
  <>
    <rect className="v-body" height="25" rx="1" width="60" x="0" y="2" />
    <rect className="v-body" height="3" width="80" x="2" y="28" />
    <path className="v-body" d="M62.5 31V9.5Q62.5 6 66 6h13.6q2.6 0 3.2 2.6L86 20v11z" />
    <path className="v-glass" d="M71 18V10h8.2l2.2 8z" />
    <Wheel x={14} />
    <Wheel x={74} />
  </>
)

const shapes: Record<Category['code'], React.ReactNode> = {
  B: (
    <>
      <path
        className="v-body"
        d="M1 32v-3.6q0-1.6 2-1.8l7-.6 5.4-4.1q1-.8 2.8-.8H27q1.7 0 2.8.9l5.2 4 6.6 1q3.4.6 3.4 3.2V32q0 1.2-1.2 1.2H2.2Q1 33.2 1 32z"
      />
      <path className="v-glass" d="M13.6 26l4-3h4.6v3zM23.8 26v-3h3.4l4.2 3z" />
      <Wheel r={3.1} x={10} />
      <Wheel r={3.1} x={36} />
    </>
  ),
  C: <Lorry />,
  CE: (
    <>
      <rect className="v-body" height="25" rx="1" width="74" x="0" y="2" />
      <rect className="v-body" height="3" width="70" x="2" y="28" />
      <rect className="v-body" height="1.6" width="18" x="70" y="29" />
      <Wheel x={14} />
      <Wheel x={60} />
      <g transform="translate(86)">
        <Lorry />
      </g>
    </>
  ),
  D: (
    <>
      <path className="v-body" d="M1 31V7q0-3 3-3h109q3 0 3.6 3L119 19v12z" />
      <path
        className="v-glass"
        d="M5 9h15v9H5zM22 9h15v9H22zM39 9h15v9H39zM56 9h15v9H56zM73 9h15v9H73zM90 9h9v20h-9zM102 9h11.5l2 9H102z"
      />
      <Wheel x={27} />
      <Wheel x={81} />
    </>
  ),
}

/** Decorative: the category is always written next to it. */
export const Vehicle: React.FC<{ code: Category['code'] }> = ({ code }) => (
  <svg
    aria-hidden="true"
    className="vehicle"
    style={{ '--len': LENGTH[code] } as React.CSSProperties}
    viewBox={`0 0 ${LENGTH[code]} 36`}
  >
    {shapes[code]}
  </svg>
)
