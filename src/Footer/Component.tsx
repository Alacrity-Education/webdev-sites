import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; tagline: string; address: string[]; notice: string }

const Links: React.FC<{ links: Action[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Contact, the menu with its group, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p className="tagline">{f.tagline}</p>
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((i) => (
              <nav aria-label={i.label} key={i.label}>
                <h2>{i.label}</h2>
                <Links links={i.children as Action[]} />
              </nav>
            ))}
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <Links links={nav.items.filter((i) => i.href) as Action[]} />
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
