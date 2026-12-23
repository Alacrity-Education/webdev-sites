import type { ReactNode } from 'react'

import { COUNTY, NAME, OFFICIAL, STREET, TOWN } from '@content/company'
import { contact, menu } from '@/site/menu'

import { Mail, Tel } from './Bits'
import { Mark } from './Drawings'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/" aria-label={`${NAME}, prima pagină`}>
            <Mark />
            <span><b>{NAME}</b><small>Utilaje și transport marfă</small></span>
          </a>
          <SiteMenu items={menu} cta={contact} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-top">
            <address>
              <strong>{NAME} SRL</strong>
              <span>{STREET}, {TOWN}, {COUNTY}</span>
              <span>Telefon / fax: <Tel /></span>
              <span>E-mail: <Mail /></span>
            </address>
            <nav aria-label="Meniul din subsol">
              <ul className="footer-nav">
                {[...menu, contact].map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}
              </ul>
            </nav>
          </div>
          <p className="disclaimer">
            Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>apazol.ro</a>
          </p>
        </div>
      </footer>
    </>
  )
}
