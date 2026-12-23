import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { Phone } from '@/components/Phone'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Address and phones, the same pages as the menu, and the notice of an unofficial site. */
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
          <p>
            <strong>{c.legalName}</strong>
            <br />
            {c.tagline}
            <br />
            {c.street}
            <br />
            {c.place}
          </p>
          <p>
            {c.phones.map((p) => (
              <React.Fragment key={p.href}>
                <Phone line={p} />
                <br />
              </React.Fragment>
            ))}
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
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
          {f.notice} <A href={OFFICIAL_URL}>consild.ro</A>
        </p>
      </div>
    </footer>
  )
}
