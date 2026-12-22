import React from 'react'
import type { Contact } from '@/types'
import { A, joined } from './Md'

/** The two addresses, as the company lists them. */
export const Places: React.FC<{ places: Contact['places']; map?: boolean }> = ({ places, map }) => (
  <ul className="places">
    {places.map((p) => (
      <li key={p.street}>
        <strong>{joined(p.street)}</strong>
        <br />
        {joined(p.area)}
        {map && (
          <>
            <br />
            <A href={p.map}>Căutați adresa pe hartă</A>
          </>
        )}
      </li>
    ))}
  </ul>
)
