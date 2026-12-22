import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Shop } from '@/types'
import { tel } from '@/utilities/phone'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; text: string[]; notice: string }

/** Contact, the four shops, the pages of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav, { shops }] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getGlobal<{ shops: Shop[] }>('shops')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-contact">
            <Logo white />
            <strong className="sr">{f.name}</strong>
            <Paragraphs text={f.text} />
          </div>
          <div>
            <h2>Puncte de lucru în sectorul{'\u00a0'}1, București</h2>
            <ul className="footer-shops">
              {shops.map((s) => (
                <li key={s.id}>
                  {joined(s.name)}
                  {!s.address.startsWith('sector') && `, ${joined(s.address.split(',')[0]!)}`}
                  <br />
                  <a href={tel(s.phone)}>{s.phone}</a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {nav.items.map((l) => (
                <li key={l.href}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
        </p>
      </div>
    </footer>
  )
}
