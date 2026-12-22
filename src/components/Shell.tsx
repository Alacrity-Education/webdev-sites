import type { Metadata, Viewport } from 'next'
import { Commissioner } from 'next/font/google'
import type { ReactNode } from 'react'

import { GROUPS, type GroupId, path } from '@content/routes'
import { ADDRESSES, type Lang, OFFICIAL, PHONES, PRIVACY } from '@content/site'

import { Handset, Mail, Tel, tel } from './Bits'
import { FooterGroup } from './FooterGroup'
import { LangSwitch } from './LangSwitch'
import { groupLinks, menu, PAGES } from './menu'
import { SiteMenu } from './SiteMenu'

import '../app/site-menu.css'
import '../app/globals.css'

const sans = Commissioner({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' })

export const shellMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  icons: { icon: '/brand/favicon.svg' },
  robots: { index: false, follow: false },
}
export const shellViewport: Viewport = { themeColor: '#1d4259' }

const T = {
  ro: {
    skip: 'Sari la conținut', home: 'DenisAlex, prima pagină', call: 'Sunați', funeral: 'Servicii funerare', monuments: 'Monumente funerare',
    footer: 'Meniul din subsol', privacy: 'Politica de confidențialitate (site-ul oficial)', sagului: 'Casa funerară Calea Șagului', eroilor: 'Cimitirul Eroilor', stuparilor: 'Cimitirul Stuparilor',
    strings: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
    note: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: ',
  },
  en: {
    skip: 'Skip to content', home: 'DenisAlex, home page', call: 'Call', funeral: 'Funeral services', monuments: 'Tombstones',
    footer: 'Footer menu', privacy: 'Privacy policy (official site, in Romanian)', sagului: 'Calea Șagului funeral home', eroilor: 'Cemetery of Heroes', stuparilor: 'Stuparilor Cemetery',
    strings: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
    note: 'Redesign proposal by Alacrity. Unofficial website; the official website: ',
  },
}

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = T[lang]
  const main = PHONES.funeral[0]
  return (
    <html lang={lang} className={sans.variable}>
      <body>
        <a className="skip" href="#continut">{t.skip}</a>
        <header className="site-header">
          <div className="wrap header-row">
            <a className="brand" href={path('home', lang)}><img src="/brand/denisalex.svg" width={200} height={58} alt={t.home} /></a>
            <a className="call" href={tel(main)} aria-label={`${t.call} ${main}`}><Handset />{t.call}</a>
            <SiteMenu items={menu(lang)} strings={t.strings} extra={<LangSwitch lang={lang} />} cta={{ label: main.replaceAll(' ', '\u00a0'), href: tel(main) }} />
          </div>
        </header>
        <main id="continut" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-top">
            <div className="footer-contact">
              <img src="/brand/denisalex-alb.svg" width={200} height={58} alt="DenisAlex" />
              <dl>
                <dt>{t.funeral}</dt><dd>{PHONES.funeral.map((n) => <Tel key={n} n={n} />)}</dd>
                <dt>{t.monuments}</dt><dd><Tel n={PHONES.monuments[0]} /></dd>
                <dt>E-mail</dt><dd><Mail /></dd>
                {(['eroilor', 'sagului', 'stuparilor'] as const).map((p) => (
                  <div key={p}><dt>{t[p]}</dt><dd>{ADDRESSES[p].street}, <span className="nowrap">{ADDRESSES[p].post}</span></dd></div>
                ))}
              </dl>
            </div>
            <nav className="footer-menu" aria-label={t.footer}>
              {(Object.keys(GROUPS) as GroupId[]).map((g) => (
                <div key={g} className="footer-group">
                  <FooterGroup label={PAGES[lang][g].nav}>
                    {groupLinks(g, lang).map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
                  </FooterGroup>
                </div>
              ))}
              <div className="footer-group footer-plain">
                <ul>
                  <li><a href={path('monumente', lang)}>{PAGES[lang].monumente.nav}</a></li>
                  <li><a href={path('contact', lang)}>Contact</a></li>
                  <li><a href={PRIVACY}>{t.privacy}</a></li>
                  <li><LangSwitch lang={lang} /></li>
                </ul>
              </div>
            </nav>
          </div>
          <p className="wrap disclaimer">{t.note}<a href={OFFICIAL}>denisalex.ro</a></p>
        </footer>
      </body>
    </html>
  )
}
