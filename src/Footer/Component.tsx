import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; notice: string }

/** Company details and the same pages as the menu, plus the home page. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const pages = [{ label: 'Home', href: '/' }, ...(nav.items as Action[]), { label: 'Contact', href: '/contact' }]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo white />
          <address>
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <nav aria-label="All pages">
            <ul>
              {pages.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>develtor.ro</A>
        </p>
      </div>
    </footer>
  )
}
