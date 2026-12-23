import React from 'react'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** Phone and e-mail, then the depot and the office. */
export async function Places(section: SectionProps) {
  const c = await getGlobal<Contact>('contact')
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <div className="places">
        {c.places.map((p) => (
          <div key={p.name}>
            <H>{p.name}</H>
            <p>
              <span className="keep">{p.address}</span>
              <br />
              {p.town}
            </p>
            {p.note && <p>{p.note}</p>}
            <p>
              <A href={p.map}>Căutați adresa pe hartă</A>
            </p>
          </div>
        ))}
        <div>
          <H>Telefon și e-mail</H>
          <p>
            <a className="phone" href={c.phoneHref}>
              {c.phone}
            </a>
          </p>
          {c.emails.map((e) => (
            <p key={e}>
              <a href={`mailto:${e}`}>{e}</a>
            </p>
          ))}
        </div>
      </div>
    </Section>
  )
}
