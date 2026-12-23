import React from 'react'

/** DIN EN 612 sizes in mm, from the company's table of dimensions: bead d1, back edge f1, opening d2 or a1 x b1. */
export const HALF_ROUND: Record<number, { d1: number; f1: number; d2: number }> = {
  20: { d1: 16, f1: 8, d2: 80 },
  25: { d1: 18, f1: 10, d2: 106 },
  28: { d1: 18, f1: 11, d2: 127 },
  33: { d1: 20, f1: 11, d2: 153 },
  40: { d1: 20, f1: 11, d2: 192 },
  50: { d1: 20, f1: 21, d2: 250 },
}
export const RECTANGULAR: Record<number, { d1: number; f1: number; a1: number; b1: number }> = {
  20: { d1: 16, f1: 8, a1: 42, b1: 70 },
  25: { d1: 18, f1: 10, a1: 55, b1: 85 },
  33: { d1: 20, f1: 10, a1: 75, b1: 120 },
  40: { d1: 20, f1: 10, a1: 90, b1: 150 },
  50: { d1: 20, f1: 20, a1: 110, b1: 200 },
}

/** Cross-section of a gutter. Every drawing uses the same scale: `--mm` in the CSS is the width of one millimetre. */
export const Profile: React.FC<{ size: number; shape?: 'round' | 'square' }> = ({ size, shape = 'round' }) => {
  const p = shape === 'round' ? HALF_ROUND[size]! : RECTANGULAR[size]!
  const b = p.d1 / 2
  const top = -(b + p.f1)
  const width = 'd2' in p ? p.d2 : p.b1
  const bottom = 'd2' in p ? p.d2 / 2 : p.a1 - b
  const body =
    'd2' in p
      ? `V0A${width / 2} ${width / 2} 0 0 1 0 0`
      : `V${bottom - 5}q0 5 -5 5H5q-5 0 -5 -5V0`
  const [x, y, w, h] = [-p.d1 - 2, top - 2, width + p.d1 + 4, bottom - top + 4]
  return (
    <svg aria-hidden="true" className="profile" style={{ '--w': w } as React.CSSProperties} viewBox={`${x} ${y} ${w} ${h}`}>
      <path d={`M${width - 8} ${top + 7}L${width} ${top}${body}A${b} ${b} 0 1 0 ${-b} ${b}`} />
    </svg>
  )
}
