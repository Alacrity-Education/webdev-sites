import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const flat = (g: MenuItem): MenuLink[] => (g.children ?? []).flatMap((c) => ('children' in c ? c.children : [c]))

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

/** Contact, the same groups as the menu and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p>{c.name}</p>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              Tel. <a href={c.phone.href}>{c.phone.label}</a>
            </p>
            <p>Fax {c.fax}</p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <Links key={g.label} links={flat(g)} title={g.label} />
            ))}
          <Links links={nav.items.filter((i) => !i.children) as MenuLink[]} title="Radiomed" />
        </div>
        <p className="footer-company">
          CUI {c.cui}, Registrul Comerțului {c.registration}, capital social {c.capital}
        </p>
        <p>
          {f.notice} <A href={OFFICIAL_URL}>radiomed.ro</A>
        </p>
      </div>
    </footer>
  )
}
