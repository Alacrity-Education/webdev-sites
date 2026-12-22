import React from 'react'

import { getFooter, getHeader } from '@/components/site/content'
import { A, nb } from '@/components/site/ui'

/** The menu again (from header.json), contact details and the notice. */
export async function Footer() {
  const { items, cta } = await getHeader()
  const { contact, links, disclaimer } = await getFooter()
  return (
    <footer className="site-footer">
      <div className="stitch" />
      <div className="wrap">
        <div className="site-footer__columns">
          <div>
            <p className="site-footer__name">Casa Românească</p>
            <address>
              {contact.address.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
              {nb(`Pensiunea: ${contact.guesthouse}`)}
            </address>
            <p>{nb(contact.company.join(', '))}</p>
          </div>
          <div>
            <h2>Rezervări și informații</h2>
            <ul>
              {[contact.reception, contact.restaurant, contact.groups].map((p) => (
                <li key={p.number}>
                  {p.use}: <a href={p.href}>{nb(p.number)}</a>
                </li>
              ))}
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              {contact.social.map((s) => (
                <li key={s.href}>
                  <A href={s.href}>{s.label}</A>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Pagini (subsol)">
            <h2>Pagini</h2>
            <ul className="site-footer__pages">
              {[...items, cta, ...links].map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{nb(l.label)}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="site-footer__note">
          {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
        </p>
      </div>
    </footer>
  )
}
