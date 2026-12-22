import React from 'react'
import { getCompany } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'

/** Closing strip: how to ask for an offer. */
export const Ask = async () => {
  const c = await getCompany()
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>Cereți o ofertă</h2>
          <p>Sunați sau scrieți un e-mail. Puteți trimite linkul unei lucrări și numele culorii care vă plac.</p>
          <p>
            Punct de lucru: {c.street}, {c.city}. Sunați înainte de vizită.
          </p>
        </div>
        <p className="actions">
          {c.mobiles.map((phone, i) => (
            <a className={i ? 'btn btn-line' : 'btn'} href={tel(phone)} key={phone}>
              Sunați {phone}
            </a>
          ))}
          <a className="btn btn-line" href={`mailto:${c.emails[0]}?subject=${encodeURIComponent('Cerere de ofertă')}`}>
            Scrieți un e-mail
          </a>
        </p>
      </div>
    </section>
  )
}
