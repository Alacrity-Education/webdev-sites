import Link from 'next/link'
import React from 'react'
import { getFooter, getMuseum, getNav } from './content'
import { HeaderNav } from './HeaderNav'
import { OpenNow } from './OpenNow'
import { A } from './ui'

export async function SiteHeader() {
  const [nav, m] = await Promise.all([getNav(), getMuseum()])
  return (
    <header className="site-header">
      <div className="strip">
        <div className="wrap">
          <OpenNow fallback={`${m.hours.days}: ${m.hours.open}–${m.hours.closes}`} />
          <a href={m.phoneHref}>{m.phone}</a>
        </div>
      </div>
      <div className="wrap bar">
        <Link href="/" className="logo" aria-label="Muzeul de Istorie Turda, pagina de început">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={125} height={55} />
        </Link>
        <HeaderNav nav={nav} />
      </div>
    </header>
  )
}

export async function SiteFooter() {
  const [footer, m] = await Promise.all([getFooter(), getMuseum()])
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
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
        </div>
        {footer.columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2>{c.title}</h2>
            <ul>
              {c.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap unofficial">
        <p>
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href={m.official}>muzeulturda.com</a>
        </p>
      </div>
    </footer>
  )
}
