import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; tagline: string; address: string[]; pages: string; notice: string }

const Links: React.FC<{ links: MenuLink[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Contact, the same groups as the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const groups = nav.items.filter((i) => i.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p className="tagline">{f.tagline}</p>
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <nav aria-label={f.pages}>
            <h2>{f.pages}</h2>
            <Links links={[...(nav.items.filter((i) => !i.children) as MenuLink[]), nav.cta]} />
          </nav>
          {groups.map((g) => (
            <nav aria-label={g.label} className="footer-group" key={g.label}>
              <h2>{g.label}</h2>
              <Links links={g.children as MenuLink[]} />
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
