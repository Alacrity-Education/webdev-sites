import React from 'react'
import { getCompany } from '@/data/site'

/** The last band of every page except Contact. */
export async function ContactBand() {
  const c = await getCompany()
  return (
    <section className="contact-band">
      <div className="wrap">
        <div>
          <h2>Cereți o ofertă</h2>
          <p>Spuneți ce doriți să evaluați și la ce folosește raportul.</p>
        </div>
        <div>
          <p className="band-phone">
            <a className="nowrap" href={`tel:${c.phoneHref}`}>
              {c.phone}
            </a>
          </p>
          <p>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
        <p>
          {c.street}
          <br />
          {c.city}
          <br />
          Sunați înainte de a veni la birou.
        </p>
      </div>
    </section>
  )
}
