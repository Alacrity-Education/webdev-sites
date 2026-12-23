import type { ReactNode } from 'react'

import { LANDLINE, OFFICIAL, PHONE, PHONE2, STATION, TYRES } from '@content/company'
import { menu } from '@/site/menu'

import { Mail, nb, Tel, telHref } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Direct la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/"><img src="/brand/logo.svg" width={4070} height={1650} alt="Liber Trans Com, prima pagină" /></a>
          <a className="call" href={telHref(PHONE)} aria-label={`Sunați la dispecerat, ${PHONE}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <SiteMenu items={menu} cta={{ label: nb(PHONE), href: telHref(PHONE) }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <address>
            <strong>S.C. Liber Trans Com S.R.L.</strong><br />
            Autogara Giurgiu: {nb(STATION.street)}<br />
            Vulcanizare: {nb(TYRES.street)}<br />
            Municipiul Giurgiu, jud. Giurgiu
          </address>
          <p>
            <strong>Dispecerat</strong><br />
            <Tel n={PHONE} /><br />
            <Tel n={PHONE2} /><br />
            Tel./fax: <Tel n={LANDLINE} /><br />
            <Mail />
          </p>
          <nav aria-label="Meniul din subsol">
            <ul>{menu.map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href={OFFICIAL}>www.libertrans.ro</a>
        </p>
      </footer>
    </>
  )
}
