import React from 'react'
import { getCompany } from '@/data/site'

/** The last band of every page except Contact. */
export async function ContactBand() {
  const c = await getCompany()
  return (
    <section className="contact-band">
      <div className="wrap">
        <h2>Talk to the office</h2>
        <p className="band-phone">
          <a className="nowrap" href={`tel:${c.phoneHref}`}>
            {c.phone}
          </a>
        </p>
        <p>
          <a href={`mailto:${c.email}`}>{c.email}</a>
          <br />
          {c.street}, {c.city}
        </p>
      </div>
    </section>
  )
}
