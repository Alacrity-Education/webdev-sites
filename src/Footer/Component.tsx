import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Address, phones, the same menu as in the header, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([
    getGlobal<{ notice: string }>('footer'),
    getGlobal<Nav>('header'),
    getGlobal<Contact>('contact'),
  ])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo />
          <address>
            <h2>{c.name}</h2>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              <a href="/contact#harta">Vedeți harta</a>
            </p>
          </address>
          {[c.sales, c.office].map((d) => (
            <div key={d.label}>
              <h2>{d.label}</h2>
              {d.phones.map((p) => (
                <p key={p.href}>
                  <a href={p.href}>{p.label}</a>
                </p>
              ))}
              <p>
                <a href={`mailto:${d.email}`}>{d.email}</a>
              </p>
            </div>
          ))}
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
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
        </p>
      </div>
    </footer>
  )
}
