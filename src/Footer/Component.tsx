import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type Group = { label: string; children: MenuLink[] }

/** Contact, the same groups as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  const groups = nav.items.filter((i) => 'children' in i) as unknown as Group[]
  const single = nav.items.filter((i) => !('children' in i)) as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo reversed />
            <p>
              <span>{c.legal}</span>
              {c.address.map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </p>
            <p>
              <a href={c.phone.href}>{c.phone.value}</a>
              {c.emails.map((e) => (
                <a href={`mailto:${e}`} key={e}>
                  {e}
                </a>
              ))}
            </p>
          </address>
          {[{ label: 'Pagini', children: single }, ...groups].map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.children.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{joined(l.label)}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
