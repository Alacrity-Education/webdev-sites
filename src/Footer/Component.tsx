import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ title: string; links: Action[] }> = ({ title, links }) => (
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
  const products = nav.items.find((i) => i.children)!
  const groups = products.children!.filter((x): x is MenuGroup => 'children' in x)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>
              {c.name}
              <br />
              {c.address[0]}
              <br />
              {c.address[1]}
            </p>
            <p>
              {[...c.phones, c.fax].map((p) => (
                <React.Fragment key={p.href}>
                  <a href={p.href}>{p.label}</a>
                  {p === c.fax && ' (tel./fax)'}
                  <br />
                </React.Fragment>
              ))}
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          <Links links={products.children!.filter((x): x is MenuLink => 'href' in x)} title={products.label} />
          {groups.map((g) => (
            <Links key={g.label} links={g.children} title={g.label} />
          ))}
          <Links links={nav.items.filter((i) => !i.children) as Action[]} title="Meniu" />
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
