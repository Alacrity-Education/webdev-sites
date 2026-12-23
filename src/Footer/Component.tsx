import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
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

/** Both addresses, the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo alt="F&amp;P Eduardo" dark />
            {c.places.map((p) => (
              <p key={p.id}>
                <strong>{p.name}</strong>
                {p.lines.map(joined).join(', ')}
                <br />
                <A href={p.phoneHref}>{p.phone}</A>
              </p>
            ))}
            <p>
              <strong>E-mail</strong>
              {c.emails.map((e) => (
                <React.Fragment key={e}>
                  <A href={`mailto:${e}`}>{e}</A>
                  <br />
                </React.Fragment>
              ))}
            </p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={g.label} className="footer-long" key={g.label}>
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
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>fpeduardo.ro</A>
        </p>
      </div>
    </footer>
  )
}
