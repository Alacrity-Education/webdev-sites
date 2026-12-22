import React from 'react'

/** The four petals of the institution's logo, redrawn as vectors. */
export const PETALS = [
  { d: 'M50 50C50 24 30 4 4 4C4 30 24 50 50 50Z', fill: '#0b3aa6' },
  { d: 'M50 50C50 24 70 4 96 4C96 30 76 50 50 50Z', fill: '#d8202a' },
  { d: 'M50 50C50 76 30 96 4 96C4 70 24 50 50 50Z', fill: '#f5d90a' },
  { d: 'M50 50C50 76 70 96 96 96C96 70 76 50 50 50Z', fill: '#0c7a3d' },
]
export function Mark({ size = 48, className }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} height={size} viewBox="0 0 100 100" width={size}>
      {PETALS.map((p) => (
        <path d={p.d} fill={p.fill} key={p.fill} />
      ))}
    </svg>
  )
}
