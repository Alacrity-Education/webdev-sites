import React from 'react'
import { getContact } from '@/data/site'

/** How to order, on every category and product page. `subject` fills in the e-mail. */
export const OrderBar = async ({ title, subject }: { title: string; subject: string }) => {
  const c = await getContact()
  return (
    <aside className="order-bar">
      <h2>{title}</h2>
      <p>Pentru preț, ambalajele de acum și disponibilitate, sunați sau scrieți. Citiți eticheta înainte de folosire.</p>
      <p className="actions">
        <a className="btn" href={c.mobileHref}>
          Sunați: {c.mobile}
        </a>
        <a className="btn btn-line" href={`mailto:${c.email}?subject=${encodeURIComponent(subject)}`}>
          Scrieți un e-mail
        </a>
      </p>
    </aside>
  )
}
