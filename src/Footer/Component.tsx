import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL, tel } from '@/utilities/siteMetadata'

type FooterData = { line: string; legal: MenuLink[]; notice: string }

/** The same groups as the menu, then the shops and the legal pages. */
export async function Footer() {
  const [f, nav, { company, shops }] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getCompany()])
  const single = nav.items.filter((i) => !i.children) as MenuLink[]
  const columns = [
    { title: 'Giani Mobila', links: [{ label: 'Acasă', href: '/' }, ...single, nav.cta] },
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {columns.map((c) => (
            <nav aria-label={c.title} key={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h2>Magazine</h2>
            {shops.map((s) => (
              <p key={s.id}>
                <strong>{s.name}</strong>
                <br />
                {s.address}
                <br />
                <a className="phone" href={tel(s.phone)}>
                  {s.phone}
                </a>
              </p>
            ))}
          </div>
          <div>
            <h2>Firma</h2>
            <p>
              {company.name}
              {company.address.map((l) => (
                <span className="line" key={l}>
                  {l}
                </span>
              ))}
            </p>
            <p>
              <a className="phone" href={tel(company.phones[0]!)}>
                {company.phones[0]}
              </a>
              <a className="phone" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </p>
            <ul>
              {f.legal.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-notice">
          <p>{f.line}</p>
          <p>
            {f.notice} <a href={OFFICIAL_URL}>www.gianimobila.ro</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
