import type { ReactNode } from 'react'

import { BRAD, CUI, LANDLINE, MOBILE, MOBILE_TM, OFFICIAL, REG, TIMISOARA } from '@content/company'
import { menu } from '@/site/menu'

import { Mail, nb, Tel, telHref } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Direct la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/"><img src="/brand/logo.svg" width={1436} height={728} alt="Kargo Express, prima pagină" /></a>
          <a className="call" href={telHref(MOBILE)} aria-label={`Sunați la ${MOBILE}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <SiteMenu items={menu} cta={{ label: nb(MOBILE), href: telHref(MOBILE) }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div>
            <img src="/brand/logo-alb.svg" width={1436} height={728} alt="" loading="lazy" />
            <p>S.C. Kargo Express S.R.L.<br />{REG}<br />CUI {CUI}</p>
          </div>
          <address>
            <strong>Sediul central, Brad</strong><br />
            {nb(BRAD.street)}<br />{BRAD.town}<br />
            Mobil: <Tel n={MOBILE} /><br />
            Tel./fax: <Tel n={LANDLINE} /><br />
            <Mail />
          </address>
          <address>
            <strong>Centrul operativ Timișoara</strong><br />
            {TIMISOARA.street},<br />{TIMISOARA.detail}<br />{TIMISOARA.town}<br />
            Mobil: <Tel n={MOBILE_TM} />
          </address>
          <nav aria-label="Meniul din subsol">
            <ul>{menu.map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}</ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href={OFFICIAL}>kargoexpress.ro</a>
        </p>
      </footer>
    </>
  )
}
