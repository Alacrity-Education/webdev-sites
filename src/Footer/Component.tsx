import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; contact: { label: string; lines: string[] }; notice: string }

/** Address, phone and e-mail, the pages of the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <address>
            <strong>{f.contact.label}</strong>
            <Paragraphs text={f.contact.lines} />
          </address>
          <nav aria-label="Pagini">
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
