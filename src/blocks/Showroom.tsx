import React from 'react'
import { joined } from '@/components/Md'
import { getCompany } from '@/data/site'
import { askHref, tel } from '@/utilities/siteMetadata'

/** The blue band at the end of every page: where to see the stones and whom to call. */
export async function Showroom() {
  const c = await getCompany()
  return (
    <section className="showroom">
      <div className="wrap">
        <h2>Vedeți piatra de aproape, la showroomul din Brașov</h2>
        <address>{joined(c.address)}</address>
        <p className="showroom-phone">
          <a href={tel(c.phone)}>{c.phone}</a>
        </p>
        <p className="actions">
          <a className="btn" href={askHref(c.email)}>
            Cereți o ofertă prin e-mail
          </a>
        </p>
        <p>Sunați înainte de vizită.</p>
      </div>
    </section>
  )
}
