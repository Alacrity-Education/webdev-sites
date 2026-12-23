import type { ReactNode } from 'react'

import { FACEBOOK, FAX, OFFICIAL, PHONE, PHONE_TERMINAL } from '@content/company'
import { type Lang, menu, url } from '@/site/pages'

import { Mail, nb, Tel, telHref } from './Bits'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'

const T = {
  ro: {
    skip: 'Direct la conținut', home: 'Romcargo Maritim, prima pagină', call: `Sunați la ${PHONE}`, foot: 'Meniul din subsol',
    address: ['Port Constanța, Sector Sud', 'Poarta 10, Dana PL6', 'Constanța, jud. Constanța, România'], phone: 'Telefon', terminal: 'Tel.', fax: 'Fax',
    note: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:', menu: undefined,
  },
  en: {
    skip: 'Skip to content', home: 'Romcargo Maritim, home page', call: `Call ${PHONE}`, foot: 'Footer menu',
    address: ['Constanța port, Southern Sector', 'Gate 10, berth PL6', 'Constanța, Constanța county, Romania'], phone: 'Phone', terminal: 'Tel.', fax: 'Fax',
    note: 'Redesign proposal by Alacrity. Unofficial website; the official website:', menu: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website' },
  },
}

export function Shell({ l, children }: { l: Lang; children: ReactNode }) {
  const t = T[l]
  return (
    <>
      <a className="skip" href="#continut">{t.skip}</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href={url('home', l)}><img src="/brand/logo.svg" width={263} height={65} alt={t.home} /></a>
          <a className="call" href={telHref(PHONE)} aria-label={t.call}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <SiteMenu items={menu(l)} extra={<LangSwitch l={l} />} cta={{ label: nb(PHONE), href: telHref(PHONE) }} strings={t.menu} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <address>
            <strong>Romcargo Maritim SA</strong>
            {t.address.map((a) => <span key={a}>{a}</span>)}
          </address>
          <p>
            <span>{t.phone}: <Tel n={PHONE} /></span>
            <span>{t.terminal}: <Tel n={PHONE_TERMINAL} /></span>
            <span>{t.fax}: {nb(FAX)}</span>
            <span>E-mail: <Mail /></span>
          </p>
          <nav aria-label={t.foot}>
            <ul>
              {menu(l).map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}
              <li><a href={FACEBOOK}>Facebook</a></li>
            </ul>
          </nav>
        </div>
        <p className="wrap disclaimer">{t.note} <a href={OFFICIAL}>www.romcargomaritim.ro</a></p>
      </footer>
    </>
  )
}
