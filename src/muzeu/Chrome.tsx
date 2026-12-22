import Link from 'next/link'
import React from 'react'
import { getMuseum, getNav } from './content'
import { SiteMenu } from './SiteMenu'
import { A, Tel, keep } from './ui'

/** The closure notice stands above the bar on every page. */
export async function SiteHeader() {
  const [nav, m] = await Promise.all([getNav(), getMuseum()])
  return (
    <>
      <aside className="alert" aria-label="Anunț important">
        <p className="wrap">
          <strong>{keep(m.alert.label)}</strong> {keep(m.alert.text)} <A href={m.alert.link.href}>{m.alert.link.label}</A>
        </p>
      </aside>
      <header className="site-header">
        <div className="wrap">
          <Link href="/" className="logo" aria-label={`${m.name}, pagina de început`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/muzeu.svg" alt="" width={196} height={33} />
            <span>
              Muzeul Județean de Istorie
              <br />
              și Arheologie Maramureș
            </span>
          </Link>
          <SiteMenu items={nav.items} cta={nav.cta} />
        </div>
      </header>
    </>
  )
}

/** The menu groups again, the addresses, and the unofficial notice. */
export async function SiteFooter() {
  const [nav, m] = await Promise.all([getNav(), getMuseum()])
  const groups = nav.items.filter((i) => i.children)
  const single = [...nav.items.filter((i) => !i.children), nav.cta]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <address>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/muzeu-alb.svg" alt="" width={196} height={33} loading="lazy" />
            <strong>{m.name}</strong>
            <span>{keep(m.address)}</span>
            <span>
              <Tel n={m.phone} />
            </span>
            <a href={`mailto:${m.email}`}>{m.email}</a>
            <A href={m.facebook}>Facebook</A>
          </address>
          <nav className="footer-groups" aria-label="Paginile site-ului">
            {groups.map((g) => (
              <div key={g.label}>
                <h2>{g.label}</h2>
                <ul>
                  {g.children!.flatMap((c) => ('children' in c ? c.children : [c])).map((l) => (
                    <li key={l.label}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2>Vizitați</h2>
              <ul>
                {single.map((l) => (
                  <li key={l.label}>
                    <A href={l.href!}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={m.official}>www.muzeubaiamare.ro</A>
        </p>
      </div>
    </footer>
  )
}
