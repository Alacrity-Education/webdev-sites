import Link from 'next/link'
import React from 'react'
import { getMuseum, getNav } from './content'
import { SiteMenu } from './SiteMenu'
import { A } from './ui'

const BADGE = 'https://evmuzealetecuci.wordpress.com/wp-content/uploads/2023/12/amin-removebg-preview.png'

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Acasă: Muzeul de Istorie „Teodor Cincu” Tecuci">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BADGE}?w=180`} alt="" width={60} height={60} />
          <span>
            Muzeul de Istorie
            <br />
            „Teodor Cincu” Tecuci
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
  const plain = [{ label: 'Acasă', href: '/' }, ...nav.items.filter((i) => !i.children), nav.cta]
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
                {plain.map((l) => (
                  <li key={l.label}>
                    <A href={l.href!}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <div>
            <h2>Contact</h2>
            <address>
              {m.address}
              <br />
              <a href={m.phoneHref}>{m.phone}</a>
              <br />
              <a href={`mailto:${m.email}`}>{m.email}</a>
            </address>
            <ul>
              {m.social.map((s) => (
                <li key={s.href}>
                  <A href={s.href}>{s.label}</A>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={m.official}>evmuzealetecuci.wordpress.com</A>
        </p>
      </div>
    </footer>
  )
}
