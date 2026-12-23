import React from 'react'
import { getCompany } from '@/data/site'
import { tel, whatsapp } from '@/utilities/siteMetadata'

/** Closing strip of the furniture pages: how to order. */
export const Ask = async () => {
  const c = await getCompany()
  return (
    <section className="ask">
      <div className="wrap">
        <div>
          <h2>V-ați ales modelul?</h2>
          <p>Sunați sau scrieți pe WhatsApp pentru preț, dimensiuni și disponibilitate. În județul Sălaj transportul este gratuit; confirmați când sunați.</p>
        </div>
        <p className="actions">
          <a className="btn" href={tel(c.phone)}>
            Sunați {c.phone}
          </a>
          <a className="btn btn-line" href={whatsapp(c.phone, 'Bună ziua! Sunt interesat de un produs de pe pagina dvs.')}>
            Scrieți pe WhatsApp
          </a>
        </p>
      </div>
    </section>
  )
}
