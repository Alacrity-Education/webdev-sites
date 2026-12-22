import React from 'react'

import { getFooter, getHeader } from '@/components/site/content'
import { A, nb } from '@/components/site/ui'

/** The menu again (from header.json), contact details and the notice. */
export async function Footer() {
  const { items } = await getHeader()
  const { contact, disclaimer } = await getFooter()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__columns">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-alb.svg" alt="Cabana Repaș" width={3055} height={668} loading="lazy" />
            <address>
              {contact.place.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
            </address>
            <p className="site-footer__missing">De completat: adresa poștală</p>
          </div>
          <nav aria-label="Pagini (subsol)">
            <h2>Pagini</h2>
            <ul>
              {items.map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{nb(l.label)}</A>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Rezervări și informații</h2>
            <ul>
              {[contact.mobile, contact.mobile2, contact.phone].map((p) => (
                <li key={p.number}>
                  {p.use}: <a href={p.href}>{nb(p.number)}</a>
                </li>
              ))}
              <li>
                E-mail: <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="site-footer__note">
          {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
        </p>
      </div>
    </footer>
  )
}
