import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { Phone } from '@/components/Phone'
import { getCompany, getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** The offices, then the same groups as the menu. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([
    getGlobal<{ notice: string; links: Action[] }>('footer'),
    getGlobal<Nav>('header'),
    getCompany(),
  ])
  const single = nav.items.filter((i) => !i.children) as MenuLink[]
  const groups = nav.items
    .flatMap((i) => i.children ?? [])
    .flatMap((g) => ('children' in g ? [g] : []))
  const all = nav.items.flatMap((i) => i.children ?? []).filter((g) => 'href' in g) as MenuLink[]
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
        <div className="footer-offices">
          <p>
            <strong>{c.legalName}</strong>
            <br />
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          {c.offices.map((o) => (
            <p key={o.id}>
              <strong>{o.city}</strong>, <Phone office={o} />
              <br />
              {o.street}, {o.place}
            </p>
          ))}
        </div>
        <div className="footer-grid">
          <nav aria-label="Pagini, subsol">
            <h2>Geo Topo</h2>
            {list([...single, ...all])}
          </nav>
          {groups.map((g) => (
            <nav aria-label={`${g.label}, subsol`} key={g.label}>
              <h2>{g.label}</h2>
              {list(g.children)}
            </nav>
          ))}
        </div>
        <div className="footer-notice">
          <p>
            {f.notice} <A href={OFFICIAL_URL}>geotopo.ro</A>
          </p>
          {list(f.links)}
        </div>
      </div>
    </footer>
  )
}
