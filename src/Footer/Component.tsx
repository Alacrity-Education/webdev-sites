import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { official: { label: string; links: Action[] }; notice: string }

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

/** Addresses and phones, the same groups as the menu, the official site's own pages and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getContact()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Logo dark />
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </div>
          {c.places.map((p) => (
            <address key={p.name}>
              <h2>{p.name}</h2>
              <p>{joined(p.address.join(', '))}</p>
              {p.phones.map((t) => (
                <p key={t.href}>
                  <a href={t.href}>{t.label}</a>
                </p>
              ))}
            </address>
          ))}
        </div>
        <div className="footer-grid">
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <Links key={g.label} links={g.children as MenuLink[]} title={g.label} />
            ))}
          <Links links={nav.items.filter((i) => !i.children) as Action[]} title="Pagini" />
          <Links links={f.official.links} title={f.official.label} />
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>celena.ro</A>
        </p>
      </div>
    </footer>
  )
}
