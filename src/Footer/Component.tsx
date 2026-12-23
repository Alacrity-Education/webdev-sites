import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; notice: string }

const Column: React.FC<{ title: string; links: MenuLink[] }> = ({ title, links }) => (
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

/** Contact, the menu with its two groups, and the notice that the site is unofficial. The top edge is drawn as a
 *  welded fence panel (.fence in globals.css). */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const pages = nav.items.filter((i) => !i.children) as MenuLink[]
  const groups = nav.items.flatMap((i) => (i.children ? [{ label: i.label, links: i.children.flatMap((c) => ('children' in c ? c.children : [c])) }] : []))
  return (
    <footer className="site-footer">
      <div aria-hidden="true" className="fence" />
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          {groups.map((g) => (
            <Column key={g.label} links={g.links} title={g.label} />
          ))}
          <Column links={pages} title="Firma" />
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
