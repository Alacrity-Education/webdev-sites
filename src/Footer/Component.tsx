import Link from 'next/link'
import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same groups as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  const pages = nav.items.filter((i) => !i.children) as MenuLink[]
  const groups = nav.items.filter((i) => i.children)
  const list = (links: MenuLink[]) => (
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Link className="brand-foot" href="/">
              <Logo alt="Betmobil, pagina de început" light />
            </Link>
            <p>
              {c.address.map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </p>
            <p>
              <span>
                Tel. <a href={c.phones[0]!.href}>{c.phones[0]!.label}</a>
              </span>
              <span>
                Tel./fax <a href={c.phones[1]!.href}>{c.phones[1]!.label}</a>
              </span>
              <span>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </span>
            </p>
          </address>
          <nav aria-label="Pagini">
            <h2>Betmobil</h2>
            {list(pages)}
          </nav>
          {groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              {list(g.children as MenuLink[])}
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
