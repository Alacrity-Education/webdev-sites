import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { other: { label: string; links: Action[] }; notice: string }

const Links: React.FC<{ title: string; links: Action[] }> = ({ title, links }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.label + l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)
const flat = (i: MenuItem): MenuLink[] => ((i.children ?? []) as (MenuLink | MenuGroup)[]).flatMap((c) => ('children' in c ? c.children : [c]))

/** Contact, the same groups as the menu, the company's other sites and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo light />
            <p>{c.name}</p>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            {c.phones.map((p) => (
              <p key={p.href}>
                Tel. <a href={p.href}>{p.label}</a>
              </p>
            ))}
            <p>
              <a href={`mailto:${c.emails[0]!.label}`}>{c.emails[0]!.label}</a>
            </p>
            {c.hours.map((h) => (
              <p key={h.label}>
                {h.label}: {h.value}
              </p>
            ))}
          </address>
          <div className="footer-groups">
            {nav.items
              .filter((i) => i.children)
              .map((g) => (
                <Links key={g.label} links={flat(g)} title={g.label} />
              ))}
            <Links links={[...(nav.items.filter((i) => !i.children) as Action[]), ...f.other.links]} title={f.other.label} />
          </div>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
