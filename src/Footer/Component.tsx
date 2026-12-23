import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ links: MenuLink[]; className?: string }> = ({ links, className }) => (
  <ul className={className}>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Contact details, the groups of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav] = await Promise.all([getContact(), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo footer />
            <p>
              <strong>Naturasan SRL</strong>
              {joined(c.address)}
            </p>
            <p>
              Mobil: <a href={c.mobileHref}>{c.mobile}</a>
              <br />
              Telefon și fax: <a href={c.phoneHref}>{c.phone}</a>
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>
              {c.hours.map((h) => (
                <span key={h.days}>
                  {h.days}: {h.time}
                  <br />
                </span>
              ))}
              {c.callFirst}
            </p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={g.label} key={g.label}>
                <h2>{g.label}</h2>
                <Links className="footer-two" links={g.children as MenuLink[]} />
              </nav>
            ))}
          <nav aria-label="Pagini">
            <h2>Naturasan</h2>
            <Links links={nav.items.filter((i) => i.href) as MenuLink[]} />
          </nav>
        </div>
        <p className="footer-notice">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>naturasan.ro</A>
        </p>
      </div>
    </footer>
  )
}
