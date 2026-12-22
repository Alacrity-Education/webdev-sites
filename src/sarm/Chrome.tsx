import Link from 'next/link'
import React from 'react'
import { getNav, getSociety } from './content'
import { SiteMenu } from './SiteMenu'
import { A, Meteor } from './ui'

export async function SiteHeader() {
  const [nav, s] = await Promise.all([getNav(), getSociety()])
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label={`${s.name}, pagina de început`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.logo} alt="SARM" width={350} height={126} />
        </Link>
        <SiteMenu items={nav.items} cta={nav.cta} />
      </div>
    </header>
  )
}

/** The menu groups again, as columns, then the contact details and the unofficial notice. */
export async function SiteFooter() {
  const [nav, s] = await Promise.all([getNav(), getSociety()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-contact">
          <div>
            <Meteor />
            <p className="footer-name">{s.name}</p>
          </div>
          <address>
            {s.postal.map((l) => (
              <React.Fragment key={l}>
                {l}
                <br />
              </React.Fragment>
            ))}
          </address>
          <p>
            {s.emails.map((e) => (
              <React.Fragment key={e.address}>
                <a href={`mailto:${e.address}`}>{e.address}</a>
                <br />
              </React.Fragment>
            ))}
            <A href={s.facebook}>Facebook</A>
          </p>
        </div>
        <nav className="footer-groups" aria-label="Paginile site-ului">
          {nav.items.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {(g.children ?? [])
                  .flatMap((c) => ('children' in c ? c.children : [c]))
                  .map((l) => (
                    <li key={l.label}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </nav>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={s.official}>www.sarm.ro</A>
        </p>
      </div>
    </footer>
  )
}
