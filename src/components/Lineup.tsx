import Link from 'next/link'
import React from 'react'
import { countOf, getFleet } from '@/data/fleet'
import { Drawing } from './Drawing'

/** The ten machine types standing in a row; each one opens its part of the hire list. */
export async function Lineup() {
  const groups = await getFleet()
  return (
    <nav aria-label="Tipuri de utilaje" className="lineup">
      <ul>
        {groups.map((g) => (
          <li key={g.id}>
            <Link href={`/portofoliu#${g.id}`}>
              <Drawing group={g} />
              <span className="lineup-label">
                {g.title} <span className="count">{countOf(g)} buc.</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="wrap">Utilaje fabricate între 2006 și 2017. Sunați ca să aflați ce este disponibil.</p>
    </nav>
  )
}
