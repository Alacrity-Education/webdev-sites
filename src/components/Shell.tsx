import type { ReactNode } from 'react'

import { FAX, NAME, OFFICIAL, PHONE, PHONE_HOURS, PLACES } from '@content/company'
import { menu } from '@/site/menu'

import { Facebook, Mail, Tel, solid, tel } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/">
            <img src="/brand/mcdaniels-logo.webp" width={562} height={141} alt="Mc Daniels, transport persoane: prima pagină" />
          </a>
          <a className="call" href={tel(PHONE)} aria-label={`Sunați la ${PHONE}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <SiteMenu items={menu} cta={{ label: solid(PHONE), href: tel(PHONE) }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div>
            <p><strong>{NAME}</strong></p>
            {PLACES.map((p) => <p key={p.label}>{p.label}: {p.street}, {p.town}</p>)}
          </div>
          <div>
            <p>Telefon: <Tel /> <br />{PHONE_HOURS}</p>
            <p>Fax: <span className="nowrap">{FAX}</span></p>
            <p><Mail /></p>
            <p><Facebook>Facebook</Facebook></p>
          </div>
          <nav aria-label="Meniul din subsol">
            <ul>{menu.map((m) => <li key={m.href}><a href={m.href}>{m.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>mcdaniels.ro</a>
        </p>
      </footer>
    </>
  )
}
