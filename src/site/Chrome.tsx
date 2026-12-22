import Link from 'next/link'
import React from 'react'
import { getFund, getNav } from './content'
import { describe } from './describe'
import { SiteMenu } from './SiteMenu'
import type { MenuItem, MenuLink } from './SiteMenu'
import { A, keep } from './ui'

export async function SiteHeader() {
  const [nav, f] = await Promise.all([getNav(), getFund()])
  return (
    <>
      <div className="strip">
        <div className="wrap">
          <p>
            Telefon <a href={f.contact.phoneHref}>{f.contact.phone}</a>
          </p>
          <p>
            <span className="wide">Program: </span>
            {describe(f.hours)}
          </p>
          <p className="wide">{keep(f.contact.address)}</p>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap">
          <Link href="/" className="logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/sigla-carp-galati.png" alt="" width={200} height={200} />
            <span>
              <b>{f.shortName}</b>
              <small>
                Casa de Ajutor Reciproc
                <br />a Pensionarilor
              </small>
            </span>
            <span className="sr-only">, pagina de început</span>
          </Link>
          <SiteMenu items={nav.items} />
        </div>
      </header>
    </>
  )
}

const flat = (g: MenuItem): MenuLink[] => (g.children ?? []).flatMap((c) => ('children' in c ? c.children : [c]))

/** The menu again, as columns, then the contact details and the unofficial notice. */
export async function SiteFooter() {
  const [nav, f] = await Promise.all([getNav(), getFund()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-groups">
          {nav.items
            .filter((g) => g.children)
            .map((g) => (
              <nav key={g.label} aria-label={g.label}>
                <h2>{g.label}</h2>
                <ul>
                  {flat(g).map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{keep(l.label)}</A>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
        </div>
        <address>
          <b>{f.shortName}</b>
          <span>{keep(f.contact.address)}</span>
          <span>
            Telefon <a href={f.contact.phoneHref}>{f.contact.phone}</a>
          </span>
          <span>{describe(f.hours)}</span>
          <a href={`mailto:${f.contact.email}`}>{f.contact.email}</a>
          <Link href="/contact">Contact</Link>
        </address>
        <p className="unofficial">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <A href={f.official} className="nowrap">
            {f.officialLabel}
          </A>
        </p>
      </div>
    </footer>
  )
}
