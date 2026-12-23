import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined, Md } from '@/components/Md'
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

/** Address and phones, the groups of the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Nav>('header')])
  const [industrial, company] = nav.items.filter((i) => i.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>
              {joined(c.address)}
              <br />
              {c.town}
            </p>
            <p>
              <Md>{`Telefon [${c.phone}](${c.phoneHref})`}</Md>
              <br />
              <Md>{`Mobil [${c.mobile}](${c.mobileHref})`}</Md>
              <br />
              Fax {c.fax}
              <br />
              <Md>{`[${c.email}](mailto:${c.email})`}</Md>
            </p>
          </address>
          <Group links={industrial!.children as MenuLink[]} title={industrial!.label} />
          <Group links={nav.items.filter((i) => i.href) as MenuLink[]} title="Amenajări și lucrări" />
          <Group links={[{ label: 'Prima pagină', href: '/' }, ...(company!.children as MenuLink[])]} title={company!.label} />
        </div>
        <p className="footer-notice">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>pavone.ro</A>
        </p>
      </div>
    </footer>
  )
}
