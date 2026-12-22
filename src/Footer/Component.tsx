import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL, tel } from '@/utilities/siteMetadata'

/** The same groups as the menu, then the contact details. */
export async function Footer() {
  const [nav, { notice }, c] = await Promise.all([getGlobal<Nav>('header'), getGlobal<{ notice: string }>('footer'), getCompany()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {nav.items
            .filter((i) => i.children)
            .map((i) => (
              <nav aria-label={i.label} key={i.label}>
                <h2>{i.label}</h2>
                <ul>
                  {(i.children as MenuLink[]).map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          <div>
            <h2>{c.name}</h2>
            <address>
              {c.places.map((p) => (
                <p key={p.label}>
                  {p.label}: {p.lines.join(', ')}
                </p>
              ))}
              {c.phones.map((p) => (
                <a className="phone" href={tel(p)} key={p}>
                  {p}
                </a>
              ))}
              <a className="phone" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </address>
            <ul>
              <li>
                <A href={nav.cta.href}>{nav.cta.label}</A>
              </li>
              <li>
                <A href="/contact">Contact</A>
              </li>
            </ul>
          </div>
        </div>
        <p className="footer-notice">
          {notice} <a href={OFFICIAL_URL}>ortodac.ro</a>
        </p>
      </div>
    </footer>
  )
}
