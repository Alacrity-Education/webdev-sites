import type { ReactNode } from 'react'

import { ADDRESS, NAME, OFFICIAL, PHONE } from '@content/company'
import { cta, menu, services } from '@/site/menu'

import { Hours, Mail, nb, Tel, telHref } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Direct la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/"><img src="/brand/logo.svg" width={6352} height={952} alt="Amex Logistic, prima pagină" /></a>
          <a className="call" href={telHref} aria-label={`Sună la ${PHONE}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
            <span aria-hidden="true">{nb(PHONE)}</span>
          </a>
          <SiteMenu items={menu} cta={cta} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div>
            <img className="footer-logo" src="/brand/logo.svg" width={6352} height={952} alt={NAME} loading="lazy" />
            <address>{ADDRESS.map((l) => <span key={l}>{l}</span>)}</address>
          </div>
          <div>
            <h2>Contact</h2>
            <ul><li><Tel /></li><li><Mail /></li><li><Hours /></li></ul>
          </div>
          <nav aria-label="Servicii, în subsol">
            <h2>Servicii</h2>
            <ul>{[{ label: 'Toate serviciile', href: '/servicii' }, ...services].map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          </nav>
          <nav aria-label="Pagini, în subsol">
            <h2>Pagini</h2>
            <ul>{[{ label: 'Acasă', href: '/' }, { label: 'Contact', href: '/contact' }, cta].map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="wrap disclaimer">Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: {OFFICIAL}</p>
      </footer>
    </>
  )
}
