import React from 'react'
import { getCompany } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'

/** Closing strip: how to ask for a model or an order. */
export const Ask = async () => {
  const { company } = await getCompany()
  const phone = company.phones[0]!
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>Vreți o comandă sau un preț?</h2>
          <p>Spuneți-ne modelul din catalog, dimensiunile și culoarea dorită.</p>
        </div>
        <p className="actions">
          <a className="btn" href={tel(phone)}>
            Sunați {phone}
          </a>
          <a className="btn btn-line" href={`mailto:${company.email}?subject=${encodeURIComponent('Comandă de mobilă')}`}>
            Scrieți un e-mail
          </a>
        </p>
      </div>
    </section>
  )
}
