import React from 'react'
import { getCompany } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'

/** Closing strip of the furniture pages: how to get a price. */
export const Ask = async () => {
  const c = await getCompany()
  const phone = c.mobiles[0]!
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>Doriți o ofertă de preț?</h2>
          <p>Spuneți-ne ce model vă place și dimensiunile aproximative ale spațiului. Prețul depinde de materialele și accesoriile alese.</p>
        </div>
        <p className="actions">
          <a className="btn" href={tel(phone)}>
            Sunați {phone}
          </a>
          <a className="btn btn-line" href={`mailto:${c.email}?subject=${encodeURIComponent('Ofertă de mobilier la comandă')}`}>
            Scrieți un e-mail
          </a>
        </p>
      </div>
    </section>
  )
}
