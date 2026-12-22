import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL, tel } from '@/utilities/siteMetadata'

/** The same groups as the menu, then phones and addresses. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getCompany()])
  const columns = [
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
    { title: c.name, links: [...(nav.items.filter((i) => !i.children) as MenuLink[]), nav.cta] },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-contact">
          <p>
            <strong>Telefon</strong>
            {c.phones.map((p) => (
              <a className="phone" href={tel(p)} key={p}>
                {p}
              </a>
            ))}
            <a className="phone" href={tel(c.fax)}>
              {c.fax}
            </a>
          </p>
          <p>
            <strong>E-mail</strong>
            <a className="phone" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </p>
          {[c.workshop, c.office].map((p) => (
            <address key={p.title}>
              <strong>{p.title}</strong>
              {p.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
          ))}
        </div>
        <div className="footer-grid">
          {columns.map((col) => (
            <nav aria-label={col.title} key={col.title}>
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
          {f.notice} <a href={OFFICIAL_URL}>leal.ro</a>
        </p>
      </div>
    </footer>
  )
}
