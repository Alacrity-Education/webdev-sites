import React from 'react'

import { getNav } from '@/heniu/data'
import { A } from '@/heniu/ui'
import { CONTACT, OFFICIAL_SITE } from '@/utilities/siteMetadata'

export async function Footer() {
  const { items, cta } = await getNav()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>Școala de șoferi HENIU</h2>
            <p>{CONTACT.company}</p>
          </div>
          <address>
            {CONTACT.address.join(', ')}
            <br />
            <a href={CONTACT.tel}>{CONTACT.phone}</a>
            <br />
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <br />
            {CONTACT.hours}
          </address>
          <nav aria-label="Pagini, în subsol">
            <ul>
              {[...items, cta].map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={OFFICIAL_SITE}>www.heniu.ro</A>
        </p>
      </div>
    </footer>
  )
}
