import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const flat = (g: MenuItem) => (g.children ?? []).flatMap((c) => ('children' in c ? (c as MenuGroup).children : [c as MenuLink]))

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
          <address>
            <Logo alt="Tip-Autoimpex" white />
            <p>
              <strong>TIP-AUTOIMPEX S.R.L.</strong>
              {c.address.map((l) => (
                <React.Fragment key={l}>
                  {joined(l)}
                  <br />
                </React.Fragment>
              ))}
            </p>
            <p>
              <A href={c.phoneHref}>{c.phone}</A>
              <br />
              <A href={`mailto:${c.email}`}>{c.email}</A>
            </p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={g.label} key={g.label}>
                <h2>{g.label}</h2>
                <Links links={flat(g)} />
              </nav>
            ))}
          <nav aria-label="Firma">
            <h2>Firma</h2>
            <Links links={[...(nav.items.filter((i) => i.href) as MenuLink[]), { label: 'Proiect finanțat de UE', href: '/proiect-finantat-de-ue' }]} />
          </nav>
        </div>
        <p className="footer-notice">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>tipautoimpex.ro</A>
        </p>
      </div>
    </footer>
  )
}
