import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ links: MenuLink[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.label + l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** A dropdown repeated in the footer: its own links, then each group with its heading. */
const Group: React.FC<{ item: MenuItem }> = ({ item }) => {
  const own = item.children!.filter((c): c is MenuLink => !('children' in c))
  return (
    <nav aria-label={item.label} className={own.length < item.children!.length ? 'footer-wide' : undefined}>
      <h2>{item.label}</h2>
      <Links links={own} />
      <div className="footer-groups">
        {item.children!.map((c) =>
          'children' in c ? (
            <div key={c.label}>
              <h3>{c.label}</h3>
              <Links links={c.children} />
            </div>
          ) : null,
        )}
      </div>
    </nav>
  )
}

/** Address, phones and hours, the groups of the menu, the notice that the site is unofficial. */
export async function Footer() {
  const [c, nav] = await Promise.all([getGlobal<Contact>('contact'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p>
              {joined(c.address)}, {c.town}
            </p>
            {c.phones.map((p) => (
              <p key={p.href}>
                {p.label} <A href={p.href}>{p.number}</A>
              </p>
            ))}
            <p>
              <A href={`mailto:${c.email}`}>{c.email}</A>
            </p>
            <p>
              Luni–vineri {c.week[0]!.join('–')}
              <br />
              Sâmbătă și duminică închis
            </p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <Group item={g} key={g.label} />
            ))}
          <nav aria-label="Prim Decor">
            <h2>Prim Decor</h2>
            <Links links={nav.items.filter((i) => i.href) as MenuLink[]} />
          </nav>
        </div>
        <p className="footer-notice">
          <Md>{`Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: [primdecor.ro](${OFFICIAL_URL})`}</Md>
        </p>
      </div>
    </footer>
  )
}
