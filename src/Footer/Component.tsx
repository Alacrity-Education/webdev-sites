import React from 'react'

import { getFooter, getNav } from '@/site/data'
import { A } from '@/site/ui'
import { OFFICIAL_SITE } from '@/utilities/siteMetadata'

/** The header's groups again: single pages in one column, then one per dropdown. */
export async function Footer() {
  const [{ items }, { links }] = await Promise.all([getNav(), getFooter()])
  const groups = [
    { label: 'Ansamblul', children: items.filter((i) => i.href).map((i) => ({ label: i.label, href: i.href! })) },
    ...items.filter((i) => i.children).map((i) => ({ label: i.label, children: i.children! })),
    { label: 'Pe alte site-uri', children: links },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {groups.map((g) => (
            <nav aria-label={`${g.label}, în subsol`} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.children.map((l) => (
                  <li key={l.label}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <address>
            <h2>Contact</h2>
            Centrul Cultural „Bucovina”
            <br />
            Str. Universității nr. 48
            <br />
            720228 Suceava
            <br />
            Tel./fax <a href="tel:+40230551372">0230 551 372</a>
            <br />
            <a href="mailto:contact@centrulculturalbucovina.ro">
              contact@
              <wbr />
              centrulculturalbucovina.ro
            </a>
          </address>
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={OFFICIAL_SITE}>ansamblulciprianporumbescu.ro</A>
        </p>
      </div>
    </footer>
  )
}
