import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** The same groups as the menu, then the address. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getCompany()])
  const projects = nav.items.find((i) => i.children)!
  const columns = [
    { title: 'Biroul', links: [...(nav.items.filter((i) => !i.children) as MenuLink[]), nav.cta] },
    { title: projects.label, links: projects.children as MenuLink[], wide: true },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-contact">
            <h2>{c.legalName}</h2>
            <p>
              {c.street}
              <br />
              {c.city}
            </p>
            <p>
              {c.phones.map((p) => (
                <a href={p.href} key={p.href}>
                  {p.label}
                </a>
              ))}
            </p>
            <p>
              {c.emails.map((e) => (
                <a href={`mailto:${e}`} key={e}>
                  {e}
                </a>
              ))}
            </p>
          </div>
          {columns.map((col) => (
            <nav aria-label={`${col.title}, subsol`} key={col.title}>
              <h2>{col.title}</h2>
              <ul className={col.wide ? 'two' : undefined}>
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
          {f.notice} <A href={OFFICIAL_URL}>roofarchitecture.ro</A>
        </p>
      </div>
    </footer>
  )
}
