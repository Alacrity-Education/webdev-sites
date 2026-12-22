import Link from 'next/link'
import React from 'react'
import { getNav, getSite } from './content'
import { SiteMenu } from './SiteMenu'
import { A, keep } from './ui'

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link
          href="/"
          className="logo"
          aria-label="Centrul Județean pentru Conservarea și Promovarea Culturii Tradiționale Gorj, pagina de început"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={60} height={61} />
          <span>
            <b>CJCPCT Gorj</b>
            Centrul Județean pentru Conservarea
            <br />
            și Promovarea Culturii Tradiționale
          </span>
        </Link>
        <SiteMenu items={nav.items} cta={nav.cta} />
      </div>
    </header>
  )
}

/** The menu groups again, then the contact details and the unofficial notice. */
export async function SiteFooter() {
  const [nav, s] = await Promise.all([getNav(), getSite()])
  const groups = nav.items.filter((i) => i.children)
  const single = nav.items.filter((i) => !i.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <nav className="footer-groups" aria-label="Paginile site-ului">
          <div>
            <h2>Pagini</h2>
            <ul>
              {single.map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </div>
          {groups.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.children!.map((c) =>
                  'children' in c ? null : (
                    <li key={c.href}>
                      <A href={c.href}>{keep(c.label)}</A>
                    </li>
                  ),
                )}
              </ul>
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
            </address>
          </div>
        </nav>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={s.official}>traditiigorj.ro</A>
        </p>
      </div>
    </footer>
  )
}
