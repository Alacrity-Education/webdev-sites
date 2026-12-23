import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Company } from '@/types'
import { tel } from '@/utilities/phone'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** How to reach the firm, the pages and groups of the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, { items }, c] = await Promise.all([getGlobal<{ title: string; notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Company>('company')])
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
          <div className="footer-firm">
            <Logo />
            <h2>{f.title}</h2>
            <p className="footer-phones">
              {[c.mobile, c.landline].map((p) => (
                <a href={tel(p)} key={p}>
                  {p}
                </a>
              ))}
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>
              {c.legalName}
              <br />
              {joined(c.street)}, {c.town}
            </p>
            <p>
              {joined(c.hours)}. {c.hoursNote}
            </p>
          </div>
          <nav aria-label="Pagini">
            {items
              .filter((i) => i.children)
              .map((i) => (
                <div key={i.label}>
                  <h2>{i.label}</h2>
                  {list(i.children as MenuLink[])}
                </div>
              ))}
            <div>
              <h2>Pagini</h2>
              {list(items.filter((i) => i.href) as MenuLink[])}
            </div>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
        </p>
      </div>
    </footer>
  )
}
