import React from 'react'
import { FullLogo } from '@/components/Logo'
import { A, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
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

/** Logo, contact details, the same groups as the menu, the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <FullLogo />
          <address>
            <h2>Contact</h2>
            <p className="footer-phone">
              <A href={c.phoneHref}>{c.phone}</A>
            </p>
            <p>
              <A href={`mailto:${c.email}`}>{c.email}</A>
            </p>
            <p>
              <Md>{c.address}</Md>
            </p>
          </address>
          <nav aria-label="Paginile site-ului">
            <h2>Pagini</h2>
            <Links links={nav.items.filter((i) => i.href) as MenuLink[]} />
          </nav>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={g.label} key={g.label}>
                <h2>{g.label}</h2>
                <Links links={g.children!.filter((x): x is MenuLink => 'href' in x)} />
                {g.children!
                  .filter((x): x is MenuGroup => 'children' in x)
                  .map((x) => (
                    <div className="footer-group" key={x.label}>
                      <h3>{x.label}</h3>
                      <Links links={x.children} />
                    </div>
                  ))}
              </nav>
            ))}
        </div>
        <p className="footer-notice">
          <Md>{`Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: [galeriaancora.ro](${OFFICIAL_URL})`}</Md>
        </p>
      </div>
    </footer>
  )
}
