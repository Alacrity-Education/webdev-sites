import type { Viewport } from 'next'
import { Asap } from 'next/font/google'
import type { ReactNode } from 'react'

import { FAX, MOBILES, OFFICIAL } from '@content/company'
import { T, type Lang } from '@content/texts'
import { menu, ROUTES } from '@/site/routes'

import { Mail, shown, Tel, telHref } from './Bits'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'

import '@/app/site-menu.css'
import '@/app/globals.css'

const sans = Asap({ subsets: ['latin', 'latin-ext'], axes: ['wdth'], variable: '--font-sans', display: 'swap' })

export const viewport: Viewport = { themeColor: '#137a80' }

/** The whole document: each language has its own root layout, so <html lang> is right. */
export function Document({ l, children }: { l: Lang; children: ReactNode }) {
  const { ui, address } = T[l]
  const items = menu(l)
  return (
    <html lang={l} className={sans.variable}>
      <body>
        <a className="skip" href="#continut">{ui.skip}</a>
        <header className="site-header">
          <div className="wrap header-row">
            <a className="brand" href={ROUTES.home[l]}><img src="/brand/logo.svg" width={300} height={90} alt={ui.homeOf} /></a>
            <a className="call" href={telHref(MOBILES[0])} aria-label={`${ui.call} ${shown(MOBILES[0], l)}`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
            </a>
            <SiteMenu
              items={items}
              extra={<LangSwitch l={l} label={ui.lang} />}
              cta={{ label: shown(MOBILES[0], l), href: telHref(MOBILES[0]) }}
              strings={{ nav: ui.nav, open: ui.open, close: ui.close, external: ui.external }}
            />
          </div>
        </header>
        <main id="continut" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-top">
            <address>
              <strong>MG TRANS SRL</strong><br />
              {address.map((a) => <span key={a}>{a}<br /></span>)}
            </address>
            <p>
              {ui.mobile}: <Tel n={MOBILES[0]} l={l} /><br />
              {ui.mobile}: <Tel n={MOBILES[1]} l={l} /><br />
              {ui.fax}: <span className="nb">{shown(FAX, l)}</span><br />
              <Mail />
            </p>
            <nav aria-label={ui.footNav}>
              <ul>{items.map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}</ul>
            </nav>
            <LangSwitch l={l} label={ui.lang} long />
          </div>
          <p className="wrap disclaimer">{ui.notice} <a href={OFFICIAL}>mgtrans.ro</a></p>
        </footer>
      </body>
    </html>
  )
}
