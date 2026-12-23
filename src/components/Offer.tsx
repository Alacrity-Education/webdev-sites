import React from 'react'
import { getContact, mailTo } from '@/data/site'

/** The firm's free cost evaluation, with the two ways to ask for it. */
export async function Offer() {
  const c = await getContact()
  return (
    <section className="offer" id="evaluare">
      <div className="wrap">
        <div>
          <h2>Evaluare gratuită a costurilor</h2>
          <p>LUSOR vă evaluează gratuit costurile cu materialele consumabile ale camerei curate, în funcție de beneficii. Sunați sau scrieți și sunteți contactat.</p>
        </div>
        <p className="actions">
          <a className="btn" href={c.phone.href}>
            Sunați: {c.phone.label}
          </a>
          <a className="btn btn-line" href={mailTo(c.email, 'Evaluare gratuită')}>
            Scrieți un e-mail
          </a>
        </p>
      </div>
    </section>
  )
}
