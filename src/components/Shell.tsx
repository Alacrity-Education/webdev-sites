import type { ReactNode } from 'react'

import { ADDRESS, OFFICIAL, PHONE, PHONE_ROUTES } from '@content/company'
import { menu } from '@/site/menu'

import { Mail, nb, Tel, tel } from './Bits'
import { FooterGroup } from './FooterGroup'
import { SiteMenu, type MenuLink } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  const groups = menu.filter((m) => m.children)
  const single = [...menu.filter((m) => !m.children), { label: 'Comunicate de presă', href: '/comunicate' }]
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/">
            <img src="/brand/exclusiv-lv.svg" width={2732} height={417} alt="Exclusiv LV, prima pagină" />
            <span>călătorește cu noi</span>
          </a>
          <a className="call" href={tel(PHONE)} aria-label={`Sunați la ${PHONE}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <SiteMenu items={menu} cta={{ label: nb(PHONE), href: tel(PHONE) }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <address>
            <strong>SC EXCLUSIV LV SRL</strong><br />
            {ADDRESS.replace('nr. ', 'nr. ')}<br />
            <Tel n={PHONE} /> (și fax)<br />
            <Tel n={PHONE_ROUTES} /><br />
            <Mail />
          </address>
          <nav className="footer-menu" aria-label="Meniul din subsol">
            <div className="footer-group footer-plain">
              <ul>{single.map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}</ul>
            </div>
            {groups.map((g) => (
              <div key={g.label} className="footer-group">
                <FooterGroup label={g.label}>
                  {(g.children as MenuLink[]).map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
                </FooterGroup>
              </div>
            ))}
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href={OFFICIAL}>www.exclusiv-lv.ro</a>
        </p>
      </footer>
    </>
  )
}
