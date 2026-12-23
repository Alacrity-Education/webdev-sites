import React from 'react'
import { getContact } from '@/data/site'
import { Section, type SectionProps } from './Section'

export async function ContactList(section: SectionProps) {
  const c = await getContact()
  return (
    <Section {...section}>
      <dl className="contact">
        <div>
          <dt>Telefon</dt>
          {c.phones.map((p) => (
            <dd key={p.href}>
              <a className="big" href={p.href}>
                {p.label}
              </a>
            </dd>
          ))}
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a className="big" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </dd>
        </div>
        <div>
          <dt>Fax</dt>
          <dd className="big">{c.fax}</dd>
        </div>
      </dl>
    </Section>
  )
}
