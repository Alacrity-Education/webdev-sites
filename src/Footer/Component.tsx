import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; lines: string[]; notice: string }

/** Contact, the pages of the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo />
          <address>
            <strong>{f.name}</strong>
            <Paragraphs text={f.lines} />
          </address>
          <nav aria-label="Paginile site-ului">
            <ul>
              {nav.items.map((i) => (
                <li key={i.href}>
                  <A href={i.href!}>{i.label}</A>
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
