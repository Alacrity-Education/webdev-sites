import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL, tel } from '@/utilities/siteMetadata'

type FooterData = { title: string; links: MenuLink[]; notice: string }

export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getCompany()])
  const list = (links: MenuLink[]) => (
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href}>
            {l.label}
            {l.external && (
              <>
                <span aria-hidden="true">{'\u00a0'}↗</span>
                <span className="sr"> (pe alt site)</span>
              </>
            )}
          </a>
        </li>
      ))}
    </ul>
  )
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <h2>{c.name}</h2>
          <p>
            {c.street}
            <br />
            {c.locality}
          </p>
          <p>
            <a className="nowrap" href={tel(c.phone)}>
              {c.phone}
            </a>
            <br />
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
        <nav aria-label="Pagini" className="footer-pages">
          <h2>Pagini</h2>
          {list([...(nav.items as MenuLink[]), nav.cta])}
        </nav>
        <nav aria-label={f.title}>
          <h2>{f.title}</h2>
          {list(f.links)}
        </nav>
      </div>
      <div className="wrap footer-notice">
        <p>
          {f.notice} <a href={OFFICIAL_URL}>www.olhib.ro</a>
        </p>
      </div>
    </footer>
  )
}
