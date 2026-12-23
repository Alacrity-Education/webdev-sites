import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same groups as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string; extra: MenuLink[] }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  const list = (label: string, links: MenuLink[]) => (
    <nav aria-label={label} key={label}>
      <h2>{label}</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <A href={l.href}>{joined(l.label)}</A>
          </li>
        ))}
      </ul>
    </nav>
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>
              <span>{c.legal}</span>
              {c.registration.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </p>
            <p>
              {c.address.map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </p>
            <p>
              {c.phones.map((p) => (
                <a href={p.href} key={p.href}>
                  {p.value}
                </a>
              ))}
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {list('Pagini', [...nav.items.filter((i): i is MenuLink => !!i.href), ...f.extra])}
          {nav.items.filter((i) => i.children).map((i) => list(i.label, i.children!.flatMap((l) => ('children' in l ? l.children : [l]))))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
