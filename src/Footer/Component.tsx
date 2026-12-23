import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ title: string; links: MenuLink[] }> = ({ title, links }) => (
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

/** Contact details, the same groups as the menu, the firm's other pages and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ more: { label: string; links: MenuLink[] } }>('footer'), getGlobal<Nav>('header'), getContact()])
  const groups = nav.items.flatMap((i) => i.children ?? []).filter((x): x is MenuGroup => 'children' in x)
  const pages = [...nav.items.filter((i) => i.href), ...nav.items.flatMap((i) => i.children ?? []).filter((x) => 'href' in x)] as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <Logo />
          <address>
            <p>
              {joined(c.address)}, {c.town}
            </p>
            <p>
              <a href={c.phone.href}>{c.phone.label}</a> · <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
        </div>
        <div className="footer-grid">
          <Links links={pages} title="Pagini" />
          {groups.map((g) => (
            <Links key={g.label} links={g.children} title={g.label} />
          ))}
          <Links links={f.more.links} title={f.more.label} />
        </div>
        <p className="footer-notice">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={OFFICIAL_URL}>portages.ro</A>
        </p>
      </div>
    </footer>
  )
}
