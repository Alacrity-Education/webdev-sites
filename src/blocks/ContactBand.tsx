import React from 'react'
import { Phone } from '@/components/Phone'
import { getCompany } from '@/data/site'

/** The last band of every page except Contact. */
export async function ContactBand() {
  const c = await getCompany()
  return (
    <section className="contact-band">
      <div className="wrap">
        <div>
          <h2>Cere o ofertă</h2>
          <p>
            Sună sau scrie la <a href={`mailto:${c.email}`}>{c.email}</a>.
          </p>
        </div>
        {c.offices.map((o) => (
          <div key={o.id}>
            <h3>{o.city}</h3>
            <p className="band-phone">
              <Phone office={o} />
            </p>
            <p>{o.street}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
