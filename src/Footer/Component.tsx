import React from 'react'
import { getContact, Phones } from '@/components/ContactData'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same pages as the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [c, f, nav] = await Promise.all([getContact(), getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>{c.motto}</p>
          </div>
          <address>
            <h2>Contact</h2>
            <Phones phones={c.phones} />
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          <address>
            <h2>Adresă</h2>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
          </address>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {nav.items.map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
