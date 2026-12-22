import Link from 'next/link'
import React from 'react'
import { getMuseum, getNav } from './content'
import { SiteMenu } from './SiteMenu'
import { A, tel, tidy } from './ui'

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stema.webp" alt="" width={182} height={150} />
          <span>
            Muzeul de Istorie <span>„Paul Păltănea” Galați</span>
          </span>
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
              {g.children?.map((c) =>
                'children' in c ? (
                  <React.Fragment key={c.label}>
                    <h3>{c.label}</h3>
                    <ul>
                      {c.children.map((l) => (
                        <li key={l.label}>
                          <A href={l.href}>{tidy(l.label)}</A>
                        </li>
                      ))}
                    </ul>
                  </React.Fragment>
                ) : (
                  <ul key={c.label}>
                    <li>
                      <A href={c.href}>{tidy(c.label)}</A>
                    </li>
                  </ul>
                ),
              )}
              {g.href === '/contact' && (
                <address>
                  {m.address}
                  <br />
                  {m.phones.map((p) => (
                    <React.Fragment key={p}>
                      <a href={tel(p)}>{tidy(p)}</a>
                      <br />
                    </React.Fragment>
                  ))}
                  <a href={m.emails[0]!.href}>{m.emails[0]!.label}</a>
                  <br />
                  <A href={m.facebook}>Facebook</A>
                </address>
              )}
            </div>
          ))}
        </nav>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <A href={m.official}>migl.ro</A>
        </p>
      </div>
    </footer>
  )
}
