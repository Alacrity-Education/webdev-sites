import React from 'react'
import type { Nav } from '@/Header/Component'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; notice: string }

/** Contact, the groups of the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const columns = [
    { label: 'Pagini', links: nav.items.filter((i) => i.href) as Action[] },
    ...nav.items.filter((i) => i.children).map((i) => ({ label: i.label, links: i.children as Action[] })),
  ]
  return (
    <footer className="site-footer dark">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          {columns.map((c) => (
            <nav aria-label={`${c.label}, în subsol`} className={c.links.length > 8 ? 'long' : undefined} key={c.label}>
              <h2>{c.label}</h2>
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
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
