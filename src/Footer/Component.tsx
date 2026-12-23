import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; motto: string; address: string[]; legal: MenuLink[]; notice: string }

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
        <div className="footer-grid">
          <address>
            <strong className="wordmark">{f.name}</strong>
            <p className="motto">{f.motto}</p>
            <Paragraphs text={f.address} />
          </address>
          <Links label="Pages" links={nav.items.filter((i) => !i.children) as MenuLink[]} />
          {nav.items
            .filter((i) => i.children)
            .map((i) => (
              <Links key={i.label} label={i.label} links={i.children as MenuLink[]} />
            ))}
          <Links label="Site information" links={f.legal} />
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
