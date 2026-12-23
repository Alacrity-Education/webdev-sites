import React from 'react'

/** A Duma-Board sill cut through, its depth drawn to scale: one unit is one millimetre. */
export const sillPath = (depth: number) => `M0 0H${depth}V6H${depth - 12}V20H12V42Q12 46 8 46H4Q0 46 0 42z`

export const SillRooms: React.FC<{ depth: number }> = ({ depth }) => {
  const n = Math.round((depth - 24) / 32)
  const step = (depth - 24) / n
  return <path className="sill-rooms" d={Array.from({ length: n - 1 }, (_, i) => `M${(12 + step * (i + 1)).toFixed(1)} 3V17`).join('')} />
}

/** The six published depths, one under another. */
export const SillStack: React.FC<{ depths: number[] }> = ({ depths }) => (
  <svg aria-hidden="true" className="sill-stack" viewBox={`-4 -4 408 ${depths.length * 58}`}>
    {depths.map((d, i) => (
      <g key={d} transform={`translate(0 ${i * 58})`}>
        <path className="sill-body" d={sillPath(d)} />
        <SillRooms depth={d} />
      </g>
    ))}
  </svg>
)
