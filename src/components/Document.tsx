import { Barlow } from 'next/font/google'
import type { ReactNode } from 'react'

import { EU_STRIP, FACEBOOK, LOGO, MOBILE, OFFICE, OFFICIAL, PHONES } from '@content/company'
import { MENU, PAGES, PATHS, T, type Lang } from '@/lib/i18n'
import { Mail, Tel, telHref } from './Bits'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'
import '@/app/site-menu.css'
import '@/app/globals.css'

// latin-ext carries ă, ș, ț, ő and ű.
const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' })

/** The whole page around the content; each language has its own root layout. */
export const Document = ({ lang, children }: { lang: Lang; children: ReactNode }) => {
  const t = T[lang]
  const items = PAGES.map((p) => ({ label: MENU[p][lang], href: PATHS[p][lang] }))
  const phone = MOBILE.n.replaceAll(' ', '\u00a0')
  return (
    <html lang={lang} className={sans.variable}>
      <body>
        <a href="#main" className="skip">{t.skip}</a>
        <header className="site-header">
          <div className="wrap header-row">
            <a className="brand" href={PATHS.home[lang]}>
              <img src={LOGO} width={200} height={87} alt={t.brand} />
            </a>
            <span className="narrow"><LangSwitch lang={lang} short /></span>
            <a className="call" href={telHref(MOBILE.n)} aria-label={`${t.call}: ${MOBILE.n}`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
            </a>
            <SiteMenu items={items} cta={{ label: phone, href: telHref(MOBILE.n) }} extra={<LangSwitch lang={lang} />} strings={t.menu} />
          </div>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-top">
            <address>
              <strong>Favorit Trans SRL</strong><br />
              {OFFICE[lang].street}<br />
              {OFFICE[lang].town}<br />{OFFICE[lang].county}
            </address>
            <ul>
              {PHONES.map((p) => <li key={p.n}><Tel phone={p} /></li>)}
              <li><Mail /></li>
              <li><a href={FACEBOOK}>Facebook<span aria-hidden="true"> ↗</span><span className="sr"> ({t.menu.external})</span></a></li>
            </ul>
            <nav aria-label={t.footerMenu}>
              <ul>{items.map((i) => <li key={i.href}><a href={i.href}>{i.label}</a></li>)}</ul>
            </nav>
            <img className="eu" src={EU_STRIP} width={400} height={95} alt={t.eu} loading="lazy" />
          </div>
          <p className="wrap disclaimer">{t.disclaimer} <a href={OFFICIAL}>favorittrans.ro</a></p>
        </footer>
      </body>
    </html>
  )
}
