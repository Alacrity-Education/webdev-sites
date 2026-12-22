import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; motto: string; address: string[]; notice: string }

/** Contact, the same pages as the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p className="motto">{f.motto}</p>
          </div>
          <address>
            <h2>{f.name}</h2>
            <Paragraphs text={f.address} />
          </address>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {nav.items.map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{l.label}</A>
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
