import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same pages as the menu and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string; partner: { text: string; label: string; href: string } }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>{c.legal}</p>
          </div>
          <address>
            {c.address.map((l) => (
              <span key={l}>{joined(l)}</span>
            ))}
          </address>
          <p className="footer-contact">
            <span>
              Mobil <a href={c.mobile.href}>{c.mobile.label}</a>
            </span>
            <span>
              Telefon/fax <a href={c.landline.href}>{c.landline.label}</a>
            </span>
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          <nav aria-label="Pagini">
            <ul>
              {nav.items.map((l) => (
                <li key={l.href}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-partner">
          {f.partner.text} <A href={f.partner.href}>{f.partner.label}</A>
        </p>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
