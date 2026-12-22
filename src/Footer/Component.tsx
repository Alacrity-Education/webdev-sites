import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { tel } from '@/utilities/phone'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Both addresses, the groups of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [{ notice }, nav, { places }] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  const groups = nav.items.filter((i) => i.children)
  const single = nav.items.filter((i) => !i.children) as MenuLink[]
  const list = (links: MenuLink[]) => (
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo alt="IMCOP, un acoperiș sigur" white />
          {places.map((p) => (
            <div key={p.id}>
              <h2>{p.title}</h2>
              <p>
                {p.lines.map((l) => (
                  <React.Fragment key={l}>
                    {joined(l)}
                    <br />
                  </React.Fragment>
                ))}
                Tel./fax: <a href={tel(p.phone)}>{p.phone}</a>
              </p>
            </div>
          ))}
          <nav aria-label="Pagini">
            {groups.map((g) => (
              <div key={g.label}>
                <h2>{g.label}</h2>
                {list(g.children as MenuLink[])}
              </div>
            ))}
            <div>
              <h2>IMCOP</h2>
              {list(single)}
            </div>
          </nav>
        </div>
        <p className="footer-notice">
          {notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
        </p>
      </div>
    </footer>
  )
}
