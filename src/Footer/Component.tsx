import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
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

/** Contact details, the groups of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo alt="MaltaFina" />
          <address>
            <h2>{c.company}</h2>
            {c.places.map((p) => (
              <p key={p.name}>
                {p.name}: {p.address}, {p.town}
              </p>
            ))}
            <p>
              Telefon: <a href={c.phoneHref}>{c.phone}</a>
            </p>
            <p>
              E-mail: <a href={`mailto:${c.emails[0]}`}>{c.emails[0]}</a>
            </p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={g.label} key={g.label}>
                <h2>{g.label}</h2>
                <Links links={g.children as MenuLink[]} />
              </nav>
            ))}
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <Links links={nav.items.filter((i) => i.href) as MenuLink[]} />
          </nav>
        </div>
        <p className="footer-notice">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>patintermed.ro</A>
        </p>
      </div>
    </footer>
  )
}
