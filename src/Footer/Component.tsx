import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL, tel } from '@/utilities/siteMetadata'

type FooterData = { notice: string }

/** The same groups as the menu, then the company. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getCompany()])
  const single = nav.items.filter((i) => !i.children) as MenuLink[]
  const groups = nav.items.filter((i) => i.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <nav aria-label="Paginile site-ului">
            <ul className="footer-main">
              {[...single, nav.cta].map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-groups">
            {groups.map((g) => (
              <nav aria-label={g.label} key={g.label}>
                <h2>{g.label}</h2>
                <ul>
                  {(g.children as MenuLink[]).map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div>
            <h2>{c.name}</h2>
            <address>
              {c.address.map((l) => (
                <span className="line" key={l}>
                  {l}
                </span>
              ))}
            </address>
            <a className="phone" href={tel(c.phone)}>
              {c.phone}
            </a>
            <a className="phone" href={`mailto:${c.email}`}>
              {c.email}
            </a>
            <p>
              <A href={c.facebook}>Facebook</A>
            </p>
          </div>
        </div>
        <p className="footer-notice">
          {f.notice} <a href={OFFICIAL_URL}>www.misorf.ro</a>
        </p>
      </div>
    </footer>
  )
}
