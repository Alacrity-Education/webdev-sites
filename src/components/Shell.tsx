import type { ReactNode } from 'react'

import { FACEBOOK, NAME, OFFICIAL, PHONE, PHONE_OFFICE, PHONE_TOURS, STREET, TOWN } from '@content/company'
import { menu } from '@/site/menu'

import { Mail, Tel, tel } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/">
            <img src="/brand/logo.svg" width={3260} height={840} alt="Viltrans, prima pagină" />
          </a>
          <a className="call" href={tel(PHONE)} aria-label={`Sună la ${PHONE}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <SiteMenu items={menu} cta={{ label: PHONE.replaceAll(' ', ' '), href: tel(PHONE) }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <address>
            <strong>{NAME}</strong><br />
            {STREET}<br />
            {TOWN}<br />
            <Mail /><br />
            <a href={FACEBOOK}>Facebook</a>
          </address>
          <dl>
            <div><dt>Excursii</dt><dd><Tel n={PHONE_TOURS} /></dd></div>
            <div><dt>Curse regulate și închirieri</dt><dd><Tel n={PHONE} /></dd></div>
            <div><dt>Informații generale</dt><dd><Tel n={PHONE_OFFICE} /></dd></div>
          </dl>
          <nav aria-label="Meniul din subsol">
            <ul>{menu.map((m) => <li key={m.href}><a href={m.href}>{m.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>viltrans.ro</a>
        </p>
      </footer>
    </>
  )
}
