import Link from 'next/link'
import React from 'react'
import { getMuseum, getNav } from './content'
import { SiteMenu } from './SiteMenu'
import { A, Palace, keep } from './ui'

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Acasă: Muzeul Istoriei, Culturii și Spiritualității Creștine de la Dunărea de Jos">
          <Palace />
          <span>
            Muzeul Istoriei, Culturii
            <br />
            și Spiritualității Creștine
            <br />
            de la Dunărea de Jos
          </span>
          <span className="short">
            Muzeul eparhial
            <br />
            din Galați
          </span>
        </Link>
        <SiteMenu items={nav.items} cta={nav.cta} />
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
      <div className="wrap">
        <div className="footer-top">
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
              <h2>Muzeul</h2>
              <ul>
                {[...plain, nav.cta].map((l) => (
                  <li key={l.label}>
                    <A href={l.href!}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div>
            <h2>{m.name}</h2>
            <address>
              {keep(m.address)}
              <br />
              <a href={m.phoneHref}>{m.phone}</a>
              <br />
              <a href={`mailto:${m.email}`}>{m.email}</a>
            </address>
          </div>
        </div>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={m.official}>{m.official}</A>
        </p>
      </div>
    </footer>
  )
}
