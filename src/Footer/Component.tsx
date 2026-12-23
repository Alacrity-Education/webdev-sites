import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { notice: string; official: string }

/** The same groups as the menu; the single pages share the last list. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getCompany()])
  const single = nav.items.filter((i) => !i.children) as Action[]
  const groups = nav.items.filter((i) => i.children) as (MenuItem & { children: NonNullable<MenuItem['children']> })[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <strong>{c.name}</strong>
            <span>{c.street}</span>
            <span>{c.town}</span>
            <span>Tel./fax: <a href={c.phone.href}>{c.phone.label}</a></span>
            <span>Mobil: <a href={c.mobile.href}>{c.mobile.label}</a></span>
            <span><a href={`mailto:${c.email}`}>{c.email}</a></span>
          </address>
          {groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.children
                  .flatMap((k) => ('children' in k ? k.children : [k]))
                  .map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Alte pagini">
            <h2>EdilCom</h2>
            <ul>
              {single.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{f.official}</A>
        </p>
      </div>
    </footer>
  )
}
