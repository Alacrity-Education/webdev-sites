import React from 'react'
import { A, joined } from '@/components/Md'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem } from '@/Header/SiteMenu'
import type { Action, Place } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ title: string; links: Action[] }> = ({ title, links }) => (
  <nav aria-label={`${title}, în subsol`}>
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

/** Every address with its phones, the groups of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav, { places }] = await Promise.all([
    getGlobal<{ name: string; pages: string; notice: string }>('footer'),
    getGlobal<Nav>('header'),
    getGlobal<{ places: Place[] }>('places'),
  ])
  const groups = nav.items.filter((i): i is MenuItem & { children: Action[] } => !!i.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <span className="plaque">
            <Logo />
          </span>
          <strong>{f.name}</strong>
        </div>
        <div className="footer-grid">
          {places.map((p) => (
            <address key={p.id}>
              <h2>{p.name}</h2>
              <p>{joined(p.address)}</p>
              {p.phones.map((t) => (
                <p key={t.tel}>
                  {t.label}: <a href={`tel:${t.tel}`}>{t.number}</a>
                </p>
              ))}
            </address>
          ))}
          <Links links={nav.items.filter((i) => i.href) as Action[]} title={f.pages} />
          {groups.map((g) => (
            <Links key={g.label} links={g.children} title={g.label} />
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
