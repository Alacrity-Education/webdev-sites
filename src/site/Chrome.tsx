import Link from 'next/link'
import React from 'react'
import { getNav, getSite } from './content'
import { SiteMenu } from './SiteMenu'
import { A, Hem } from './ui'

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Centrul Cultural Vrancea, pagina de început">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={144} height={60} />
        </Link>
        <SiteMenu items={nav.items} cta={nav.cta} />
      </div>
      <Hem />
    </header>
  )
}

/** The menu groups again, as columns, then the contact details and the unofficial notice. */
export async function SiteFooter() {
  const [nav, s] = await Promise.all([getNav(), getSite()])
  const groups = nav.items.filter((i) => i.children)
  const single = nav.items.filter((i) => !i.children)
  return (
    <footer className="site-footer">
      <Hem />
      <div className="wrap">
        <nav className="footer-groups" aria-label="Paginile site-ului">
          {groups.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.children?.map((c) =>
                  'children' in c ? null : (
                    <li key={c.label}>
                      <A href={c.href}>{c.label}</A>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
          <div>
            <h2>Program și artă populară</h2>
            <ul>
              {single.map((i) => (
                <li key={i.label}>
                  <A href={i.href!}>{i.label}</A>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>
              <A href={nav.cta.href}>{nav.cta.label}</A>
            </h2>
            <address>
              {s.address}
              <br />
              <a href={s.phoneHref}>{s.phone}</a>
              <br />
              <a href={`mailto:${s.email}`}>
                {s.email.split('@')[0]}
                <wbr />@{s.email.split('@')[1]}
              </a>
              <br />
              {s.hoursLabel}
            </address>
          </div>
        </nav>
        <p className="legal">
          Pe site-ul oficial:{' '}
          {s.legal.map((l) => (
            <A key={l.href} href={l.href}>
              {l.label}
            </A>
          ))}
        </p>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={s.official}>centrulculturalvrancea.ro</A>
        </p>
      </div>
    </footer>
  )
}
