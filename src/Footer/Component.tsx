import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Phones, the three addresses, the same pages as the menu and the notice that this site is unofficial. */
export async function Footer() {
  const [nav, { places, phones, fax, email }, { notice }] = await Promise.all([getGlobal<Nav>('header'), getContact(), getGlobal<{ notice: string }>('footer')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p className="footer-phones">
              {phones.map((t) => (
                <a href={t.href} key={t.href}>
                  {t.label}
                </a>
              ))}
            </p>
            <p>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
            <p>Fax {fax}</p>
          </div>
          {places.map((p) => (
            <address key={p.name}>
              <h2>{p.name}</h2>
              {p.address.map((l) => (
                <p key={l}>{joined(l)}</p>
              ))}
            </address>
          ))}
        </div>
        <nav aria-label="Pagini">
          <ul>
            {(nav.items as Action[]).map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </nav>
        <p className="footer-notice">
          {notice} <A href={OFFICIAL_URL}>compactgrup.ro</A>
        </p>
      </div>
    </footer>
  )
}
