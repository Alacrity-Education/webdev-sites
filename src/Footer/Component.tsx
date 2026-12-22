import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { notice: string }

/** The same groups as the menu, then the address. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getCompany()])
  const projects = nav.items.find((i) => i.children)!
  const group = projects.children!.find((x) => 'children' in x) as MenuGroup
  const single = projects.children!.filter((x) => !('children' in x)) as MenuLink[]
  const columns = [
    { title: projects.label, links: single },
    { title: group.label, links: group.children },
    { title: 'Studioul', links: [...(nav.items.filter((i) => !i.children) as MenuLink[]), nav.cta] },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-contact">
            <h2>{c.name}</h2>
            <p>
              {c.street}
              <br />
              {c.city}
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>
              Telefon: <span className="todo">de completat</span>
            </p>
          </div>
          {columns.map((col) => (
            <nav aria-label={`${col.title}, subsol`} key={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>www.edge-studio.ro</A>
        </p>
      </div>
    </footer>
  )
}
