import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; notice: string }

/** A menu group's links; a group inside it counts as one link when it has its own page. */
const linksOf = (item: MenuItem): Action[] =>
  (item.children ?? []).flatMap((c) => ('children' in c ? (c.href ? [{ label: c.label, href: c.href }] : c.children) : [c]))

const Links: React.FC<{ title: string; links: Action[] }> = ({ title, links }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{joined(l.label)}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the groups and pages of the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          {nav.items.filter((i) => i.children).map((i) => (
            <Links key={i.label} links={linksOf(i)} title={i.label} />
          ))}
          <Links links={[...nav.items.filter((i) => i.href), nav.cta] as Action[]} title="Firma" />
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
