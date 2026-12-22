import Link from 'next/link'
import React from 'react'
import { getNav, getSite } from './content'
import { SiteMenu } from './SiteMenu'
import type { MenuItem, MenuLink } from './SiteMenu'
import { A, keep } from './ui'

/** The chamber's own badge (the gate of the Alba Iulia citadel) and its name. */
export const Logo: React.FC = () => (
  <Link href="/" className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/insigna.webp" alt="" width={64} height={64} />
    <span>
      Camera Executorilor Judecătorești{' '}
      <br />
      de pe lângă Curtea de Apel Alba Iulia
    </span>
    <span className="sr-only">, pagina de început</span>
  </Link>
)

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Logo />
        <SiteMenu items={nav.items} />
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
  const [nav, s] = await Promise.all([getNav(), getSite()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <nav className="footer-groups" aria-label="Paginile site-ului">
          <div>
            <h2>Camera</h2>
            <Links
              items={[{ label: 'Acasă', href: '/' }, { label: 'Despre noi', href: '/despre-noi' }, ...(nav.items.filter((g) => !g.children) as MenuLink[])]}
            />
          </div>
          {nav.items
            .filter((g) => g.children)
            .map((g) => (
              <div key={g.label}>
                <h2>{g.label}</h2>
                <Links items={flat(g)} />
              </div>
            ))}
          <div>
            <h2>Sediul</h2>
            <address>
              {s.address}
              <br />
              {s.postal}
              <br />
              <a href={s.phoneHref}>{s.phone}</a>
              <br />
              <a href={`mailto:${s.email}`}>{s.email}</a>
            </address>
          </div>
        </nav>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={s.official}>cejalbaiulia.ro</A>
        </p>
      </div>
    </footer>
  )
}
