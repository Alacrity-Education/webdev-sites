import React from 'react'
import type { Nav } from '@/Header/Component'
import { A, Paragraphs } from '@/components/Md'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; notice: string }

/** The same groups as the menu. Projects are reached from the page that lists them. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const groups = nav.items.flatMap((i) => (i.children ? [{ title: i.label, links: i.children }] : []))
  const single = nav.items.filter((i) => !i.children) as Action[]
  const flat = (links: (typeof groups)[number]['links']): Action[] =>
    links.flatMap((l) => ('children' in l ? (l.label === 'Media' ? l.children : []) : [l]))
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <span className="logo-plate">
              <Logo />
            </span>
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          {[...groups.map((g) => ({ title: g.title, links: flat(g.links) })), { title: 'FONSS', links: [...single, nav.cta] }].map((c) => (
            <nav aria-label={c.title} key={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <a href={OFFICIAL_URL}>{OFFICIAL_URL.replace('https://', '')}</a>
        </p>
      </div>
    </footer>
  )
}
