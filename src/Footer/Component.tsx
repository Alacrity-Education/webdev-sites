import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links = ({ links }: { links: MenuLink[] }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{joined(l.label)}</A>
      </li>
    ))}
  </ul>
)

/** Contact, the menu's pages in the same groups, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([
    getGlobal<{ notice: string }>('footer'),
    getGlobal<Nav>('header'),
    getGlobal<Contact>('contact'),
  ])
  const single = nav.items.filter((i) => i.href) as MenuLink[]
  const groups = nav.items.filter((i) => i.children) as Required<Pick<MenuItem, 'label' | 'children'>>[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo light />
            <p>{c.legal.map((l) => <span key={l}>{l}</span>)}</p>
            <p>{joined(c.address.join(', '))}</p>
            <p>
              {c.phones.map((p) => (
                <span key={p.label}>
                  {p.label} <a href={p.href}>{p.value}</a>
                </span>
              ))}
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <Links links={single} />
          </nav>
          {groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              <Links links={g.children.filter((x) => 'href' in x) as MenuLink[]} />
              {g.children.some((x) => 'children' in x) && (
                <div className="footer-groups">
                  {g.children.map((x) =>
                    'children' in x ? (
                      <div key={x.label}>
                        <h3>{x.label}</h3>
                        <Links links={x.children} />
                      </div>
                    ) : null,
                  )}
                </div>
              )}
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
