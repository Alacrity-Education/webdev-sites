import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Address, phones, the same pages as the menu and the notice that this site is unofficial. */
export async function Footer() {
  const [nav, { company, address, phones, email }, { notice }] = await Promise.all([getGlobal<Nav>('header'), getContact(), getGlobal<{ notice: string }>('footer')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <Logo kind="full" />
          <address>
            <h2>{company}</h2>
            {address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
          </address>
          <div>
            <h2>Telefon și e-mail</h2>
            {phones.map((t) => (
              <p key={t.href}>
                <a href={t.href}>{t.label}</a>
              </p>
            ))}
            <p>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {(nav.items as Action[]).map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {notice} <A href={OFFICIAL_URL}>aidacris.ro</A>
        </p>
      </div>
    </footer>
  )
}
