import React from 'react'
import { Logo } from '@/components/Logo'
import { A, T } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same pages as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo alt={c.name} />
          <address>
            <h2>Contact</h2>
            <a href={c.phone.href}>{c.phone.label}</a>
            <a href={`mailto:${c.email}`}>{c.email}</a>
            {c.address.map((l) => (
              <span key={l}>
                <T>{l}</T>
              </span>
            ))}
          </address>
          <nav aria-label="Pages">
            <h2>Pages</h2>
            <ul>
              {[...nav.items, nav.cta].map((l) => (
                <li key={l.href}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} {OFFICIAL_URL}
        </p>
      </div>
    </footer>
  )
}
