import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import { STRINGS } from '@/strings'
import type { Action, Contact, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { notice: string; products: Action[]; links: Action[] }

/** Contact, the pages of the menu, the list of services from the original footer, and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer', lang), getGlobal<Nav>('header', lang), getGlobal<Contact>('contact', lang)])
  const s = STRINGS[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>{c.address.map((l) => <span key={l}>{joined(l)}</span>)}</p>
            <p>
              {c.phones.map((p) => (
                <span key={p.href}>
                  {s.phone}: <a href={p.href}>{p.label}</a>
                </span>
              ))}
              <span>{s.fax}: <span className="nowrap">{c.fax}</span></span>
              <span>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </span>
            </p>
          </address>
          <nav aria-label={s.pages}>
            <h2>{s.pages}</h2>
            <ul>
              {(nav.items as Action[]).map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
              {f.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={s.services} className="footer-services">
            <h2>{s.services}</h2>
            <ul>
              {f.products.map((l) => (
                <li key={l.label}>
                  <A href={l.href}>{joined(l.label)}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL[lang]}>compugrafix.ro</A>
        </p>
      </div>
    </footer>
  )
}
