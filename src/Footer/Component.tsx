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

/** Contact, the menu with its product group, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const pages = nav.items.map((i) => (i.children ? { label: i.label, href: (i.children[0] as MenuLink).href } : (i as MenuLink)))
  // The first link of a group is its overview page, already listed under "Pagini".
  const groups = nav.items.flatMap((i) => (i.children ? [{ label: i.label, links: i.children.slice(1) as MenuLink[] }] : []))
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <Column links={pages} title="Pagini" />
          {groups.map((g) => (
            <Column key={g.label} links={g.links} title={g.label} />
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
