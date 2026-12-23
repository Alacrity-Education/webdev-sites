import { Barlow } from 'next/font/google'
import type { ReactNode } from 'react'

import { LEGAL, NAME, OFFICIAL, PHONE, PHONE2, STREET } from '@content/company'
import { T } from '@content/text'
import { LABELS, menu, path, type Lang } from '@/lib/i18n'

import { Mail, Tel, telHref } from './Bits'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'

import '@/app/site-menu.css'
import '@/app/globals.css'

const sans = Barlow({ subsets: ['latin', 'latin-ext'], weight: ['400', '600', '700'], variable: '--font-sans', display: 'swap' })

/** The whole page around the content; each language has its own root layout. */
export function Document({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = T[lang]
  const items = menu(lang)
  return (
    <html lang={lang} className={sans.variable}>
      <body>
        <a className="skip" href="#main">{t.skip}</a>
        <header className="site-header">
          <div className="wrap header-row">
            <a className="brand" href={path(lang, 'home')} aria-label={t.brandLabel}>
              <img src="/brand/minden-s-160.webp" width={160} height={160} alt="" />
              <b>{NAME}</b>
            </a>
            <SiteMenu items={items} strings={t.menu} extra={<LangSwitch lang={lang} label={t.langNav} />} cta={{ label: PHONE.replaceAll(' ', ' '), href: telHref(PHONE) }} />
          </div>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-top">
            <address>
              <strong>{LEGAL}</strong><br />
              {STREET}<br />{t.address}
            </address>
            <p>
              {t.phoneFax}:<br /><Tel /><br /><Tel n={PHONE2} /><br /><Mail />
            </p>
            <nav aria-label={t.footerNav}>
              <ul>
                <li><a href={path(lang, 'home')}>{LABELS[lang].home}</a></li>
                {items.map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}
              </ul>
            </nav>
          </div>
          <div className="wrap footer-end">
            <p>{t.notice} <a href={OFFICIAL}>minden-s.ro</a></p>
            <LangSwitch lang={lang} label={t.langNav} full />
          </div>
        </footer>
      </body>
    </html>
  )
}
