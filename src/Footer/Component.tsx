import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action, Contact, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = Record<Lang, { contact: string; pages: string; documents: string; links: Action[]; notice: string }>

/** Contact, the same pages as the menu, the company's own policies and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [all, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Record<Lang, Nav>>('header'), getGlobal<Contact>('contact')])
  const f = all[lang]
  const list = (links: Action[]) => (
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            {c.legal.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
          </div>
          <address>
            <h2>{f.contact}</h2>
            {c.phones[lang].map((p) => (
              <p key={p.href}>
                <a href={p.href}>{p.label}</a>
              </p>
            ))}
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            {c.address[lang].map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
          </address>
          <nav aria-label={f.pages}>
            <h2>{f.pages}</h2>
            {list(nav[lang].items as Action[])}
          </nav>
          <div>
            <h2>{f.documents}</h2>
            {list(f.links)}
          </div>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
