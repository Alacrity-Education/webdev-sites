import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** The logo, contact, the same pages as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo light />
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {nav.items
                .filter((i): i is MenuLink => !!i.href)
                .map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{joined(l.label)}</A>
                  </li>
                ))}
            </ul>
          </nav>
          <address>
            <h2>Contact</h2>
            <p>
              {c.phones.map((p) => (
                <a href={p.href} key={p.href}>
                  {p.value}
                </a>
              ))}
              <a href={`mailto:${c.email}`}>{c.email}</a>
              {c.address.map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </p>
          </address>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
