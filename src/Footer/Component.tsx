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

/** Address, phones, the groups of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p>
              <Md>{`[${c.phone}](${c.phoneHref})`}</Md>
              <br />
              <Md>{`[${c.phone2}](${c.phone2Href})`}</Md>
              <br />
              <Md>{`[${c.email}](mailto:${c.email})`}</Md>
            </p>
            <p>
              <strong>Punct de lucru (birou)</strong>
              {joined(c.office.join(', '))}
            </p>
            <p>
              <strong>Sediu social (corespondență)</strong>
              {joined(c.seat.join(', '))}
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
          <nav aria-label="Firma">
            <h2>Firma</h2>
            <Links links={[...(nav.items.filter((i) => i.href) as MenuLink[]), { label: 'Protecția datelor personale (PDF)', href: c.privacy }]} />
          </nav>
        </div>
        <p className="footer-notice">
          {c.company}
          <br />
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>vt-trading.ro</A>
        </p>
      </div>
    </footer>
  )
}
