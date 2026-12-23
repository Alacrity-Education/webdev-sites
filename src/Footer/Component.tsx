import React from 'react'
import { A, joined, Phone } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action, Locale } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { office: string; pages: string; legal: string; legalLinks: Action[]; notice: string }

/** Head office and both pits with their phones, the pages of the menu, the legal pages and the notice that this site is unofficial. */
export async function Footer({ locale }: { locale: Locale }) {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>(`footer-${locale}`), getGlobal<Nav>(`header-${locale}`), getCompany()])
  const list = (title: string, links: Action[]) => (
    <nav aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <A href={l.href}>{l.label}</A>
          </li>
        ))}
      </ul>
    </nav>
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <h2>{f.office}</h2>
            <p>{joined(`${c.name}, ${c.office.address[locale]}`)}</p>
            <p>
              <Phone n={c.office.phone} />
            </p>
            <p>
              <a href={`mailto:${c.office.mail}`}>{c.office.mail}</a>
            </p>
          </address>
          {c.pits.map((p) => (
            <address key={p.id}>
              <h2>{p.name}</h2>
              <p>{joined(p.address[locale])}</p>
              <p>
                {p.main.label[locale]}: <Phone n={p.main.phone} />
              </p>
            </address>
          ))}
          {list(f.pages, nav.items as Action[])}
          {list(f.legal, f.legalLinks)}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
