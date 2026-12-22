import Link from 'next/link'
import React from 'react'
import { getNav, getSite } from './content'
import { SiteMenu } from './SiteMenu'
import type { MenuLink } from './SiteMenu'
import { A, Band } from './ui'

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={54} height={54} />
          <span>
            Centrul Județean pentru Conservarea <br />
            și Promovarea Culturii Tradiționale <br />
            <b>Bacău</b>
          </span>
        </Link>
        <SiteMenu items={nav.items} />
      </div>
    </header>
  )
}

const Links: React.FC<{ items: MenuLink[] }> = ({ items }) => (
  <ul>
    {items.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** The menu groups again, as columns, then the contact details and the unofficial notice. */
export async function SiteFooter() {
  const [nav, s] = await Promise.all([getNav(), getSite()])
  const single = nav.items.filter((g) => !g.children) as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Band cells={6} />
        <nav className="footer-groups" aria-label="Paginile site-ului">
          {nav.items
            .filter((g) => g.children)
            .map((g) => (
              <div key={g.label}>
                <h2>{g.label}</h2>
                <Links items={g.children!.flatMap((c) => ('children' in c ? c.children : [c]))} />
              </div>
            ))}
          <div>
            <h2>Direct la</h2>
            <Links items={single} />
          </div>
          <div>
            <h2>Sediul</h2>
            <address>
              {s.address}
              <br />
              <a href={s.phoneHref}>{s.phone}</a>
              <br />
              <a href={`mailto:${s.email}`}>{s.email}</a>
              <br />
              <A href={s.youtube}>YouTube</A>
            </address>
          </div>
        </nav>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={s.official}>culturatraditionalabacau.ro</A>
        </p>
      </div>
    </footer>
  )
}
