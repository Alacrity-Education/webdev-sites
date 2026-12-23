import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same menu as in the header with its product groups, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([
    getGlobal<{ notice: string }>('footer'),
    getGlobal<Nav>('header'),
    getGlobal<Contact>('contact'),
  ])
  const groups = nav.items.flatMap((i) => i.children ?? []).filter((x): x is MenuGroup => 'children' in x)
  const pages = nav.items.map((i): MenuLink => (i.children ? { label: i.label, href: (i.children[0] as MenuLink).href } : (i as MenuLink)))
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <address>
            <Logo />
            <p>
              {[c.company, ...c.address].map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </p>
          </address>
          <address>
            <Phones groups={c.phones.slice(0, 1)} />
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          <address>
            <Phones groups={c.phones.slice(1)} />
          </address>
          <nav aria-label="Pagini">
            <ul>
              {pages.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <nav aria-label="Produse" className="footer-products">
          {groups.map((g) => (
            <div key={g.label}>
              <strong>{g.label}</strong>
              <ul>
                {g.children.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>tipocar.ro</A>
        </p>
      </div>
    </footer>
  )
}
