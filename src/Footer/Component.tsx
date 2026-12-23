import React from 'react'
import { Drum } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; notice: string }

const Links: React.FC<{ label: string; links: MenuLink[] }> = ({ label, links }) => (
  <nav aria-label={label}>
    <h2>{label}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the same groups as the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        {/* The cable of the logo, run along the whole footer. */}
        <div aria-hidden="true" className="cable">
          <svg height="72" viewBox="24 50 168 182" width="67">
            <Drum />
          </svg>
          <span />
          <svg height="20" viewBox="557 155 55 51" width="22">
            <path d="M557 155q8 25.5 0 51l55-25.5z" fill="currentColor" />
          </svg>
        </div>
        <div className="footer-grid">
          <address>
            <strong className="footer-name">{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <Links label="Pagini" links={nav.items.filter((i) => !i.children) as MenuLink[]} />
          {nav.items
            .filter((i) => i.children)
            .map((i) => (
              <Links key={i.label} label={i.label} links={i.children as MenuLink[]} />
            ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
