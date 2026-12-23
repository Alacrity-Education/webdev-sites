import type { ReactNode } from 'react'

import { FAX, MOBILE, NAME, OFFICIAL, PHONE, STREET } from '@content/company'
import { menu } from '@/site/menu'

import { Mail, Tel } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/" aria-label="Darom Eurosat, prima pagină">
            <b>DAROM</b> Eurosat
            <span>transport rutier de marfă</span>
          </a>
          <SiteMenu items={menu} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <address>
            <strong>{NAME}</strong><br />
            {STREET}
          </address>
          <p>
            Telefon <Tel n={PHONE} /><br />
            Mobil <Tel n={MOBILE} /><br />
            Fax <span className="tel">{FAX}</span><br />
            <Mail />
          </p>
          <nav aria-label="Meniul din subsol">
            <ul>
              {menu.map((m) => (
                <li key={m.label}>
                  {m.children ? (
                    <>
                      <a href="/servicii">{m.label}</a>
                      <ul>
                        {m.children.slice(1).map((c) => 'href' in c && <li key={c.href}><a href={c.href}>{c.label}</a></li>)}
                      </ul>
                    </>
                  ) : <a href={m.href}>{m.label}</a>}
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>daromeurosat.ro</a>
        </p>
      </footer>
    </>
  )
}
