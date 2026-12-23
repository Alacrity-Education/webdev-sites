import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ links: MenuLink[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** One group of the menu, with its small headings. */
const Group: React.FC<{ item: MenuItem }> = ({ item }) => {
  const children = item.children ?? []
  const groups = children.flatMap((c) => ('children' in c ? [c] : []))
  return (
    <>
      <Links links={children.filter((c): c is MenuLink => 'href' in c)} />
      {groups.length > 0 && (
        <div className="footer-groups">
          {groups.map((g) => (
            <div key={g.label}>
              <h3>{g.label}</h3>
              <Links links={g.children} />
            </div>
          ))}
        </div>
      )}
    </>
  )
}

/** Contact, the same groups as the menu and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  const [dental, medical, ...single] = nav.items
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p>{c.name}</p>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              Tel. <a href={c.main.href}>{c.main.label}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          <nav aria-label={medical!.label} className="footer-medical">
            <h2>{medical!.label}</h2>
            <Group item={medical!} />
          </nav>
          <nav aria-label="Alte pagini">
            <h2>{dental!.label}</h2>
            <Group item={dental!} />
            <div className="footer-single">
              <Links links={single as MenuLink[]} />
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
