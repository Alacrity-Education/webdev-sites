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

/** Both depots, the hours, the groups of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p className="motto">Construiește pentru viitor!</p>
            {c.depots.map((d) => (
              <p key={d.address}>
                <strong>{d.name}</strong>
                {joined(d.address)}
              </p>
            ))}
            <p>
              <strong>Telefon și fax</strong>
              <Md>{`[${c.phone}](${c.phoneHref})`}</Md>
            </p>
            <p>
              <strong>E-mail</strong>
              <Md>{`[${c.email}](mailto:${c.email})`}</Md>
            </p>
            <p>
              <strong>Program (sunați înainte)</strong>
              {c.hours.map((h) => (
                <span key={h.days}>
                  {h.days}: {h.time}
                  <br />
                </span>
              ))}
            </p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={g.label} className="footer-group" key={g.label}>
                <h2>{g.label}</h2>
                <Links links={g.children as MenuLink[]} />
              </nav>
            ))}
          <nav aria-label="Firma">
            <h2>BricoDomo</h2>
            <Links links={nav.items.filter((i) => i.href) as MenuLink[]} />
            <p className="footer-fb">
              <A href="https://www.facebook.com/bricodomo">Facebook</A>
            </p>
          </nav>
        </div>
        <p className="footer-notice">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>www.bricodomo.ro</A>
        </p>
      </div>
    </footer>
  )
}
