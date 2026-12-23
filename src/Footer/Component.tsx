import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const List: React.FC<{ links: MenuLink[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Contact, the same groups as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  const groups = nav.items.filter((i) => i.children)
  const single = nav.items.filter((i) => !i.children) as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <address>
            <Logo />
            <p>{c.name}</p>
            <p>
              Tel. <a href={c.phone.href}>{c.phone.label}</a>
            </p>
            <p>Fax {c.fax}</p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>Adresa: de completat</p>
          </address>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <List links={single} />
          </nav>
          {groups.map((g) => (
            <nav aria-label={g.label} className="footer-group" key={g.label}>
              <h2>{g.label}</h2>
              <List links={g.children!.filter((s) => !('children' in s)) as MenuLink[]} />
              <div>
                {(g.children!.filter((s) => 'children' in s) as MenuGroup[]).map((s) => (
                  <section key={s.label}>
                    <h3>{s.label}</h3>
                    <List links={s.children} />
                  </section>
                ))}
              </div>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
