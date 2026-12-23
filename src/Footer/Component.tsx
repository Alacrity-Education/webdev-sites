import React from 'react'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Company } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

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

/** A menu group in the footer: one link for each of its headings. */
const heads = (item: MenuItem) =>
  item.children!.map((c) => ('children' in c ? { label: c.label, href: c.children[0]!.href.replace(/#.*$/, '') } : c))

/** Contact, the same groups as the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav] = await Promise.all([getGlobal<Company>('company'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <strong className="footer-name">{c.name}</strong>
            <p>{joined(c.address)}</p>
            <p>
              Telefon: <a href={c.tel}>{c.phone}</a>
            </p>
            <p>Fax: {c.fax}</p>
            <p>
              E-mail: <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((i) => (
              <Links key={i.label} label={i.label} links={heads(i)} />
            ))}
          <Links label="Companie" links={nav.items.filter((i) => !i.children) as MenuLink[]} />
        </div>
        <p className="footer-notice">
          {c.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
