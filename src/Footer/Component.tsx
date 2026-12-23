import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { Wordmark } from '@/components/Wordmark'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { address: string[]; contact: string[]; notice: string }

/** Address, phone and the same pages as the menu. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <address className="footer-grid">
          <Wordmark />
          <div>
            <Paragraphs text={f.address} />
          </div>
          <div>
            <Paragraphs text={f.contact} />
          </div>
        </address>
        <nav aria-label="Pagine del sito">
          <ul>
            {(nav.items as Action[]).map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </nav>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>avbleather.ro</A>
        </p>
      </div>
    </footer>
  )
}
