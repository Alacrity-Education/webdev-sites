import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same menu as in the header, documents, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([
    getGlobal<{ notice: string; links: Action[] }>('footer'),
    getGlobal<Nav>('header'),
    getGlobal<Contact>('contact'),
  ])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo light />
            <p className="lines">
              {c.workshop.map((l) => (
                <span key={l}>{joined(l)}</span>
              ))}
            </p>
            <p className="lines">
              <span>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </span>
              <span>Telefon: de completat</span>
            </p>
          </address>
          <nav aria-label="Pagini">
            <ul className="footer-pages">
              {nav.items.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
          <ul>
            {f.links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>livcodesign.ro</A>
        </p>
      </div>
    </footer>
  )
}
