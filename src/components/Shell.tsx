import type { ReactNode } from 'react'

import { CIF, EMAIL, LEGAL, MAP, OFFICIAL, PHONE, REG } from '@content/company'
import { paths, tr, type Lang } from '@/site/lang'
import { menu } from '@/site/menu'

import { Mail, Tel } from './Bits'
import { LangSwitch } from './LangSwitch'
import { SiteMenu } from './SiteMenu'

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = tr(lang)
  const items = menu(lang)
  return (
    <>
      <a className="skip" href="#continut">{t('Direct la conținut', 'Skip to content')}</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href={paths.home[lang]}><img src="/brand/logo.svg" width={4154} height={688} alt={t('Manolo, prima pagină', 'Manolo, home page')} /></a>
          <SiteMenu
            items={items} cta={{ label: 'Contact', href: paths.contact[lang] }}
            strings={t(
              { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
              { nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' },
            )}
          />
          <LangSwitch lang={lang} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div className="footer-id">
            <img src="/brand/logo-alb.svg" width={4154} height={688} alt="Manolo" loading="lazy" />
            <address>
              <a href={MAP}>{t('Calea Radnei nr. 292, Arad', 'Calea Radnei 292, Arad, Romania')}</a>
              <Tel n={PHONE} lang={lang} />
              <Mail to={EMAIL} />
            </address>
            <p>{LEGAL}<br />{t('Reg. com.', 'Trade register')} {REG}<br />CIF {CIF}</p>
          </div>
          <nav className="footer-nav" aria-label={t('Meniul din subsol', 'Footer menu')}>
            {items.map((m) => (
              <div key={m.label}>
                <h2>{m.label}</h2>
                <ul>{m.children.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="wrap disclaimer">
          {t('Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: ', 'Redesign proposal made by Alacrity. Unofficial site; the official site: ')}
          <a href={OFFICIAL}>manolo.ro</a>
        </p>
      </footer>
    </>
  )
}
