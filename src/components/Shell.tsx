import type { ReactNode } from 'react'

import { FACEBOOK, NAME, OFFICIAL, PHONE, PHONE_2, PHONE_CLIENTS } from '@content/company'
import { menu } from '@/site/menu'

import { Mail, solid, Tel, tel } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/"><img src="/brand/logo.svg" width={8421} height={2336} alt="Copil Trans, prima pagină" /></a>
          <a className="call" href={tel(PHONE)} aria-label={`Sunați la ${PHONE}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <SiteMenu items={menu} cta={{ label: solid(PHONE), href: tel(PHONE) }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <address>
            <strong>{NAME}</strong><br />
            Adresa: de completat de companie<br />
            <Mail /><br />
            <a href={FACEBOOK}>Facebook</a>
          </address>
          <ul>
            <li><Tel n={PHONE} /></li>
            <li><Tel n={PHONE_2} /></li>
            <li><Tel n={PHONE_CLIENTS} /> <span>relații cu clienții</span></li>
          </ul>
          <nav aria-label="Meniul din subsol">
            <ul>{menu.map((m) => <li key={m.href}><a href={m.href}>{m.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>copiltrans.ro</a>
        </p>
      </footer>
    </>
  )
}
