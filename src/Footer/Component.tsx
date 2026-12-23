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
        <A href={l.href}>{joined(l.label)}</A>
      </li>
    ))}
  </ul>
)

/** Address, the sales phones, the groups of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p>
              {c.address.map((l) => (
                <span key={l}>
                  {joined(l)}
                  <br />
                </span>
              ))}
            </p>
            {Object.values(c.departments).map((d) => (
              <p key={d.title}>
                <strong>{d.title}</strong>
                <Md>{`[${d.phone}](${d.phoneHref})`}</Md>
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
          <nav aria-label="Firma">
            <h2>Blaustern</h2>
            <Links
              links={[...(nav.items.filter((i) => i.href) as MenuLink[]), nav.cta, { label: 'Căutare după cod', href: '/modele' }]}
            />
          </nav>
        </div>
        <p className="footer-notice">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>blaustern.ro</A>
        </p>
      </div>
    </footer>
  )
}
