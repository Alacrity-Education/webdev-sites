import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { Phone } from '@/components/Phone'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** The firm, its two addresses, then the same links as the menu. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([
    getGlobal<{ notice: string }>('footer'),
    getGlobal<Nav>('header'),
    getCompany(),
  ])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <p>
              <strong>{c.legalName}</strong>
            </p>
            <p>
              Telefon și fax: <Phone company={c} />
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </div>
          {[c.work, c.seat].map((p) => (
            <p key={p.label}>
              <strong>{p.label}</strong>
              <br />
              {p.street}
              <br />
              {p.place}
            </p>
          ))}
          <nav aria-label="Pagini, subsol">
            <ul>
              {(nav.items as MenuLink[]).map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>maracine-nicomar.ro</A>
        </p>
      </div>
    </footer>
  )
}
