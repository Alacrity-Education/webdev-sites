import React from 'react'
import { A } from '@/components/Md'
import { Phone } from '@/components/Phone'
import { getCompany } from '@/data/site'
import { Section } from './Section'

/** Both offices, each with a plan of the streets around it. */
export async function Offices({ credit, source }: { credit: string; source?: string }) {
  const c = await getCompany()
  return (
    <Section source={source}>
      <div className="offices">
        {c.offices.map((o) => (
          <div id={o.id} key={o.id}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={o.drawingAlt} height={900} src={o.drawing} width={1400} />
            <h2>{o.city}</h2>
            <p>{o.role}</p>
            <p className="offices-phone">
              <Phone office={o} />
            </p>
            <p>
              Fax: același număr
              <br />
              E-mail: <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>
              {o.street}
              <br />
              {o.place}
            </p>
            <p>
              <A href={o.map}>Deschide punctul în Google Maps</A>
            </p>
          </div>
        ))}
      </div>
      <p className="source">{credit}</p>
    </Section>
  )
}
