import React from 'react'
import { getCompany, getHeader } from '@/data/site'
import { OFFICIAL_URL, tel, tight } from '@/site/strings'
import { A } from './Md'
import type { MenuLink } from './SiteMenu'

/** Contact details, the menu's groups again, then the notice. */
export async function Footer() {
  const [{ items, cta, notice }, c] = await Promise.all([getHeader(), getCompany()])
  const groups = items.filter((i) => i.children)
  const single = items.filter((i) => !i.children) as MenuLink[]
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
          <div>
            <h2>{c.name}</h2>
            <address>
              {tight(c.street)}
              <br />
              {tight(`${c.postcode}`)} {c.city}, {c.county}
            </address>
            {c.phones.map((p) => (
              <a className="phone" href={tel(p)} key={p}>
                {tight(p)}
              </a>
            ))}
            <a className="phone" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </div>
          <nav aria-label="Pagini">
            <h2>Luceafărul</h2>
            {list([{ label: 'Pagina de început', href: '/' }, ...single, cta])}
          </nav>
          {groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              {list(g.children as MenuLink[])}
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {notice} <a href={OFFICIAL_URL}>luceafarul.ro</a>
        </p>
      </div>
    </footer>
  )
}
