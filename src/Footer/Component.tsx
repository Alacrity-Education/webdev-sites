import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { address: string[]; notice: string }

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
  const groups = nav.items.flatMap((i) => (i.children ?? []).flatMap((c) => ('children' in c ? [c] : [])))
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <Paragraphs text={f.address} />
          </address>
          {groups.map((g) => (
            <Links key={g.label} label={g.label} links={g.children} />
          ))}
          <Links label="Pagini" links={nav.items.filter((i) => !i.children) as MenuLink[]} />
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
