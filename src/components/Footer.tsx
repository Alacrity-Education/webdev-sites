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
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-contact">
          <div>
            <h2>{c.name}</h2>
            <address>
              {tight(c.street)}, {tight(c.city)}
            </address>
          </div>
          <p>
            <a className="phone" href={tel(c.phones[0]!)}>
              {tight(c.phones[0]!)}
            </a>
            <a className="phone" href={tel(c.mobiles[0]!)}>
              {tight(c.mobiles[0]!)}
            </a>
            <a className="phone" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </p>
        </div>
        <div className="footer-grid">
          {groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {(g.children as MenuLink[]).map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Alte pagini">
            <h2>Alte pagini</h2>
            <ul>
              {[{ label: 'Pagina de început', href: '/' }, ...single, cta].map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {notice} <a href={OFFICIAL_URL}>ramsbusinesspark.ro</a>
        </p>
      </div>
    </footer>
  )
}
