import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { slogan: string; official: { label: string; links: Action[] }; notice: string }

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

/** Contact, the same groups as the menu, the official site's own pages and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  const groups = nav.items.filter((i) => i.children)
  const single = nav.items.filter((i) => !i.children) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo dark />
            <strong>{c.name}</strong>
            {c.address.map((l) => (
              <p key={l}>{l}</p>
            ))}
            {c.phones.map((p) => (
              <p key={p.href}>
                Tel. <a href={p.href}>{p.label}</a>
              </p>
            ))}
            <p>
              Tel./fax <a href={c.fax.href}>{c.fax.label}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p className="slogan">„{f.slogan}”</p>
          </address>
          {groups.map((g) => (
            <Links key={g.label} links={g.children as MenuLink[]} title={g.label} />
          ))}
          <div className="footer-last">
            <Links links={single} title="Pagini" />
            <Links links={f.official.links} title={f.official.label} />
          </div>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
