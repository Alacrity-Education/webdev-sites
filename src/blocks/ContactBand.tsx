import React from 'react'
import { Phone } from '@/components/Phone'
import { getCompany } from '@/data/site'

/** The last band of every page except Contact. */
export async function ContactBand() {
  const c = await getCompany()
  return (
    <section className="contact-band">
      <div className="wrap">
        <h2>Aveți un proiect?</h2>
        <p className="band-lines">
          {c.phones.map((p) => (
            <Phone key={p.href} line={p} />
          ))}
          <a href={`mailto:${c.email}`}>{c.email}</a>
        </p>
      </div>
    </section>
  )
}
