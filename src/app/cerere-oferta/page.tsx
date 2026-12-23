import type { Metadata } from 'next'
import React from 'react'
import { Mail, Out, PageHead, Photo, PlaceFacts, Tel } from '@/components/Bits'
import { emails, phones, privacy, quoteForm } from '@/site/company'

export const metadata: Metadata = {
  title: 'Cerere ofertă pentru piese auto',
  description: 'Ce date pregătiți pentru o ofertă de piese auto și unde găsiți magazinul: Str. General Grigore Bălan nr. 32, Bistrița.',
}

export default function Quote() {
  return (
    <>
      <PageHead title="Cerere ofertă pentru piese auto">
        <p>Completați formularul firmei sau sunați la magazin. Aveți nevoie de datele de mai jos.</p>
        <div className="buttons">
          <Out className="button" href={quoteForm}>
            Deschideți formularul
          </Out>
          <Tel className="button plain" to={phones.shop}>
            Magazin:{' '}
          </Tel>
        </div>
      </PageHead>
      <section className="wrap split first">
        <div>
          <h2>Date obligatorii în formular</h2>
          <ul className="list">
            <li>marca și modelul</li>
            <li>anul fabricației</li>
            <li>
              cilindreea, în <span className="nb">cm³</span>
            </li>
            <li>
              puterea, în <span className="nb">kW</span>
            </li>
            <li>
              seria de șasiu, <span className="nb">17 caractere</span>
            </li>
            <li>adresa dumneavoastră de e-⁠mail</li>
          </ul>
        </div>
        <div>
          <h2>Dacă le aveți</h2>
          <ul className="list">
            <li>denumirea piesei sau codul scris pe ea</li>
            <li>tipul motorului și combustibilul</li>
            <li>poze cu piesa căutată sau o copie după C.I.</li>
            <li>numărul de telefon, dacă vreți să fiți sunat</li>
          </ul>
          <p>
            Datele din formular ajung la <Mail to={emails.office} /> și se șterg automat după <span className="nb">30 de zile</span>.{' '}
            <Out href={privacy}>Politica de confidențialitate</Out>
          </p>
        </div>
      </section>
      <section className="tint" id="magazin">
        <div className="wrap split">
          <div>
            <h2>Localizare magazin</h2>
            <PlaceFacts of="shop" />
          </div>
          <figure>
            <Photo name="shop" />
            <figcaption>Magazinul, în februarie 2012</figcaption>
          </figure>
        </div>
      </section>
    </>
  )
}
