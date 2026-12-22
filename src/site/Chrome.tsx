import Link from 'next/link'
import React from 'react'
import { getNav, getSite } from './content'
import { SiteMenu } from './SiteMenu'
import type { MenuLink } from './SiteMenu'
import { A, Stripe, keep } from './ui'

/** The centre's own logo: „cca”, its name and the embroidered stripe under it. */
export const Logo: React.FC = () => (
  <Link href="/" className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo.svg" alt="CCA" width={107} height={40} />
    <span>
      Centrul de Cultură și Artă
      <br />
      al Județului Hunedoara
      <Stripe />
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

/** The menu groups again, as columns, then the contact details and the unofficial notice. */
export async function SiteFooter() {
  const [nav, s] = await Promise.all([getNav(), getSite()])
  const groups = nav.items.filter((g) => g.children)
  const single = nav.items.filter((g) => !g.children) as MenuLink[]
  return (
    <footer className="site-footer">
      <Stripe />
      <div className="wrap">
        <nav className="footer-groups" aria-label="Paginile site-ului">
          {groups.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <Links items={g.children!.flatMap((c) => ('children' in c ? c.children : [c]))} />
              {g === groups[groups.length - 1] && (
                <>
                  <h2>Direct la</h2>
                  <Links items={[{ label: 'Acasă', href: '/' }, ...single, nav.cta]} />
                </>
              )}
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
              <br />
              <A href={s.facebook}>Facebook</A>
            </address>
          </div>
        </nav>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={s.official}>ccajhd.ro</A>
        </p>
      </div>
    </footer>
  )
}
