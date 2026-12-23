import Link from 'next/link'
import React from 'react'
import { company, texts } from '@/data/site'
import { LangSwitch } from '@/Header/LangSwitch'
import { SiteMenu } from '@/Header/SiteMenu'
import '@/Header/site-menu.css'
import { INNER, ROUTES } from '@/routes'
import type { Lang } from '@/types'
import { A } from './ui'
import { sans } from './fonts'

const STRINGS = {
  ro: { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
  en: { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
}

/** The page around the content: header, menu and footer, in one language. */
export const Shell: React.FC<{ lang: Lang; children: React.ReactNode }> = ({ lang, children }) => {
  const items = INNER.map((k) => ({ label: texts.menu[k as keyof typeof texts.menu][lang], href: ROUTES[k][lang] }))
  const phone = lang === 'ro' ? company.phone : company.phoneIntl
  return (
    <html className={sans.variable} lang={lang}>
      <body>
        <a className="skip" href="#continut">
          {texts.ui.skip[lang]}
        </a>
        <header className="site-header">
          <div className="wrap header-row">
            <Link aria-label={texts.ui.home[lang]} className="brand" href={ROUTES.home[lang]}>
              Ramina
            </Link>
            <SiteMenu cta={{ label: phone, href: company.tel }} extra={<LangSwitch lang={lang} />} items={items} strings={STRINGS[lang]} />
          </div>
        </header>
        <main id="continut">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <div className="footer-grid">
              <address>
                <strong>{company.name}</strong>
                <p>{company.address[lang]}</p>
                <p>
                  <a href={company.tel}>{phone}</a>
                </p>
                <p>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </p>
              </address>
              <nav aria-label={lang === 'ro' ? 'Paginile site-ului' : 'Pages of this site'}>
                <ul>
                  {items.map((i) => (
                    <li key={i.href}>
                      <Link href={i.href}>{i.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <p className="footer-notice">
              {texts.ui.notice[lang]}{' '}
              <A href={company.official[lang]} lang={lang}>
                ramina.ro
              </A>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
