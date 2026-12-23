import React from 'react'
import { getCompany } from '@/data/site'
import type { OfferData } from '@/types'
import { A, joined } from './Md'

/** The last band of every page: phone, an e-mail that lists what to fill in, and the firm's own form. */
export async function Offer({ title = 'Cereți ofertă', subject, fields, form }: OfferData) {
  const c = await getCompany()
  const body = ['Bună ziua,', '', 'Aș dori o ofertă pentru:', '', ...fields.map((f) => `${f}: `), '', 'Firma și telefonul meu: '].join('\r\n')
  return (
    <section className="offer" id="oferta">
      <div className="wrap offer-grid">
        <div>
          <h2>{joined(title)}</h2>
          <p>Spuneți-ne din primul mesaj:</p>
          <ul className="offer-fields">
            {fields.map((f) => (
              <li key={f}>{joined(f)}</li>
            ))}
          </ul>
        </div>
        <div className="offer-ways">
          <p className="offer-phones">
            <a href={c.phone.href}>{c.phone.label}</a>
            <a href={c.mobile.href}>{c.mobile.label}</a>
          </p>
          <p className="actions">
            <a className="btn btn-white" href={`mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}>
              Scrieți un e-mail
            </a>
            <A className="btn btn-line" href={form ?? c.form}>
              Formularul firmei
            </A>
          </p>
          <p>
            {c.email}
            <br />
            {joined(`${c.street}, ${c.town}`)}
          </p>
        </div>
      </div>
    </section>
  )
}
