import React from 'react'

import { getFooter, getNav } from '@/bjcs/data'
import type { LinkItem } from '@/bjcs/types'
import { A } from '@/bjcs/ui'
import { OFFICIAL_SITE } from '@/utilities/siteMetadata'

const Column: React.FC<{ title: string; links: LinkItem[] }> = ({ title, links }) => (
  <nav aria-label={`${title}, în subsol`}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.label}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Repeats the menu: one column per dropdown, and one for the single pages. */
export async function Footer() {
  const [{ items, cta }, { links }] = await Promise.all([getNav(), getFooter()])
  const single = items.filter((i) => !i.children).map((i) => ({ label: i.label, href: i.href! }))
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <h2>
              Biblioteca Județeană
              <br />
              „Paul Iorgovici”
              <br />
              Caraș-Severin
            </h2>
            Str. Paul Iorgovici nr. 50
            <br />
            320026 Reșița
            <br />
            <a href="tel:+40255212535">0255 212 535</a>
            <br />
            <a href="mailto:contact@bjcs.ro">contact@bjcs.ro</a>
          </address>
          {items.map(
            (i) => i.children && <Column key={i.label} links={i.children} title={i.label} />,
          )}
          <Column
            links={[{ label: 'Acasă', href: '/' }, ...single, cta, ...links]}
            title="Informații"
          />
        </div>
        <p className="disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={OFFICIAL_SITE}>www.bjcs.ro</A>
        </p>
      </div>
    </footer>
  )
}
