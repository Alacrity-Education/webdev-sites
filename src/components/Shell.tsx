import type { ReactNode } from 'react'

import { LEGAL, MOBILE, OFFICIAL, PHONE, STREET, TOWN } from '@content/company'
import { menu } from '@/site/menu'

import { Livery, Mail, Tel, telHref } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/"><img src="/brand/logo.svg" width={376} height={106} alt="GRIGMAN Spedition, pagina principală" /></a>
          <SiteMenu items={menu} cta={{ label: `Sunați: ${MOBILE.replaceAll(' ', ' ')}`, href: telHref(MOBILE) }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <Livery className="livery-dark" />
        <div className="wrap footer-top">
          <img className="footer-logo" src="/brand/logo-alb.svg" width={376} height={106} alt="GRIGMAN Spedition" />
          <address>
            <strong>{LEGAL}</strong><br />
            {STREET}<br />
            {TOWN}
          </address>
          <p>
            <Tel n={MOBILE} /><br />
            <Tel n={PHONE} /><br />
            <Mail />
          </p>
          <nav aria-label="Meniul din subsol">
            <ul>{menu.map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>grigman.ro</a>
        </p>
      </footer>
    </>
  )
}
