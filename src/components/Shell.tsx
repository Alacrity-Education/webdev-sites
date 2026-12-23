import type { ReactNode } from 'react'

import { FACEBOOK, NAME, OFFICIAL, PHONE, PHONE_OFFICE, PHONE_TOURS, STREET, TOWN } from '@content/company'
import { menu } from '@/site/menu'

import { Mail, Tel } from './Bits'
import { Header } from './Header'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <Header />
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
