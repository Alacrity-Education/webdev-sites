import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same pages as the menu and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string; tagline: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>{f.tagline}</p>
          </div>
          <address>
            <h2>Contact</h2>
            <p>
              <span>{c.legal}</span>
              {c.address.map((l) => <span key={l}>{joined(l)}</span>)}
            </p>
            <p>
              <span>
                Telefon/fax <a href={c.phone.href}>{c.phone.label}</a>
              </span>
              <span>
                <a href={c.email.href}>{c.email.label}</a>
              </span>
            </p>
          </address>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {(nav.items as Action[]).map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{joined(l.label)}</A>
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
