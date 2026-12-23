import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the menu again and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo />
          <address>
            <h2>{c.name}</h2>
            <p>{c.address}</p>
          </address>
          <div>
            <h2>Telefon</h2>
            <ul>
              {c.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href}>{p.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>E-mail</h2>
            <ul>
              {c.emails.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`}>{e}</a>
                </li>
              ))}
            </ul>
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
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
