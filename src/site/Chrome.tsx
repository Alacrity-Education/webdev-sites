import Link from 'next/link'
import React from 'react'
import { getBranch, getNav } from './content'
import { SiteMenu } from './SiteMenu'
import type { MenuItem, MenuLink } from './SiteMenu'
import { A, keep } from './ui'

export async function SiteHeader() {
  const [nav, f] = await Promise.all([getNav(), getBranch()])
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sigla.svg" alt="" width={52} height={52} />
          <span>
            <b>OAMGMAMR</b> <span>Filiala {f.county}</span>
          </span>
          <span className="sr-only">, pagina de început</span>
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
        <A href={l.href}>{keep(l.label)}</A>
      </li>
    ))}
  </ul>
)
const flat = (g: MenuItem) => g.children!.flatMap((c) => ('children' in c ? c.children : [c]))

/** The menu again, as columns, then the contact details and the unofficial notice. */
export async function SiteFooter() {
  const [nav, f] = await Promise.all([getNav(), getBranch()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-groups">
          {nav.items
            .filter((g) => g.children)
            .map((g) => (
              <nav key={g.label} aria-label={g.label}>
                <h2>{g.label}</h2>
                <Links items={flat(g)} />
              </nav>
            ))}
          <div>
            <h2>Filiala {f.county}</h2>
            <Links items={nav.items.filter((g) => !g.children) as MenuLink[]} />
            <address>
              {keep(f.contact.address)}
              <br />
              <a href={f.contact.phoneHref}>{f.contact.phone}</a>
              <br />
              <a href={`mailto:${f.contact.email}`}>{f.contact.email}</a>
            </address>
          </div>
        </div>
        <ul className="official-links">
          <li>Pe site-ul oficial:</li>
          {f.officialPages.map((l) => (
            <li key={l.href}>
              <A href={l.href}>{l.label}</A>
            </li>
          ))}
        </ul>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={f.official} className="nowrap">{f.officialLabel}</A>
        </p>
      </div>
    </footer>
  )
}
