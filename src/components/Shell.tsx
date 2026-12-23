import type { ReactNode } from 'react'

import { LEGAL, MAP, MOBILE, MOBILE_2, NAME, OFFICIAL, PHONE, STREET, TOWN } from '@content/company'
import { menu } from '@/site/menu'

import { Mail, Tel } from './Bits'
import { SiteMenu, type MenuLink } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/" aria-label={`${NAME}, ${TOWN}, pagina principală`}>
            <img src="/brand/inotator.svg" width="3817" height="739" alt="" />
            <span>Complex Sportiv <b>Delmadi</b></span>
          </a>
          <SiteMenu items={menu} cta={{ label: 'Contact', href: '/contact' }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <address>
            <strong>{NAME}</strong><br />
            {LEGAL}<br />
            <a href={MAP}>{STREET}, {TOWN}</a><br />
            <Tel n={PHONE} /><br />
            <Tel n={MOBILE} /><br />
            <Tel n={MOBILE_2} /><br />
            <Mail />
          </address>
          <nav className="footer-nav" aria-label="Meniul din subsol">
            {menu.filter((m) => m.children).map((m) => (
              <div key={m.label}>
                <h2>{m.label}</h2>
                <ul>
                  {(m.children as MenuLink[]).map((l) => (
                    <li key={l.href}>
                      <a href={l.href}>{l.label}{l.external && <><span aria-hidden="true"> ↗</span><span className="hidden"> (pe alt site)</span></>}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2>Alte pagini</h2>
              <ul>
                {menu.filter((m) => !m.children).map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}
                <li><a href="/contact">Contact</a></li>
              </ul>
            </div>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>www.delmadi.ro</a>
        </p>
      </footer>
    </>
  )
}
