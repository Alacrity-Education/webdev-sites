import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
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

/** Contact, the same groups as the menu and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getContact()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>
              E-mail: <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p className="todo">Telefon: de completat de firmă</p>
            <p className="todo">Adresă: de completat de firmă</p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <Links key={g.label} links={g.children as Action[]} title={g.label} />
            ))}
          <Links links={nav.items.filter((i) => !i.children) as Action[]} title="Firma" />
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>pergole-aluminiu.ro</A>
        </p>
      </div>
    </footer>
  )
}
