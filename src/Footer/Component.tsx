import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { Logo } from '@/components/Logo'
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

/** How to reach the office, then the same groups as the menu. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([
    getGlobal<{ notice: string }>('footer'),
    getGlobal<Nav>('header'),
    getCompany(),
  ])
  const groups = nav.items.filter((i) => i.children)
  const single = nav.items.filter((i) => !i.children) as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-contact">
            <Logo />
            <p className="footer-phone">
              <a className="nowrap" href={`tel:${c.phoneHref}`}>
                {c.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>
              {c.street}
              <br />
              {c.city}
            </p>
          </div>
          {groups.map((g) => (
            <nav aria-label={`${g.label}, subsol`} key={g.label}>
              <h2>{g.label}</h2>
              <List links={g.children!.flatMap((x) => ('children' in x ? x.children : [x]))} />
            </nav>
          ))}
          <nav aria-label="Alte pagini, subsol">
            <h2>{c.name}</h2>
            <List links={single} />
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>www.morphosis.ro</A>
        </p>
      </div>
    </footer>
  )
}
