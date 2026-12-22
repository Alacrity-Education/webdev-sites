import React from 'react'

type Kind = 'one' | 'battery' | 'large'

/** x, y, length and height of every tank, on a 240 × 96 ground. */
const TANKS: Record<Kind, [number, number, number, number][]> = {
  one: [[0, 52, 74, 30]],
  battery: [
    [0, 52, 74, 30],
    [83, 52, 74, 30],
    [166, 52, 74, 30],
  ],
  large: [[0, 14, 240, 62]],
}

/** How many tanks and how large: the difference between the three kinds of installation. */
export const TankDrawing: React.FC<{ kind: Kind }> = ({ kind }) => (
  <svg aria-hidden="true" className={`tanks tanks-${kind}`} viewBox="-2 0 244 96">
    {TANKS[kind].map(([x, y, w, h]) => (
      <g key={x}>
        <path className="tanks-leg" d={`M${x + w * 0.2} ${y + h * 0.7}h${w * 0.1}V92h${-w * 0.1}zM${x + w * 0.7} ${y + h * 0.7}h${w * 0.1}V92h${-w * 0.1}z`} />
        <path className="tanks-body" d={`M${x + w / 2 - 5} ${y - 6}h10v7h-10z`} />
        <rect className="tanks-body" height={h} rx={h * 0.42} width={w} x={x} y={y} />
        <path className="tanks-band" d={`M${x + h * 0.3} ${y + h * 0.66}H${x + w - h * 0.3}`} />
      </g>
    ))}
    <path className="tanks-ground" d="M-2 93H242" />
  </svg>
)
