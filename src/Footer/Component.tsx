import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ links: MenuLink[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Phone, e-mail, every published address, the groups of the menu, the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <Logo white />
          <p className="footer-phone">
            <A href={c.phoneHref}>{c.phone}</A>
          </p>
          <p>
            <A href={`mailto:${c.email}`}>{c.email}</A>
            <br />
            Program din 2016: {c.hours}. Sunați înainte de vizită.
          </p>
        </div>
        <div className="footer-grid">
          <address>
            <h2>Adrese</h2>
            {c.places.map((p) => (
              <p key={p.town}>
                <strong>{p.town}</strong> {joined(p.address)}
              </p>
            ))}
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={g.label} key={g.label}>
                <h2>{g.label}</h2>
                <Links links={g.children as MenuLink[]} />
              </nav>
            ))}
          <nav aria-label="Pacific">
            <h2>Pacific</h2>
            <Links links={nav.items.filter((i) => i.href) as MenuLink[]} />
          </nav>
        </div>
        <p className="footer-notice">
          <Md>{`Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: [pacificstore.ro](${OFFICIAL_URL})`}</Md>
        </p>
      </div>
    </footer>
  )
}
