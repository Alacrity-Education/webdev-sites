import type { ReactNode } from 'react'

import { ADDRESS, CUI, FACEBOOK, FAX, LEGAL, MAP, MOBILE, OFFICE, OFFICIAL, PRIVACY, REG } from '@content/company'
import { menu } from '@/site/menu'

import { Mail, nb, Tel, telHref } from './Bits'
import { SiteMenu, type MenuGroup, type MenuItem, type MenuLink } from './SiteMenu'

const flat = (m: MenuItem): MenuLink[] =>
  m.children ? m.children.flatMap((c) => ('children' in c ? (c as MenuGroup).children : [c as MenuLink])) : []

export function Shell({ children }: { children: ReactNode }) {
  const groups = menu.filter((m) => m.children)
  const single = menu.filter((m) => !m.children)
  return (
    <>
      <a className="skip" href="#continut">Direct la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/"><img src="/brand/logo.svg" width={1854} height={388} alt="Paul Trans, prima pagină" /></a>
          <a className="call" href={telHref(MOBILE)} aria-label={`Sunați la ${MOBILE}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <SiteMenu items={menu} cta={{ label: 'Cere ofertă', href: '/cerere-oferta' }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div>
            <img className="footer-logo" src="/brand/logo-alb.svg" width={1854} height={388} alt="Paul Trans" loading="lazy" />
            <address>{ADDRESS.map((l) => <span key={l}>{l}</span>)}<a href={MAP}>Caută pe Google Maps</a></address>
          </div>
          <dl>
            <div><dt>Mobil, 24/24 h</dt><dd><Tel n={MOBILE} /></dd></div>
            <div><dt>Birou</dt><dd><Tel n={OFFICE} /></dd></div>
            <div><dt>Fax</dt><dd>{nb(FAX)}</dd></div>
            <div><dt>E-mail</dt><dd><Mail /></dd></div>
          </dl>
          <p className="footer-legal">{LEGAL}<br />CUI {CUI}<br />Reg. com. {REG}<br /><a href={FACEBOOK}>Facebook</a><br /><a href={PRIVACY}>Protecția datelor (GDPR)</a></p>
        </div>
        <nav className="wrap footer-nav" aria-label="Meniul din subsol">
          {groups.map((m) => (
            <div key={m.label} className={flat(m).length > 8 ? 'long' : undefined}>
              <h2>{m.label}</h2>
              <ul>{flat(m).map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
            </div>
          ))}
          <div>
            <h2>Paul Trans</h2>
            <ul>{[{ label: 'Acasă', href: '/' }, ...single, { label: 'Cere ofertă', href: '/cerere-oferta' }].map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
          </div>
        </nav>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>www.paul-trans.ro</a>
        </p>
      </footer>
    </>
  )
}
