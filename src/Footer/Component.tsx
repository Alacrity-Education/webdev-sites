import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ title: string; links: Action[] }> = ({ title, links }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{joined(l.label)}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the same groups as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getContact()])
  const single = nav.items.filter((i) => !i.children) as Action[]
  // A menu group with subheadings gives one footer list for each of them.
  const lists = nav.items
    .filter((i) => i.children)
    .flatMap((g) => {
      const subs = g.children!.filter((x): x is MenuGroup => 'children' in x)
      return subs.length ? subs.map((s) => ({ title: s.label, links: s.children as Action[] })) : [{ title: g.label, links: g.children as Action[] }]
    })
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="Metropolitan Construct" height="62" loading="lazy" src="/logo-white.svg" width="285" />
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p className="footer-direct">
              {[c.phone, ...c.mobiles].map((p) => (
                <a href={p.href} key={p.href}>
                  {p.label}
                </a>
              ))}
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          <Links links={lists[0]!.links} title={lists[0]!.title} />
          <div>
            {lists.slice(1, 3).map((l) => (
              <Links key={l.title} links={l.links} title={l.title} />
            ))}
          </div>
          <div>
            {lists.slice(3).map((l) => (
              <Links key={l.title} links={l.links} title={l.title} />
            ))}
            <Links links={[...single, { label: 'Cerere ofertă', href: '/cerere-oferta' }]} title="Firma" />
          </div>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>metropolitan-construct.ro</A>
        </p>
      </div>
    </footer>
  )
}
