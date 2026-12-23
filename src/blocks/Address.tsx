import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** Address, phones, e-mail and the company's other official channels. */
export async function Address(section: SectionProps) {
  const { company, address, map, phones, email, facebook, form } = await getContact()
  return (
    <Section {...section}>
      <dl className="facts">
        <div>
          <dt>Telefon</dt>
          <dd className="phones">
            {phones.map((t) => (
              <a href={t.href} key={t.href}>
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
          <dt>Adresă</dt>
          <dd>
            <span className="line">{company}</span>
            {address.map((l) => (
              <span className="line" key={l}>
                {joined(l)}
              </span>
            ))}
            <A href={map.href}>{map.label}</A>
          </dd>
        </div>
        <div>
          <dt>Online</dt>
          <dd>
            <span className="line">
              <A href={form}>Formularul de contact al firmei</A>
            </span>
            <span className="line">
              <A href={facebook}>Pagina de Facebook</A>
            </span>
          </dd>
        </div>
      </dl>
    </Section>
  )
}
