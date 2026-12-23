import React from 'react'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { getNav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same pages as the menu, and the notice that this site is unofficial. The top edge is a row of spear heads. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getNav(), getGlobal<Contact>('contact')])
  const groups = [
    { label: 'Pagini', links: [{ label: 'Acasă', href: '/' }, ...nav.items.filter((i) => !i.children), nav.cta] as MenuLink[] },
    ...nav.items.filter((i) => i.children).map((i) => ({ label: i.label, links: i.children as MenuLink[] })),
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <address>
          <h2>{c.name}</h2>
          <p>{joined(c.address.join(', '))}</p>
          <p>
            {c.phones.map((p) => (
              <a href={p.href} key={p.href}>
                {p.label}
              </a>
            ))}
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          <p>{joined(c.hours)}</p>
        </address>
        <nav aria-label="Pagini">
          {groups.map((g) => (
            <div className={g.links.length > 12 ? 'long' : undefined} key={g.label}>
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
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
