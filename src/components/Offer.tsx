import React from 'react'
import { getContact, mailTo } from '@/data/site'

/** An invitation to ask about the cost of consumables, with the two ways to do it. */
export async function Offer() {
  const c = await getContact()
  return (
    <section className="offer" id="evaluare">
      <div className="wrap">
        <div>
          <h2>Costul materialelor consumabile</h2>
          <p>Întrebați-ne despre evaluarea costurilor cu materialele consumabile ale camerei curate.</p>
        </div>
        <p className="actions">
          <a className="btn" href={c.phone.href}>
            Sunați: {c.phone.label}
          </a>
          <a className="btn btn-line" href={mailTo(c.email, 'Evaluarea costurilor')}>
            Scrieți un e-mail
          </a>
        </p>
      </div>
    </section>
  )
}
