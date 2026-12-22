import Link from 'next/link'
import React from 'react'
import { getNav, getSite } from './content'
import { SiteMenu } from './SiteMenu'
import { A, Waves } from './ui'

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Centrul Cultural „Dunărea de Jos” Galați, pagina de început">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={72} height={58} />
          <span>
            Centrul Cultural <b>Dunărea de Jos</b> Galați
          </span>
        </Link>
        <SiteMenu items={nav.items} cta={nav.cta} />
      </div>
    </header>
  )
}

/** The menu groups again, as columns, then the contact details and the unofficial notice. */
export async function SiteFooter() {
  const [nav, s] = await Promise.all([getNav(), getSite()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Waves />
        <nav className="footer-groups" aria-label="Paginile site-ului">
          {nav.items.map((g) => (
            <div key={g.label}>
              <h2>{g.href ? <A href={g.href}>{g.label}</A> : g.label}</h2>
              {g.children?.map((c) =>
                'children' in c ? (
                  <React.Fragment key={c.label}>
                    <h3>{c.label}</h3>
                    <ul>
                      {c.children.map((l) => (
                        <li key={l.href}>
                          <A href={l.href}>{l.label}</A>
                        </li>
                      ))}
                    </ul>
                  </React.Fragment>
                ) : (
                  <p key={c.href}>
                    <A href={c.href}>{c.label}</A>
                  </p>
                ),
              )}
            </div>
          ))}
          <div>
            <h2>
              <A href={nav.cta.href}>{nav.cta.label}</A>
            </h2>
            <address>
              {s.address}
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
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={s.official}>ccdj.ro</A>
        </p>
      </div>
    </footer>
  )
}
