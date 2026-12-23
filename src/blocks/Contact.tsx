import React from 'react'
import { A } from '@/components/Md'
import { Phone } from '@/components/Phone'
import { getCompany } from '@/data/site'
import { Section } from './Section'

/** Phone and e-mail first, then the two addresses. */
export async function Contact({ missing }: { missing?: string }) {
  const c = await getCompany()
  return (
    <Section missing={missing}>
      <div className="contact">
        <div className="contact-main">
          <h2>Telefon și fax</h2>
          <p className="contact-phone">
            <Phone company={c} />
          </p>
          <h2>E-mail</h2>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
        <div>
          <h2>{c.work.label}</h2>
          <p>
            {c.work.street}
            <br />
            {c.work.place}, 120144
          </p>
          <p>
            <A href={c.map}>Vedeți locul pe hartă</A>
          </p>
        </div>
        <div>
          <h2>{c.seat.label}</h2>
          <p>
            {c.seat.street}
            <br />
            {c.seat.place}
          </p>
        </div>
      </div>
    </Section>
  )
}
