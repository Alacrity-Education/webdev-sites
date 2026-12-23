import type { ReactNode } from 'react'

import { NAME, OFFICIAL, PHONE } from '@content/company'
import { menu } from '@/site/menu'

import { Address, Mail, nb, Tel, telHref } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Direct la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/"><img src="/brand/logo.svg" width={520} height={100} alt="Transdadu, prima pagină" /></a>
          <a className="call" href={telHref} aria-label={`Sunați la ${PHONE}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <SiteMenu items={menu} cta={{ label: nb(PHONE), href: telHref }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div>
            <p className="firm">{NAME}</p>
            <p>Transport de marfă intern și internațional</p>
          </div>
          <div>
            <p>Telefon / fax: <Tel /></p>
            <p>E-mail: <Mail /></p>
          </div>
          <address>
            <p>Sediul social:</p>
            <Address />
          </address>
          <nav aria-label="Meniul din subsol">
            <ul>{menu.map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href={OFFICIAL}>transdadu.ro</a>
        </p>
      </footer>
    </>
  )
}
