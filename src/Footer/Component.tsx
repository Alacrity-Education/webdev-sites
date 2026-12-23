import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; company: string; links: Action[]; notice: string }

const Links: React.FC<{ title: string; links: Action[] }> = ({ title, links }) => (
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

/** The same groups as the menu, then the pages that stand alone in it. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const groups = nav.items.flatMap((i) => i.children ?? []).filter((c): c is MenuGroup => 'children' in c)
  const single = nav.items.filter((i) => !i.children) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          {groups.map((g) => (
            <Links key={g.label} links={g.children} title={g.label} />
          ))}
          <Links links={[...single, ...f.links]} title={f.company} />
        </div>
        <p className="footer-notice">
          {f.notice} <a href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https:\/\/|\/$/g, '')}</a>
        </p>
      </div>
    </footer>
  )
}
