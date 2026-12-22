import Link from 'next/link'
import React from 'react'
import { getNav, getSite } from './content'
import { SiteMenu } from './SiteMenu'
import { A } from './ui'

export async function SiteHeader() {
  const nav = await getNav()
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="logo" aria-label="Cultură’n Șură, prima pagină">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={178} height={60} />
        </Link>
        <SiteMenu items={nav.items} cta={nav.cta} />
      </div>
    </header>
  )
}

/** The menu again, the contact details and the unofficial notice. */
export async function SiteFooter() {
  const [nav, s] = await Promise.all([getNav(), getSite()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-alb.svg" alt="Cultură’n Șură" width={238} height={80} loading="lazy" />
          <nav aria-label="Paginile site-ului">
            <ul>
              {nav.items.map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>
              <A href={nav.cta.href}>{nav.cta.label}</A>
            </h2>
            <ul>
              <li>
                <a href={`mailto:${s.email}`}>{s.email}</a>
              </li>
              <li>
                <A href={s.facebook}>Facebook</A>
              </li>
            </ul>
          </div>
        </div>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={s.official}>culturansura.ro</A>
        </p>
      </div>
    </footer>
  )
}
