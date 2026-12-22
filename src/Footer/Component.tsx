import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** The address, then the same groups as the menu. */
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
            <h2>{c.legalName}</h2>
            <p>
              {c.street}
              <br />
              {c.city}
            </p>
            <p>
              <a className="nowrap" href={`tel:${c.phoneHref}`}>
                {c.phone}
              </a>
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <ul>
              {single.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </div>
          {groups.map((g) => (
            <nav aria-label={`${g.label}, footer`} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g
                  .children!.flatMap((x) => ('children' in x ? x.children : [x]))
                  .map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>asixdesign.ro</A>
        </p>
      </div>
    </footer>
  )
}
