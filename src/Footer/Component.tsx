import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; notice: string }

const Links: React.FC<{ links: MenuLink[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Contact, the pages and groups of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const groups = nav.items.filter((i): i is MenuItem & { children: MenuLink[] } => !!i.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <nav aria-label="Oldalak">
            <h2>Oldalak</h2>
            <Links links={[...nav.items.filter((i) => !i.children), nav.cta] as MenuLink[]} />
          </nav>
          {groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              <Links links={g.children} />
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/\/$/, '')}</A>
        </p>
      </div>
    </footer>
  )
}
