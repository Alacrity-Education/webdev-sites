import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type Column = { label: string; links: Action[] }
type FooterData = { name: string; tagline: string; address: string[]; columns: Column[]; notice: string }

/** Contact, the menu, the services and products, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const columns: Column[] = [{ label: 'Pagini', links: nav.items as Action[] }, ...f.columns]
  return (
    <footer className="site-footer dark">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p className="tagline">{f.tagline}</p>
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          {columns.map((c) => (
            <nav aria-label={`${c.label}, în subsol`} key={c.label}>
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
