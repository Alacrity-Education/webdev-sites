import React from 'react'
import type { Hero } from '@/types'

const ICONS = {
  drop: 'M12 3c3.600 4.600 6 7.700 6 11a6 6 0 0 1-12 0c0-3.300 2.400-6.400 6-11zM9 14.500a3 3 0 0 0 3 3',
  flask: 'M9 3h6M10 3v6.500L4.800 18.500A1.700 1.700 0 0 0 6.300 21h11.400a1.700 1.700 0 0 0 1.500-2.500L14 9.500V3M7.200 15h9.600',
  dish: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.500 7a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zM15 11a2.200 2.200 0 1 0 0 4.400 2.200 2.200 0 0 0 0-4.400zM9 14.500a1.100 1.100 0 1 0 0 2.200 1.100 1.100 0 0 0 0-2.200z',
  tube: 'M8 3h8M9 3v15a3 3 0 0 0 6 0V3M9 11h6',
}
/** Upper left, upper right, lower left, lower right. */
const CORNERS = [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const

/** The laboratory's sign, large: each quarter opens one group of tests. */
export const Diamond: React.FC<{ parts: NonNullable<Hero['diamond']> }> = ({ parts }) => (
  <nav aria-label="Grupe de analize" className="diamond">
    <svg viewBox="-230 -230 460 460">
      {parts.map((p, i) => {
        const [x, y] = CORNERS[i]!
        return (
          <a href={p.href} key={p.href}>
            <path className="quarter" d={`M${13 * x} ${13 * y}H${215 * x}L${13 * x} ${215 * y}Z`} />
            <g transform={`translate(${x < 0 ? -84 : 24} ${y < 0 ? -118 : 58}) scale(2.5)`}>
              <path className="icon" d={ICONS[p.icon]} />
            </g>
            <text textAnchor={x < 0 ? 'end' : 'start'} x={24 * x} y={y < 0 ? -26 : 44}>
              {p.label}
            </text>
          </a>
        )
      })}
    </svg>
  </nav>
)
