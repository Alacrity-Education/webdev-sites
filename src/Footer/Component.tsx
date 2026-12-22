import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { ContactLines } from '@/components/ContactLines'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { legal: MenuLink[]; notice: string }

/** Contact details first, then the same groups as the menu. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getCompany()])
  const columns = [
    { title: 'Pagini', links: [...(nav.items.filter((i) => !i.children) as MenuLink[]), nav.cta, ...f.legal] },
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: (i.children as (MenuLink | MenuGroup)[]).flatMap((x) => ('children' in x ? x.children : [x])) })),
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-contact">
            <h2>{c.name}</h2>
            <ContactLines company={c} />
          </div>
          {columns.map((col) => (
            <nav aria-label={`Subsol: ${col.title}`} key={col.title}>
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
          {f.notice} <a href={OFFICIAL_URL}>www.inventoartdesign.ro</a>
        </p>
      </div>
    </footer>
  )
}
