import type { ReactNode } from 'react'

import { FAX, LEGAL, MOBILE, OFFICIAL, PHONE, STREET, TOWN } from '@content/company'
import { menu } from '@/site/menu'

import { Mail, Tel, telHref } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/"><img src="/brand/logo.svg" width={1430} height={192} alt="Opris Trans, pagina principală" /></a>
          <SiteMenu items={menu} />
          <a className="btn header-call" href={telHref(MOBILE)}><span>Sună</span> <span className="number">{MOBILE.replaceAll(' ', '\u00a0')}</span></a>
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <address>
            <img src="/brand/logo-white.svg" width={1430} height={192} alt="" />
            <strong>{LEGAL}</strong><br />
            {STREET}<br />{TOWN}
          </address>
          <dl>
            <div><dt>Telefon</dt><dd><Tel n={PHONE} /></dd></div>
            <div><dt>Mobil</dt><dd><Tel n={MOBILE} /></dd></div>
            <div><dt>Fax</dt><dd className="nowrap">{FAX}</dd></div>
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
          </dl>
          <nav aria-label="Meniul din subsol">
            <ul>{menu.map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>opristrans.ro</a>
        </p>
      </footer>
    </>
  )
}
