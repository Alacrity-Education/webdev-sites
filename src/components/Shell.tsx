import type { ReactNode } from 'react'

import { MOBILE, OFFICE, OFFICIAL, PHONE } from '@content/company'
import { dictionaryPages, label, type Lang, menu, type PageId, servicePages, tr, url } from '@/site/pages'

import { Mail, nb, Tel, telHref } from './Bits'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'

export function Shell({ l, children }: { l: Lang; children: ReactNode }) {
  const group = (title: string, ids: readonly PageId[]) => (
    <div>
      <h2>{title}</h2>
      <ul>{ids.map((id) => <li key={id}><a href={url(id, l)}>{label(id, l)}</a></li>)}</ul>
    </div>
  )
  return (
    <>
      <a className="skip" href="#continut">{tr(l, 'Direct la conținut', 'Skip to content')}</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href={url('home', l)}><img src="/brand/logo.svg" width={968} height={338} alt={tr(l, 'Orion Logistics, prima pagină', 'Orion Logistics, home page')} /></a>
          <a className="call" href={telHref(PHONE)} aria-label={tr(l, `Sunați la ${PHONE}`, `Call ${PHONE}`)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <SiteMenu
            items={menu(l)}
            extra={<LangSwitch l={l} />}
            cta={{ label: nb(PHONE), href: telHref(PHONE) }}
            strings={l === 'en' ? { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website' } : undefined}
          />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div className="footer-brand">
            <img src="/brand/logo-alb.svg" width={968} height={338} alt="Orion Logistics" loading="lazy" />
            <address>{OFFICE[l].map((a) => <span key={a}>{a}</span>)}</address>
            <p>
              <span>{tr(l, 'Telefon', 'Phone')}: <Tel n={PHONE} /></span>
              <span>{tr(l, 'Mobil', 'Mobile')}: <Tel n={MOBILE} /></span>
              <span><Mail /></span>
            </p>
          </div>
          <nav aria-label={tr(l, 'Meniul din subsol', 'Footer menu')}>
            {group('Orion Logistics', ['home', 'about', 'contact'])}
            {group(tr(l, 'Servicii', 'Services'), servicePages)}
            {group(tr(l, 'Dicționar', 'Dictionary'), dictionaryPages)}
          </nav>
        </div>
        <p className="wrap disclaimer">
          {tr(l, 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:', 'Redesign proposal by Alacrity. Unofficial website; the official website:')} <a href={OFFICIAL}>orionlogistics.ro</a>
        </p>
      </footer>
    </>
  )
}
