import Link from 'next/link'
import React from 'react'
import { getMuseum, getNav } from './content'
import { SiteMenu } from './SiteMenu'
import { A } from './ui'

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Muzeul de Istorie Turda, pagina de început">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={125} height={55} />
        </Link>
        <SiteMenu items={nav.items} cta={nav.cta} />
      </div>
    </header>
  )
}

/** The menu groups again, as columns, then the contact details and the unofficial notice. */
export async function SiteFooter() {
  const [nav, m] = await Promise.all([getNav(), getMuseum()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <nav className="footer-groups" aria-label="Paginile site-ului">
          {nav.items.map((g) => (
            <div key={g.label}>
              <h2>{g.href ? <A href={g.href}>{g.label}</A> : g.label}</h2>
              {g.children && (
                <ul>
                  {g.children
                    .flatMap((c) => ('children' in c ? c.children : [c]))
                    .map((l) => (
                      <li key={l.label}>
                        <A href={l.href}>{l.label}</A>
                      </li>
                    ))}
                </ul>
              )}
            </div>
          ))}
        </nav>
        <div className="footer-contact">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-alb.svg" alt="Muzeul de Istorie Turda" width={164} height={72} />
          <address>
            {m.locations[0]!.address}
            <br />
            <a href={m.phoneHref}>{m.phone}</a>
            <br />
            <a href={`mailto:${m.email}`}>{m.email}</a>
          </address>
          <p>
            {m.hours.days}: {m.hours.open}–{m.hours.closes}
            <br />
            {m.hours.closed}
            <br />
            Ultimul acces: {m.hours.lastEntry}
          </p>
          <p>
            <A href={nav.cta.href}>{nav.cta.label}</A>
            <br />
            <A href={m.facebook}>Facebook</A>
          </p>
        </div>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={m.official}>muzeulturda.com</A>
        </p>
      </div>
    </footer>
  )
}
