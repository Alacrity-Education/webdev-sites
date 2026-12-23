import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Action, Contact } from '@/types'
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
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>{c.name}</p>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              Tel. <a href={c.phone.href}>{joined(c.phone.label)}</a>
            </p>
            <p>Fax {joined(c.fax)}</p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>
              <A href={c.facebook}>Facebook</A>
            </p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <Links key={g.label} links={g.children as MenuLink[]} title={g.label} />
            ))}
          <Links links={nav.items.filter((i) => !i.children) as Action[]} title="Firma" />
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
