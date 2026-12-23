import Link from 'next/link'
import React from 'react'
import { getServices } from '@/data/site'
import { Icon } from './Icon'
import { joined } from './Md'

/** Seven services, seven cells: the hexagon of the logo repeated. A plain list on phones. */
export const Comb: React.FC = async () => (
  <nav aria-label="Servicii" className="comb">
    <svg aria-hidden="true" className="comb-lines" viewBox="0 0 250 260">
      {[
        [225, 0],
        [225, 86.600],
        [225, 173.200],
        [300, 43.300],
        [300, 129.900],
        [0, -43.300],
        [150, -43.300],
        [150, 216.500],
        [0, 216.500],
        [300, 216.500],
        [300, -43.300],
        [375, 0],
        [375, 86.600],
        [375, 173.200],
      ].map(([x, y]) => (
        <path d="M27 3.500h46l23.500 39.800-23.500 39.800H27L3.500 43.300z" key={`${x} ${y}`} transform={`translate(${x} ${y})`} />
      ))}
    </svg>
    <ul>
      {(await getServices()).map((s) => (
        <li key={s.id}>
          <Link href={s.href ?? `/servicii#${s.id}`}>
            <Icon name={s.icon} />
            <span>{joined(s.short)}</span>
          </Link>
        </li>
      ))}
    </ul>
  </nav>
)
