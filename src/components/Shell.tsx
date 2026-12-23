import type { ReactNode } from 'react'

import { COMPANY, PHONE, STREET, TOWN } from '@content/company'
import { services } from '@content/services'
import { menu, offer } from '@/site/menu'

import { Hours, Mail, nb, Tel, telHref } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Direct la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/"><img src="/brand/logo.svg" width={6400} height={1700} alt="Doral Steel, transporturi agabaritice: prima pagină" /></a>
          <a className="call" href={telHref(PHONE)} aria-label={`Sunați la ${nb(PHONE)}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <SiteMenu items={menu} cta={offer} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div>
            <p className="footer-name">{COMPANY}</p>
            <address>{nb('Str. Garoafei nr. 7')}{STREET.slice('Str. Garoafei nr. 7'.length)}<br />{TOWN}</address>
            <p><Tel /><br /><Mail /></p>
            <p>Program: <Hours /></p>
          </div>
          <nav aria-label="Servicii">
            <h2>Servicii</h2>
            <ul>{services.map((s) => <li key={s.id}><a href={`/servicii#${s.id}`}>{s.name}</a></li>)}</ul>
          </nav>
          <nav aria-label="Pagini">
            <h2>Doral Steel</h2>
            <ul>{[...menu.filter((m) => m.href), offer].map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="wrap disclaimer">Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: doralsteel.ro</p>
      </footer>
    </>
  )
}
