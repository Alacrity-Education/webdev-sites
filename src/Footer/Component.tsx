import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ items: MenuLink[] }> = ({ items }) => (
  <ul>
    {items.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Contact, the same groups as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>{c.legal}</p>
            <p>{c.address.map((l) => <span key={l}>{joined(l)}</span>)}</p>
          </address>
          <div>
            <h2>Telefon</h2>
            <ul>
              {c.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href}>{p.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <Links items={nav.items.filter((i) => i.href) as MenuLink[]} />
          </nav>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={g.label} key={g.label}>
                <h2>{g.label}</h2>
                <Links items={g.children as MenuLink[]} />
              </nav>
            ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
