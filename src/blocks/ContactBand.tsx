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
          <h2>Cereți o ofertă</h2>
          <p>
            Sunați sau scrieți la <a href={`mailto:${c.email}`}>{c.email}</a>.
          </p>
        </div>
        <p className="band-phone">
          <Phone href={c.phoneHref} number={c.phone} />
          <Phone href={c.mobileHref} number={c.mobile} />
        </p>
      </div>
    </section>
  )
}
