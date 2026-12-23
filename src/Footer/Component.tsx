import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const List = ({ links }: { links: Action[] }) => (
  <ul>
    {links.map((l) => (
      <li key={l.label}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Both shops, the same groups as in the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([
    getGlobal<{ notice: string; products: Action[] }>('footer'),
    getGlobal<Nav>('header'),
    getGlobal<Contact>('contact'),
  ])
  const plain = nav.items.filter((i) => i.href && i.href !== '/produse') as Action[]
  const group = nav.items.find((i) => i.children)!
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo light />
          <address>
            {c.shops.map((s) => (
              <p key={s.id}>
                {s.address}
                <br />
                <a href={s.phone.href}>{s.phone.label}</a>
              </p>
            ))}
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          <nav aria-label="Pagini" className="footer-nav">
            <div>
              <h2>{group.label}</h2>
              <List links={group.children as MenuLink[]} />
            </div>
            <div>
              <h2>
                <A href="/produse">Produse de vânzare</A>
              </h2>
              <List links={f.products} />
            </div>
            <div>
              <h2>{c.name}</h2>
              <List links={plain} />
            </div>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
        </p>
      </div>
    </footer>
  )
}
