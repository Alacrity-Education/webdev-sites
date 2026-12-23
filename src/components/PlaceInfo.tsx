import React from 'react'
import { getPlace } from '@/data/site'
import type { PlaceId } from '@/types'
import { tel } from '@/utilities/siteMetadata'
import { Status, Week } from './Hours'

export const Phones: React.FC<{ phones: string[] }> = ({ phones }) => (
  <ul className="phones">
    {phones.map((p) => (
      <li key={p}>
        <a href={tel(p)}>{p}</a>
      </li>
    ))}
  </ul>
)

/** Address, usual hours and phones of the shop or the workshop. */
export async function PlaceInfo({ id }: { id: PlaceId }) {
  const p = await getPlace(id)
  return (
    <div className="place-info">
      <Status ask={p.ask} hours={p.hours} />
      <p className="address">
        {p.street}, {p.city}
        <br />
        <a className="map" href={p.map}>
          Caută adresa pe Google Maps
          <span aria-hidden="true" className="ext">
            {'\u2060\u00a0↗'}
          </span>
          <span className="sr"> (pe alt site)</span>
        </a>
      </p>
      <Week hours={p.hours} rows={p.rows} />
      <div>
        <p>Sună înainte de vizită:</p>
        <Phones phones={p.phones} />
      </div>
    </div>
  )
}
