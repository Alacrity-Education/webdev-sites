import React from 'react'
import { getGlobal } from '@/data/site'
import type { Company } from '@/types'
import { joined } from './Md'

/** An e-mail with the lines of the company's contact form, ready to fill in. */
export const offerMail = (email: string, about: string) =>
  `mailto:${email}?subject=${encodeURIComponent(`Cerere de ofertă: ${about}`)}&body=${encodeURIComponent('Nume:\r\nFirma:\r\nTelefon:\r\nMesaj:\r\n')}`

/** The end of every page: phone and a prepared e-mail, on the red sheet of the first screen. */
export async function Offer({ about }: { about: string }) {
  const c = await getGlobal<Company>('company')
  return (
    <section className="offer-wrap">
      <div className="wrap">
        <div className="offer">
          <div>
            <h2>Cereți o ofertă</h2>
            <p>{joined('Consultanța pentru alegerea utilajului este gratuită. Modelele disponibile, dotările și prețul se confirmă la telefon sau prin e-mail.')}</p>
          </div>
          <p className="offer-ways">
            <a className="offer-tel" href={c.tel}>
              {c.phone}
            </a>
            <a className="btn" href={offerMail(c.email, about)}>
              Scrieți un e-mail
            </a>
            <span>{c.email}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
