import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** Address and phones; the full version adds fax and registration numbers. */
export async function ContactBlock({ short, ...section }: SectionProps & { short?: boolean }) {
  const c = await getContact()
  return (
    <Section {...section}>
      <div className="contact">
        <div>
          <h3>Telefon</h3>
          {c.phones.map((t) => (
            <a className="contact-phone" href={t.href} key={t.href}>
              {t.label}
            </a>
          ))}
        </div>
        <div>
          <h3>Adresă</h3>
          {c.address.map((l) => (
            <p key={l}>{joined(l)}</p>
          ))}
          <p>
            <A href={c.map.href}>{c.map.label}</A>
          </p>
        </div>
        <div>
          <h3>E-mail</h3>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          {!short && <p>Fax {c.fax}</p>}
        </div>
        {!short && (
          <div>
            <h3>Firma</h3>
            <p>{c.company}</p>
            <p>Reg. com. {c.register}</p>
            <p>CUI {c.tax}</p>
          </div>
        )}
      </div>
      {short && <p className="note">Telefonați înainte să veniți, ca să ne găsiți la sediu.</p>}
    </Section>
  )
}
