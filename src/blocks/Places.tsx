import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'
import type { Contact } from '@/types'
import { Section, type SectionProps } from './Section'

/** Address, phones and e-mail of the showroom, the factory, or both side by side. */
export async function Places({ only, ...section }: SectionProps & { only?: keyof Contact }) {
  const c = await getContact()
  const shown = only ? [c[only]] : [c.showroom, c.factory]
  return (
    <Section {...section}>
      <div className={only ? 'places places-one' : 'places'}>
        {shown.map((p) => (
          <div key={p.name}>
            {!only && <h2>{p.name}</h2>}
            <dl className="facts">
              <div>
                <dt>Adresă</dt>
                <dd>
                  {p.address.map((l) => (
                    <span className="line" key={l}>
                      {joined(l)}
                    </span>
                  ))}
                  <span className="line">
                    <A href={p.map}>Caută adresa în Google Maps</A>
                  </span>
                  <span className="line">
                    <A href={p.officialMap}>Harta de pe site-ul firmei</A>
                  </span>
                </dd>
              </div>
              <div>
                <dt>Telefon</dt>
                <dd>
                  {p.phones.map((t) => (
                    <a className="line" href={t.href} key={t.href}>
                      {t.label}
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Fax</dt>
                <dd>{p.fax}</dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a href={`mailto:${p.email}`}>{p.email}</a>
                </dd>
              </div>
              {p.hours && (
                <div>
                  <dt>Program</dt>
                  <dd>{joined(p.hours)}</dd>
                </div>
              )}
            </dl>
          </div>
        ))}
      </div>
    </Section>
  )
}
