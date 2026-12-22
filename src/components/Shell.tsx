import type { ReactNode } from 'react'

import { company, facebook, hours } from '@content/contact'
import { words } from '@content/site'
import { menu, productMenu } from '@/site/menu'
import { href, LANGS, OFFICIAL, sameIn, type Lang, type PageKey } from '@/site/routes'

import { Address, Mail, Tel } from './Bits'
import { FooterGroup } from './FooterGroup'
import { SiteMenu } from './SiteMenu'

const NAMES = { hu: 'Magyar', ro: 'Română', en: 'English' }

export function Shell({ lang, page, children }: { lang: Lang; page: PageKey; children: ReactNode }) {
  const w = words(lang)
  const { items, cta } = menu(lang)
  return (
    <>
      <a className="skip" href="#main">{w.skip}</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href={href('home', lang)}><img src="/logo.svg" width={432} height={194} alt="Pegazus" /></a>
          <SiteMenu
            items={items}
            cta={cta}
            strings={w.menu}
            extra={
              <p className="lang">
                <span className="sm-hidden">{w.language}: </span>
                {LANGS.map((l) => {
                  const label = <><span aria-hidden="true">{l.toUpperCase()}</span><span className="sm-hidden">{NAMES[l]}</span></>
                  return l === lang
                    ? <span key={l} lang={l} className="lang-on">{label}</span>
                    : <a key={l} href={sameIn(page, l)} lang={l} hrefLang={l} title={NAMES[l]}>{label}</a>
                })}
              </p>
            }
          />
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <address>
            <img src="/logo-white.svg" width={432} height={194} alt="" />
            <strong className="line">{company[lang]}</strong>
            <Address lang={lang} />
            <span className="line gap"><Tel /></span>
            <span className="line"><Mail /></span>
            <span className="line gap">{hours[lang].map(([d, h]) => <span key={d} className="line">{d}: <span className="nowrap">{h}</span></span>)}</span>
          </address>
          <nav aria-label={w.footerNav}>
            <FooterGroup label={w.products}>
              {productMenu(lang).flatMap((c) => ('children' in c ? c.children : [c])).map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
            </FooterGroup>
            <ul className="footer-singles">
              <li><a href={href('catalogues', lang)}>{w.catalogues}</a></li>
              <li><a href={href('about', lang)}>{w.about}</a></li>
              <li><a href={href('about', lang, 'todo')}>{w.footerTodo}</a></li>
              <li><a href={facebook}>Facebook</a></li>
            </ul>
          </nav>
        </div>
        <p className="wrap disclaimer">{w.officialNotice}<a href={OFFICIAL}>www.pegazus.ro</a></p>
      </footer>
    </>
  )
}
