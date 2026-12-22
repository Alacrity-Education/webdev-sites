import type { Metadata } from 'next'
import { Urbanist } from 'next/font/google'
import React from 'react'
import { ADDRESS, BOOKING, DESK, OFFICIAL, PARTNERS, SOCIAL } from './facts'
import { href, keep, T, type Lang } from './i18n'
import { LangSwitch } from './LangSwitch'
import { cta, nav } from './nav'
import { Ext } from './parts'
import { SiteMenu, type MenuLink } from './SiteMenu'
import './site-menu.css'
import './site.css'

// Geometric, like the lettering of the logo. latin-ext carries ș, ț, ő and ű.
const sans = Urbanist({ subsets: ['latin', 'latin-ext'], variable: '--font', display: 'swap' })

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // A prototype carrying a real institution's name stays out of search results.
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.ico', sizes: '32x32' }, { url: '/icon.png', type: 'image/png' }] },
}

const Header = ({ lang }: { lang: Lang }) => (
  <header className="top">
    <div className="wrap">
      <a className="logo" href={href(lang, 'home')} aria-label={T[lang].homeLink}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.svg" width={92} height={54} alt="" />
        <span>
          {T[lang].theatre} <small>{T[lang].city}</small>
        </span>
      </a>
      <SiteMenu items={nav(lang)} cta={cta(lang)} strings={T[lang].menu} extra={<LangSwitch lang={lang} label={T[lang].langs} />} />
    </div>
  </header>
)

const Links = ({ items }: { items: MenuLink[] }) => (
  <ul>
    {items.map((l) => (
      <li key={l.href}>
        <a href={l.href}>{l.label}</a>
      </li>
    ))}
  </ul>
)

const Footer = ({ lang }: { lang: Lang }) => {
  const t = T[lang]
  const items = nav(lang)
  const single = [...items.filter((i) => !i.children), cta(lang)] as MenuLink[]
  return (
    <footer className="foot">
      <div className="slats" aria-hidden="true" />
      <div className="wrap foot-cols">
        <div>
          <p>
            <strong>{t.name}</strong>
            <br />
            {ADDRESS[0]}
            <br />
            {ADDRESS[1]}
          </p>
          <p>
            <a href={BOOKING.href}>{BOOKING.label}</a> ({t.tickets.toLowerCase()})
            <br />
            <a href={DESK.href}>{DESK.label}</a> (info desk)
            <br />
            <a href="mailto:info@tam.ro">info@tam.ro</a>
          </p>
          <p className="social">
            {SOCIAL.map(([label, url]) => (
              <Ext key={url} lang={lang} href={url}>
                {label}
              </Ext>
            ))}
          </p>
        </div>
        <nav aria-label={t.footNav}>
          <div>
            <h2>{t.theatre}</h2>
            <Links items={single} />
          </div>
          {items
            .filter((i) => i.children)
            .map((i) => (
              <div key={i.label}>
                <h2>{i.label}</h2>
                <Links items={i.children as MenuLink[]} />
              </div>
            ))}
        </nav>
      </div>
      <div className="wrap legal">
        <p>
          {t.partners}: {PARTNERS.join(', ')}
        </p>
        <p>
          {keep(t.proposal)} <a href={OFFICIAL}>tam.ro</a>
        </p>
      </div>
    </footer>
  )
}

/** The whole page around the content; each language has its own root layout. */
export const Document = ({ lang, children }: { lang: Lang; children: React.ReactNode }) => (
  <html lang={lang} className={sans.variable}>
    <body>
      <a href="#continut" className="skip">
        {T[lang].skip}
      </a>
      <Header lang={lang} />
      <main id="continut" tabIndex={-1}>
        {children}
      </main>
      <Footer lang={lang} />
    </body>
  </html>
)
