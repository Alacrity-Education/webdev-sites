import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL, tel } from '@/utilities/siteMetadata'

/** The same groups as the menu, then phone and address. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getCompany()])
  const single = nav.items.filter((i) => !i.children) as MenuLink[]
  const columns = [
    { title: 'Mobimex 94', links: [...single, nav.cta] },
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {columns.map((col) => (
            <nav aria-label={`${col.title}, în subsol`} key={col.title}>
              <h2>{col.title}</h2>
              <ul data-long={col.links.length > 8 || undefined}>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2>Contact</h2>
            <address>
              <span>{c.name}</span>
              {c.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <p>
              Telefon:{' '}
              <a className="nowrap" href={tel(c.phone)}>
                {c.phone}
              </a>
              <br />
              Fax: <span className="nowrap">{c.fax}</span>
            </p>
          </div>
        </div>
        <p className="footer-notice">
          {f.notice} <a href={OFFICIAL_URL}>mobimex94.ro</a>
        </p>
      </div>
    </footer>
  )
}
