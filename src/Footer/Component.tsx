import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ title: string; links: Action[] }> = ({ title, links }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Both addresses, the menu, the official site's own pages and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ official: { label: string; links: Action[] } }>('footer'), getGlobal<Nav>('header'), getContact()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo />
          {c.places.map((p) => (
            <address key={p.name}>
              <h2>{p.town}</h2>
              <p>{joined(p.address)}</p>
              {p.phones.map((t) => (
                <p key={t.href}>
                  <a href={t.href}>{t.label}</a>
                </p>
              ))}
              <p>
                <a href={`mailto:${p.emails.at(-1)}`}>{p.emails.at(-1)}</a>
              </p>
            </address>
          ))}
          <Links links={nav.items as Action[]} title="Pagini" />
          <Links links={f.official.links} title={f.official.label} />
        </div>
        <p className="footer-notice">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>nicoral.ro</A>
        </p>
      </div>
    </footer>
  )
}
