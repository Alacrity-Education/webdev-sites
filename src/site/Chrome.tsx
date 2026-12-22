import Link from 'next/link'
import React from 'react'
import { getNav, getSite } from './content'
import { SiteMenu } from './SiteMenu'
import type { MenuLink } from './SiteMenu'
import { A, Rope } from './ui'

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={80} height={69} />
          <span>
            Centrul Județean pentru <br />
            Conservarea și Promovarea <br />
            Culturii Tradiționale <b>Teleorman</b>
          </span>
        </Link>
        <SiteMenu items={nav.items} cta={nav.cta} />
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
  const groups = nav.items.filter((g) => g.children)
  const single = nav.items.filter((g) => !g.children) as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Rope />
        <nav className="footer-groups" aria-label="Paginile site-ului">
          <div>
            <h2>Compartimente</h2>
            <Links items={single} />
          </div>
          {groups.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <Links items={g.children!.flatMap((c) => ('children' in c ? c.children : [c]))} />
            </div>
          ))}
          <div>
            <h2>Contact</h2>
            <address>
              {s.address}
              <br />
              {s.postal}
              <br />
              <a href={s.phoneHref}>{s.phone}</a>
              <br />
              <a href={`mailto:${s.email}`}>{s.email}</a>
              <br />
              <Link href={nav.cta.href}>Pagina de contact</Link>
            </address>
          </div>
        </nav>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={s.official}>culturateleorman.ro</A>
        </p>
      </div>
    </footer>
  )
}
