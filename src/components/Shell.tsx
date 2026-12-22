import type { ReactNode } from 'react'

import { FACEBOOK, ITP, ITP_EMAIL, LEGAL, OFFICE, OFFICIAL, STREET, TAXI, TOWN } from '@content/company'
import { menu } from '@/site/menu'

import { Mail, Tel } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/" aria-label="Ali Trans Com Călărași, pagina principală">
            <b>ALI TRANS COM</b><span>Călărași</span>
          </a>
          <SiteMenu items={menu} cta={{ label: 'Contact', href: '/#contact' }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <address>
            <strong>{LEGAL}</strong><br />
            {STREET}, {TOWN}<br />
            <Mail /><br />
            <a href={FACEBOOK}>Facebook</a>
          </address>
          <dl>
            <div><dt>Dispecerat taxi</dt><dd><Tel n={TAXI} /></dd></div>
            <div><dt>Programări ITP</dt><dd><Tel n={ITP} /><br /><Mail to={ITP_EMAIL} /></dd></div>
            <div><dt>Sediul central, telefon / fax</dt><dd><Tel n={OFFICE[0]} /><br /><Tel n={OFFICE[1]} /></dd></div>
          </dl>
          <nav aria-label="Meniul din subsol">
            <ul>{menu.map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>alitrans.ro</a>
        </p>
      </footer>
    </>
  )
}
