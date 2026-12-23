import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Action, Company } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { links: Action[]; notice: string }

const List: React.FC<{ items: MenuLink[] }> = ({ items }) => (
  <ul>
    {items.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{joined(l.label)}</A>
      </li>
    ))}
  </ul>
)

/** The same groups as the menu, then the single pages. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getGlobal<Company>('company')])
  const single = nav.items.filter((i) => !i.children) as Action[]
  const groups = nav.items.filter((i) => i.children) as (MenuItem & { children: NonNullable<MenuItem['children']> })[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="brand">
          <Logo />
        </div>
        <div className="footer-grid">
          <address>
            <strong>{c.name}</strong>
            <p>Sediu: {joined(c.office)}</p>
            <p>Punct de lucru: {c.site}</p>
            {c.phones.map((p) => (
              <p key={p.href}>
                <A href={p.href}>{p.label}</A>
              </p>
            ))}
            <p>
              <A href={`mailto:${c.emails[0]}`}>{c.emails[0]}</A>
            </p>
          </address>
          {groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              <List items={g.children.flatMap((x) => ('children' in x ? x.children : [x]))} />
            </nav>
          ))}
          <nav aria-label="Firma">
            <h2>Firma</h2>
            <List items={[...single, ...f.links]} />
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>www.generalservexim.ro</A>
        </p>
      </div>
    </footer>
  )
}
