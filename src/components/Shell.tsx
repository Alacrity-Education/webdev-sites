import type { ReactNode } from 'react'

import { DATED, LEGAL_NAME, NAME, OFFICIAL } from '@content/company'
import { menu } from '@/site/menu'

import { Address, Mail, Phone } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Direct la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/" aria-label={`${NAME}, prima pagină`}>{NAME}</a>
          <SiteMenu items={menu} cta={{ label: 'Cererea de ofertă', href: '/contact#oferta' }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>
        <p className="dated"><span className="wrap">{DATED}</span></p>
        {children}
      </main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div>
            <p className="footer-name">{LEGAL_NAME}</p>
            <p>Transport internațional de mărfuri generale și transport ADR specializat</p>
            <p className="footer-dated">{DATED}</p>
          </div>
          <dl>
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
            <div><dt>Telefon</dt><dd><Phone /></dd></div>
            <div><dt>Adresă</dt><dd><Address /></dd></div>
          </dl>
          <nav aria-label="Meniul din subsol">
            <ul>{menu.map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: {OFFICIAL}
        </p>
      </footer>
    </>
  )
}
