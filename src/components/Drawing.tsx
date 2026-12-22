import React from 'react'
import type { Piece } from '@/types'

const COS = Math.cos(Math.PI / 6)

/**
 * A stone drawn in isometric view. Every drawing uses the same scale (--u pixels
 * for one published unit), so pieces can be compared by eye. When the length is a
 * range, the shortest piece is solid and the longest is dashed.
 */
export const Drawing: React.FC<{ piece: Piece }> = ({ piece: { width: d, height: h, length: l, lengthMax } }) => {
  const long = lengthMax ?? l
  const at = (x: number, y: number, z: number) =>
    `${((x - y) * COS).toFixed(2)},${((x + y) / 2 - z).toFixed(2)}`
  const face = (...points: [number, number, number][]) => points.map((p) => at(...p)).join(' ')
  const w = (long + d) * COS + 1
  const tall = (long + d) / 2 + h + 1
  return (
    <svg
      aria-hidden="true"
      className="drawing"
      style={{ width: `calc(${w.toFixed(2)} * var(--u))` }}
      viewBox={`${(-d * COS - 0.5).toFixed(2)} ${-h - 0.5} ${w.toFixed(2)} ${tall}`}
    >
      {long > l && (
        <g className="dash">
          <polygon points={face([l, 0, h], [long, 0, h], [long, d, h], [l, d, h])} />
          <polygon points={face([l, d, h], [long, d, h], [long, d, 0], [l, d, 0])} />
          <polygon points={face([long, 0, h], [long, d, h], [long, d, 0], [long, 0, 0])} />
        </g>
      )}
      <polygon className="top" points={face([0, 0, h], [l, 0, h], [l, d, h], [0, d, h])} />
      <polygon className="front" points={face([0, d, h], [l, d, h], [l, d, 0], [0, d, 0])} />
      <polygon className="side" points={face([l, 0, h], [l, d, h], [l, d, 0], [l, 0, 0])} />
    </svg>
  )
}
