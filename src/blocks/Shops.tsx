import React from 'react'
import { A } from '@/components/Md'
import { MapFrame } from '@/components/MapFrame'
import { ShopHours } from '@/components/ShopHours'
import { getCompany } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'
import type { Place } from '@/types'
import { Section, type SectionProps } from './Section'

export const directions = (p: Place) => `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`

/** Both shops: address, hours, phone, directions. */
export const Shops = async ({ maps, ...section }: SectionProps & { maps?: boolean }) => {
  const { shops, checked, source } = await getCompany()
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="shops">
        {shops.map((s) => (
          <li className="shop" id={s.id} key={s.id}>
            <H>Magazin {s.name}</H>
            <p className="shop-alias">{s.alias}</p>
            <address>
              <strong>{s.address}</strong>
              <br />
              {s.place}
            </address>
            <ShopHours hours={s.hours} />
            <div className="actions">
              <a className="btn" href={tel(s.phone)}>
                Sunați {s.phone}
              </a>
              <A className="btn btn-line" href={directions(s)}>
                Traseu
              </A>
              {maps && <MapFrame place={s} title={`magazin ${s.name}`} />}
            </div>
          </li>
        ))}
      </ul>
      <p className="source">
        Program de pe <A href={source}>pagina oficială de contact</A>, verificat la {checked}. Pentru sărbători și duminici, sunați înainte.
      </p>
    </Section>
  )
}
