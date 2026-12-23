import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The two addresses side by side, each with its own number, and the e-mail address. */
export async function Places(section: SectionProps) {
  const c = await getContact()
  return (
    <Section {...section}>
      <ul className="places">
        {c.places.map((p) => (
          <li key={p.title}>
            <h3>{p.title}</h3>
            <p>
              {p.address.map((l) => (
                <span className="line" key={l}>
                  {joined(l)}
                </span>
              ))}
            </p>
            <p>
              <a className="big" href={p.phone.href}>
                {p.phone.label}
              </a>
            </p>
            <p>
              <A href={p.mapLink}>Căutați adresa pe hartă</A>
            </p>
          </li>
        ))}
        <li>
          <h3>E-mail</h3>
          <p>
            <a className="mail" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </p>
          <p>Sunați înainte de vizită, ca să știți că vă așteptăm.</p>
        </li>
      </ul>
    </Section>
  )
}

/** What to have ready for an offer; the e-mail opens with these points already written. */
export async function Offer({ list, ...section }: SectionProps & { list: { label: string; hint: string }[] }) {
  const c = await getContact()
  const body = ['Bună ziua,', '', 'Aș dori o ofertă pentru:', ...list.map((l) => `${l.label}: `), 'Telefon: ', '', 'Mulțumesc.'].join('\r\n')
  return (
    <Section {...section}>
      <dl className="facts">
        {list.map((l) => (
          <div key={l.label}>
            <dt>{l.label}</dt>
            <dd>{joined(l.hint)}</dd>
          </div>
        ))}
      </dl>
      <p className="actions">
        <a className="btn" href={`mailto:${c.email}?subject=${encodeURIComponent('Cerere de ofertă')}&body=${encodeURIComponent(body)}`}>
          Scrieți e-mailul
        </a>
        {c.places.map((p) => (
          <a className="btn btn-line" href={p.phone.href} key={p.title}>
            {p.phone.label}
          </a>
        ))}
      </p>
    </Section>
  )
}
