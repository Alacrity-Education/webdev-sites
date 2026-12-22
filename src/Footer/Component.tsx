import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import { T } from '@/i18n'
import type { Action, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the pages of the menu and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [nav, c] = await Promise.all([getGlobal<Nav>(`header-${lang}`), getContact()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo />
          <address>
            {c.address[lang].map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
          </address>
          <ul>
            {c.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href}>{p.label}</a>
              </li>
            ))}
            <li>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </li>
          </ul>
          <nav aria-label={t.pages}>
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
          {t.notice}{' '}
          <A href={OFFICIAL_URL} lang={lang}>
            midanimpex.ro
          </A>
        </p>
      </div>
    </footer>
  )
}
