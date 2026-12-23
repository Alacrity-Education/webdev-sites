import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ title: string; links: MenuLink[] }> = ({ title, links }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the same groups as the menu and the notice that this site is unofficial. */
export async function Footer() {
  const [nav, c, { notice }] = await Promise.all([getGlobal<Nav>('header'), getContact(), getGlobal<{ notice: string }>('footer')])
  const inside = nav.items.flatMap((i) => i.children ?? [])
  const groups = inside.filter((i): i is MenuGroup => 'children' in i)
  const single = [...inside.filter((i): i is MenuLink => !('children' in i)), ...(nav.items.filter((i) => !i.children) as Action[])]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <address>
            <Logo />
            <p>{c.company}</p>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p className="footer-phones">
              {c.phones.map((t) => (
                <a href={t.href} key={t.href}>
                  {t.label}
                </a>
              ))}
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {groups.map((g) => (
            <Links key={g.label} links={g.children} title={g.label} />
          ))}
          <Links links={single} title="Pagini" />
        </div>
        <p className="footer-notice">
          {notice} <A href={OFFICIAL_URL}>danidoterm.ro</A>
        </p>
      </div>
    </footer>
  )
}
