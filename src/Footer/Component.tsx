import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL, tel } from '@/utilities/siteMetadata'

type FooterData = { legal: MenuLink[]; notice: string }

/** The same groups as the menu, then the showroom. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getCompany()])
  const collections = nav.items.flatMap((i) => i.children ?? [])
  const groups = collections.filter((x) => 'children' in x) as MenuGroup[]
  const single = collections.filter((x) => !('children' in x)) as MenuLink[]
  const columns = [
    { title: c.name, links: [...(nav.items.filter((i) => !i.children) as MenuLink[]), nav.cta, ...f.legal] },
    { title: groups[0]!.label, links: groups[0]!.children },
    { title: groups[1]!.label, links: groups[1]!.children, more: { title: 'Alte colecții', links: single } },
  ]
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
          {columns.map((col) => (
            <nav aria-label={col.title} key={col.title}>
              <h2>{col.title}</h2>
              {list(col.links)}
              {col.more && (
                <>
                  <h2 className="footer-more">{col.more.title}</h2>
                  {list(col.more.links)}
                </>
              )}
            </nav>
          ))}
          <div>
            <h2>Showroom</h2>
            <p>
              {c.street}
              <br />
              {c.detail}
              <br />
              {c.city}
            </p>
            <p>
              {[...c.mobiles, c.landline].map((p) => (
                <a className="phone" href={tel(p)} key={p}>
                  {p}
                </a>
              ))}
              <a className="phone" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
            <p>
              {c.hours.map((h) => (
                <span className="line" key={h.days}>
                  {h.days}: {h.time}
                </span>
              ))}
              <span className="line">Sunați înainte de vizită.</span>
            </p>
          </div>
        </div>
        <div className="footer-notice">
          <p>
            {f.notice} <a href={OFFICIAL_URL}>idealconcept.ro</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
