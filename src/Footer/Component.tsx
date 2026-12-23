import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const List: React.FC<{ links: MenuLink[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** The company, then the same groups as the menu. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([
    getGlobal<{ notice: string; technical: { label: string; children: MenuLink[] } }>('footer'),
    getGlobal<Nav>('header'),
    getCompany(),
  ])
  return (
    <footer className="site-footer">
      <div aria-hidden="true" className="stitch" />
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{c.legal}</h2>
            <address>
              {c.address}
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </address>
            <p>Telefon: de completat de firmă</p>
          </div>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={g.label} key={g.label}>
                <h2>{g.label}</h2>
                <List links={g.children as MenuLink[]} />
              </nav>
            ))}
          <nav aria-label="Alte pagini">
            <h2>Firma</h2>
            <List links={[...(nav.items.filter((i) => !i.children) as MenuLink[]), nav.cta]} />
          </nav>
          <nav aria-label={f.technical.label}>
            <h2>{f.technical.label}</h2>
            <List links={f.technical.children} />
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <a href={OFFICIAL_URL}>brushesbrooms.ro</a>
        </p>
      </div>
    </footer>
  )
}
