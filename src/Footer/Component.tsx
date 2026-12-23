import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getLocal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; contact: string[]; pages: string; extra: Action; notice: string }

/** Company details and the same pages as the menu. */
export async function Footer({ lang }: { lang: Lang }) {
  const [f, nav] = await Promise.all([getLocal<FooterData>('footer', lang), getLocal<Nav>('header', lang)])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo white />
          <address>
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <address>
            <Paragraphs text={f.contact} />
          </address>
          <nav aria-label={f.pages}>
            <ul>
              {[...(nav.items as Action[]), f.extra].map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>www.greenseas.ro</A>
        </p>
      </div>
    </footer>
  )
}
