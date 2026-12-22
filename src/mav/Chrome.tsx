import Link from 'next/link'
import React from 'react'
import { getMuseum, getNav } from './content'
import { SiteMenu } from './SiteMenu'
import { A, Hatch, keep } from './ui'

const Logo = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="https://mavgl.ro/img/logo-MAVGL.jpg" alt="Muzeul de Artă Vizuală Galați" width={300} height={78} />
)

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo">
          <Logo />
          <span className="sr-only">, prima pagină</span>
        </Link>
        <SiteMenu items={nav.items} />
      </div>
    </header>
  )
}

/** The menu again, as columns, then the contact details and the unofficial notice. */
export async function SiteFooter() {
  const [nav, m] = await Promise.all([getNav(), getMuseum()])
  const groups = nav.items.filter((i) => i.children)
  const plain = nav.items.filter((i) => !i.children)
  return (
    <footer className="site-footer">
      <Hatch />
      <div className="wrap">
        <nav aria-label="Paginile site-ului">
          {groups.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.children!
                  .flatMap((c) => ('children' in c ? c.children : [c]))
                  .map((l) => (
                    <li key={l.label}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
          <div>
            <h2>Muzeul de Artă Vizuală Galați</h2>
            <address>
              {keep(m.address)}
              <br />
              <a href={m.offices.phoneHref}>{m.offices.phone}</a> (muzeografi)
              <br />
              <a href={`mailto:${m.email}`}>{m.email}</a>
            </address>
            <ul>
              <li>
                <A href="/">Acasă</A>
              </li>
              {plain.map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
              <li>
                <A href={m.facebook}>Facebook</A>
              </li>
            </ul>
          </div>
        </nav>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={m.official}>mavgl.ro</A>
        </p>
      </div>
    </footer>
  )
}
