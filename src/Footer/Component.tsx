import React from 'react'
import { Address } from '@/components/Address'
import { A } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ title: string; links: MenuLink[] }> = ({ title, links }) => (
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

/** Contact, the same groups as the menu and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getContact()])
  const groups = nav.items.filter((i) => i.children)
  const single = [{ label: 'Acasă', href: '/' }, ...(nav.items.filter((i) => !i.children) as MenuLink[]), nav.cta]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Address c={c} />
          {groups.slice(0, 3).map((g) => (
            <Links key={g.label} links={g.children as MenuLink[]} title={g.label} />
          ))}
          <div>
            <Links links={groups[3]!.children as MenuLink[]} title={groups[3]!.label} />
            <Links links={single} title="Pagini" />
          </div>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
