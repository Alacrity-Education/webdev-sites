import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same pages as the menu, the two work points and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  // The menu's own groups, then its single pages and the offer button under one heading.
  const groups = [
    { label: 'Pagini', links: [...nav.items.filter((i) => !i.children), nav.cta] as MenuLink[] },
    ...nav.items.filter((i) => i.children).map((i) => ({ label: i.label, links: i.children as MenuLink[] })),
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>{c.legal}</p>
          </div>
          <address>
            <h2>Contact</h2>
            <p>{c.address.map((l) => <span key={l}>{joined(l)}</span>)}</p>
            <p>
              <span>
                Telefon/fax <a href={c.phone.href}>{c.phone.label}</a>
              </span>
              <span>
                Telefon{' '}
                {c.mobiles.map((m, i) => (
                  <React.Fragment key={m.href}>
                    {i > 0 && ', '}
                    <a href={m.href}>{m.label}</a>
                  </React.Fragment>
                ))}
              </span>
              <span>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </span>
            </p>
            <p>
              <strong>Puncte de lucru</strong>
              {c.sites.map((l) => <span key={l}>{joined(l)}</span>)}
            </p>
          </address>
          <nav aria-label="Pagini">
            {groups.map((g) => (
              <div key={g.label}>
                <h2>{g.label}</h2>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
