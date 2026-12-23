import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ title: string; links: Action[] }> = ({ title, links }) => (
  <nav aria-label={title}>
    <h2>{joined(title)}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{joined(l.label)}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Both addresses, the same groups as the menu and the notice that this site is unofficial. */
export async function Footer() {
  const [nav, { showroom, factory }, { notice }] = await Promise.all([getGlobal<Nav>('header'), getContact(), getGlobal<{ notice: string }>('footer')])
  const groups = nav.items.filter((i) => i.children)
  const single = nav.items.filter((i) => !i.children) as Action[]
  // The headings inside "Produse" become columns of their own; its other links stay under its name.
  const columns = groups.flatMap((g) => {
    const own = g.children!.filter((c) => !('children' in c)) as MenuLink[]
    const inner = g.children!.filter((c) => 'children' in c) as MenuGroup[]
    return [{ label: g.label, children: own }, ...inner]
  })
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <Logo />
          {[showroom, factory].map((p) => (
            <address key={p.name}>
              <h2>{p.name}</h2>
              {p.address.map((l) => (
                <p key={l}>{joined(l)}</p>
              ))}
              <p>
                {p.phones.map((t) => (
                  <a className="line" href={t.href} key={t.href}>
                    {t.label}
                  </a>
                ))}
              </p>
              <p>
                <a href={`mailto:${p.email}`}>{p.email}</a>
              </p>
            </address>
          ))}
        </div>
        <div className="footer-grid">
          {columns.map((c) => (
            <Links key={c.label} links={c.children} title={c.label} />
          ))}
          <Links links={[...single, { label: 'Cerere de ofertă', href: '/cerere-de-oferta' }]} title="Pagini" />
        </div>
        <p className="footer-notice">
          {notice} <A href={OFFICIAL_URL}>arcom-gealan.ro</A>
        </p>
      </div>
    </footer>
  )
}
