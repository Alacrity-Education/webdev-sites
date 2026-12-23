import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { address: string[]; links: Action[]; notice: string }

const List: React.FC<{ title: string; links: Action[] }> = ({ title, links }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** The same items as the menu: each dropdown as its own list, the single pages in the last one. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <Paragraphs text={f.address} />
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <List key={g.label} links={g.children as MenuLink[]} title={g.label} />
            ))}
          <List links={[...(nav.items.filter((i) => !i.children) as Action[]), nav.cta, ...f.links]} title="Alex International" />
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>www.alexinternational.ro</A>
        </p>
      </div>
    </footer>
  )
}
