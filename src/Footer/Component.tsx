import React from 'react'

import { getFooter, getHeader } from '@/components/site/content'
import { A, Email, nb } from '@/components/site/ui'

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
            <img src="/logo.webp" alt="" width={160} height={160} loading="lazy" />
            <address>
              <strong>Grădinița Așchiuță</strong>
              {contact.place.map((l) => (
                <React.Fragment key={l}>
                  <br />
                  {nb(l)}
                </React.Fragment>
              ))}
            </address>
          </div>
          <nav aria-label="Pagini (subsol)">
            <h2>Pagini</h2>
            <ul className="site-footer__pages">
              {[{ label: 'Acasă', href: '/' }, ...items].map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{nb(l.label)}</A>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Înscrieri și informații</h2>
            <ul>
              {[contact.mobile, contact.phone].map((p) => (
                <li key={p.number}>
                  {p.use}: <a href={p.href}>{nb(p.number)}</a>
                </li>
              ))}
              <li>
                E-mail: <Email address={contact.email} />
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
