import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action, Contact, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = Record<Lang, { tagline: string; contact: string; pages: string; notice: string }>

/** Contact, the same pages as the menu and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [all, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Record<Lang, Nav>>('header'), getGlobal<Contact>('contact')])
  const f = all[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>{c.legal}</p>
            <p>{f.tagline}</p>
          </div>
          <address>
            <h2>{f.contact}</h2>
            {c.phones[lang].map((p) => (
              <p key={p.href}>
                <a href={p.href}>{p.label}</a>
              </p>
            ))}
            <p>Fax {c.fax[lang]}</p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            {c.address[lang].map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
          </address>
          <nav aria-label={f.pages}>
            <h2>{f.pages}</h2>
            <ul>
              {(nav[lang].items as Action[]).map((l) => (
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
