import React from 'react'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'

const Links: React.FC<{ title: string; links: Action[]; wide?: boolean }> = ({ title, links, wide }) => (
  <nav aria-label={title} className={wide ? 'wide' : undefined}>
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

/** Both addresses, the same groups as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [nav, c] = await Promise.all([getGlobal<Nav>('header'), getContact()])
  const single = nav.items.filter((i) => !i.children) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <h2>{c.name}</h2>
            {c.places.map((p) => (
              <p key={p.title}>
                <strong>{p.title}</strong>
                {p.address.map((l) => (
                  <span className="line" key={l}>
                    {joined(l)}
                  </span>
                ))}
                <a href={p.phone.href}>{p.phone.label}</a>
              </p>
            ))}
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <Links key={g.label} links={g.children as Action[]} title={g.label} wide />
            ))}
          <Links links={[...single, { label: 'Facebook', href: c.facebook }]} title="Pagini" />
        </div>
        <p className="footer-notice">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={c.official}>proplastgroup.ro</a>
        </p>
      </div>
    </footer>
  )
}
