import React from 'react'
import { A } from '@/components/Md'
import { getCompany } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'
import { Section } from './Section'

/** Who to call, where to write and where to come. */
export async function Contact() {
  const c = await getCompany()
  return (
    <Section>
      <div className="contact">
        <div>
          <h2>Telefon și e-mail</h2>
          {c.people.map((p) => (
            <p key={p.phone}>
              {p.role}: {p.name}
              <a className="phone big" href={tel(p.phone)}>
                {p.phone}
              </a>
            </p>
          ))}
          <p>
            E-mail
            <a className="phone big" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </p>
          <p>
            <A href={c.whatsapp}>Scrieți pe WhatsApp</A>
          </p>
        </div>
        <div>
          <h2>Adresa</h2>
          <address>
            {c.name}
            {c.address.map((l) => (
              <span className="line" key={l}>
                {l}
              </span>
            ))}
          </address>
          <p>
            <A href={c.map}>Vedeți firma pe Google Maps</A>
          </p>
        </div>
      </div>
    </Section>
  )
}
