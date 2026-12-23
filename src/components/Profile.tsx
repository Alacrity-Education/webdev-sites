import React from 'react'
import type { Rim } from '@/types'

/** The cross-section of a rim, from the company's drawing. One unit is one millimetre, so every rim has the same scale. */
export const Profile: React.FC<{ rim: Rim; dims?: boolean }> = ({ rim: { slug, name, profile: p }, dims }) => {
  const shape = (x: number, y: number) => <use height={p.height} href={`/profiles.svg#${slug}`} width={p.outer} x={x} y={y} />
  if (!dims)
    return (
      <svg aria-hidden="true" className="profile" viewBox="0 0 32 30">
        {shape((32 - p.outer) / 2, 29.5 - p.height)}
      </svg>
    )
  const [left, base] = [24 - p.outer / 2, 34]
  const [l, r] = [24 - p.inner / 2, 24 + p.inner / 2]
  return (
    <svg
      aria-label={`Cross-section of ${name}: ${p.height} mm high, ${p.inner} mm wide inside, ${p.outer} mm wide outside`}
      className="profile"
      role="img"
      viewBox="0 0 46 44"
    >
      {shape(left, base - p.height)}
      <g className="dims">
        <path d={`M${left - 3} ${base - p.height}V${base}m-1 0h2m-2 ${-p.height}h2`} />
        <path d={`M${l} ${base - 1.6}H${r}m0 -1v2M${l} ${base - 2.6}v2`} />
        <path d={`M${left} ${base + 3}h${p.outer}m0 -1v2m${-p.outer} -2v2`} />
      </g>
      <text textAnchor="end" x={left - 4.5} y={base - p.height / 2 + 1}>
        {p.height}
      </text>
      <text textAnchor="middle" x="24" y={base - 2.8}>
        {p.inner}
      </text>
      <text textAnchor="middle" x="24" y={base + 7}>
        {p.outer}
      </text>
    </svg>
  )
}
