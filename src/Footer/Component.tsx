import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { Phone } from '@/components/Phone'
import { getCompany, getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** The firm's contact details, then the same groups as the menu. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([
    getGlobal<{ notice: string }>('footer'),
    getGlobal<Nav>('header'),
    getCompany(),
  ])
  const list = (links: Action[]) => (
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
            <h2>{c.legalName}</h2>
            <p>
              {c.city}
              <br />
              Telefon și fax: <Phone href={c.phoneHref} number={c.phone} />
              <br />
              Mobil: <Phone href={c.mobileHref} number={c.mobile} />
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </div>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={`${g.label}, subsol`} key={g.label}>
                <h2>{g.label}</h2>
                {list(g.children as MenuLink[])}
              </nav>
            ))}
          <nav aria-label="Alte pagini, subsol">
            <h2>Proexrom</h2>
            {list(nav.items.filter((i) => !i.children) as MenuLink[])}
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>proexrom.ro</A>
        </p>
      </div>
    </footer>
  )
}
