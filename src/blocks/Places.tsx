import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The three addresses side by side, then the phones and e-mail they share. */
export async function Places({ short, ...section }: SectionProps & { short?: boolean }) {
  const { places, phones, fax, email } = await getContact()
  return (
    <Section {...section}>
      <ul className="places">
        {places.map((p) => (
          <li key={p.name}>
            <h3>{p.name}</h3>
            {p.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              <A href={p.map.href}>{p.map.label}</A>
            </p>
            {!short && p.note && <p className="muted">{joined(p.note)}</p>}
          </li>
        ))}
      </ul>
      <dl className="facts">
        <div>
          <dt>Telefon</dt>
          <dd>
            {phones.map((t) => (
              <a className="line" href={t.href} key={t.href}>
                {t.label}
              </a>
            ))}
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${email}`}>{email}</a>
          </dd>
        </div>
        <div>
          <dt>Fax</dt>
          <dd>{fax}</dd>
        </div>
      </dl>
    </Section>
  )
}
