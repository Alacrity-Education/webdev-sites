import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Group: React.FC<{ title: string; links: MenuLink[] }> = ({ title, links }) => (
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

/** Contact details, the groups of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Nav & { info: MenuLink[] }>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>
              <strong>{c.company}</strong>
              {joined(c.address)}
            </p>
            <p>
              {c.phones.map((p) => (
                <React.Fragment key={p.href}>
                  <A href={p.href}>{p.label}</A>
                  <br />
                </React.Fragment>
              ))}
              <A href={`mailto:${c.email}`}>{c.email}</A>
            </p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <Group key={g.label} links={g.children as MenuLink[]} title={g.label} />
            ))}
          <Group links={[...(nav.items.filter((i) => i.href) as MenuLink[]), ...nav.info]} title="Navoflex" />
        </div>
        <p className="footer-notice">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>www.navoflex.ro</A>
        </p>
      </div>
    </footer>
  )
}
