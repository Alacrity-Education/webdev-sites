import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The two branches side by side. `full` adds fax, e-mail and the map link. */
export async function Places({ full, ...section }: SectionProps & { full?: boolean }) {
  const { places } = await getContact()
  return (
    <Section {...section}>
      <div className="places">
        {places.map((p) => (
          <div className="place" key={p.name}>
            <h3>{p.name}</h3>
            <address>
              <p>{joined(p.address)}</p>
              <p>{joined(`${p.town}, ${p.county}`)}</p>
              <p className="place-phones">
                {p.phones.map((t) => (
                  <a href={t.href} key={t.href}>
                    {t.label}
                  </a>
                ))}
              </p>
              {full && (
                <>
                  <p>Fax: {p.fax}</p>
                  {p.emails.map((e) => (
                    <p key={e}>
                      <a href={`mailto:${e}`}>{e}</a>
                    </p>
                  ))}
                </>
              )}
              <p>
                <A href={p.map.href}>{p.map.label}</A>
              </p>
            </address>
          </div>
        ))}
      </div>
    </Section>
  )
}
