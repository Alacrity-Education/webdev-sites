import type { ReactNode } from 'react'

import { DISPATCH, LEGAL, OFFICIAL, PHONE, SEAT, WORK } from '@content/company'
import { menu } from '@/site/menu'

import { Mail, Tel, TEL } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/">
            <img src="/brand/logo.svg" width="220" height="72" alt="Trans Expres Prompt, pagina principală" />
          </a>
          <SiteMenu items={menu} />
          <a className="call" href={TEL} aria-label={`Sunați la ${PHONE}`}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="currentColor" d="M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.2 11.400 11.400 0 0 0 3.600.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1 11.400 11.400 0 0 0 .6 3.600 1 1 0 0 1-.3 1Z" />
            </svg>
            <span>{PHONE.replaceAll(' ', '\u00a0')}</span>
          </a>
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div>
            <h2>{LEGAL}</h2>
            <p>Mobil: <Tel /><br /><Mail /><br /><Mail to={DISPATCH} /></p>
          </div>
          <address>
            <strong>Punct de lucru</strong><br />{WORK[0]}, {WORK[1]}<br />
            <strong>Sediu social</strong><br />{SEAT[0]}, {SEAT[1]}
          </address>
          <nav aria-label="Meniul din subsol">
            <ul>
              {menu.map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}
              <li><a href={`${OFFICIAL}termeni.html`}>Politica de confidențialitate (transexpresprompt.ro)</a></li>
            </ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>transexpresprompt.ro</a>
        </p>
      </footer>
    </>
  )
}
