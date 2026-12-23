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
          <h2>Vorbiți cu noi</h2>
          <p>
            {c.work.label}: {c.work.street}, {c.work.place}
          </p>
        </div>
        <div>
          <p className="band-phone">
            <Phone company={c} />
          </p>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
