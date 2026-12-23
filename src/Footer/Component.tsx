import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import { A, joined } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL, tel } from '@/utilities/siteMetadata'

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

/** The same groups as the menu, then the company. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getCompany()])
  const pages = nav.items.flatMap((i) => (i.children ?? [i as MenuLink]).filter((l): l is MenuLink => 'href' in l))
  const groups = nav.items.flatMap((i) => (i.children ?? []).filter((g): g is MenuGroup => 'children' in g))
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{c.name}</h2>
            <address>{joined(c.address)}</address>
            <p>
              <a href={tel(c.phone)}>{c.phone}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p className="footer-social">
              {c.social.map((s) => (
                <A href={s.href} key={s.href}>
                  {s.label}
                </A>
              ))}
            </p>
          </div>
          <Links links={[...pages, nav.cta]} title="Funeris" />
          {groups.map((g) => (
            <Links key={g.label} links={g.children} title={g.label} />
          ))}
        </div>
        <div className="footer-notice">
          <p>
            {f.notice} <a href={OFFICIAL_URL}>funeris.ro</a>
          </p>
          <p>
            <A href={c.privacy}>Confidențialitate</A>
          </p>
        </div>
      </div>
    </footer>
  )
}
