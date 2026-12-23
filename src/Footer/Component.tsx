import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same groups of pages as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  const list = (l: MenuLink[]) => (
    <ul>
      {l.map((i) => (
        <li key={i.href}>
          <A href={i.href}>{i.label}</A>
        </li>
      ))}
    </ul>
  )
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <address>
          <Logo light />
          <p>{c.name}</p>
          <p>
            {[...c.phones, c.email].map((l) => (
              <a href={l.href} key={l.href}>
                {l.label}
              </a>
            ))}
          </p>
          {c.addresses.map((a) => (
            <p key={a.label}>
              {a.label}: {joined(a.value)}
            </p>
          ))}
        </address>
        <nav aria-label="Paginile site-ului">
          {nav.items
            .filter((i) => i.children)
            .map((i) => (
              <div key={i.label}>
                <h2>{i.label}</h2>
                {list(i.children as MenuLink[])}
              </div>
            ))}
          <div>
            <h2>Firma</h2>
            {list(nav.items.filter((i) => !i.children) as MenuLink[])}
          </div>
        </nav>
      </div>
      <p className="wrap footer-notice">
        {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
      </p>
    </footer>
  )
}
