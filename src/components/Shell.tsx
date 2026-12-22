import type { ReactNode } from 'react'

import { contact } from '@content/info'
import { menu } from '@/site/menu'
import { href, OFFICIAL, other, type Lang, type PageKey } from '@/site/routes'
import { t } from '@/site/strings'

import { FooterGroup } from './FooterGroup'
import { SiteMenu, type MenuLink } from './SiteMenu'

export function Shell({ lang, page, id, children }: { lang: Lang; page: PageKey; id?: string; children: ReactNode }) {
  const s = t(lang)
  const ro = lang === 'ro'
  const { items, cta } = menu(lang)
  const names = { ro: 'Română', hu: 'Magyar' }
  return (
    <>
      <a className="skip" href="#continut">{s.skip}</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href={href('home', lang)}>
            {ro
              ? <><img src="/brand/emblema.png" width={170} height={170} alt="" /><span>Ansamblul Artistic<br />Profesionist „Mureșul”</span></>
              : <img className="brand-logo" src="https://www.marosme.ro/images/logo.png" width={372} height={131} alt="Maros Művészegyüttes" />}
          </a>
          <SiteMenu
            items={items}
            cta={cta}
            strings={{ nav: s.mainNav, open: s.menu, close: s.close, external: s.externalShort }}
            extra={
              <p className="lang">
                <span className="sr">{s.language}: </span>
                {(['ro', 'hu'] as const).map((l) => {
                  const label = <><span aria-hidden="true">{l.toUpperCase()}</span><span className="sr">{names[l]}</span></>
                  return l === other(lang)
                    ? <a key={l} href={href(page, l, id)} lang={l} hrefLang={l} title={names[l]}>{label}</a>
                    : <span key={l} lang={l} className="lang-on">{label}</span>
                })}
              </p>
            }
          />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <nav className="wrap footer-menu" aria-label={s.footerNav}>
          <ul>
            {items.map((item) => (
              <li key={item.label} className="footer-group">
                <FooterGroup label={item.label}>
                  {(item.children as MenuLink[]).map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
                </FooterGroup>
              </li>
            ))}
            <li className="footer-group"><a href={cta.href}>{cta.label}</a></li>
          </ul>
        </nav>
        <div className="wrap footer-contact">
          <address>
            <strong>{s.site}</strong><br />
            {contact.street[lang]}, {contact.city[lang]}<br />
            <a href={`tel:${contact.phone.tel}`}>{contact.phone.label}</a>, <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </address>
          <ul>
            <li><a href={contact.facebook} rel="noopener">Facebook</a></li>
            <li><a href={contact.youtube} rel="noopener">YouTube</a></li>
          </ul>
        </div>
        <p className="wrap disclaimer">
          {ro
            ? 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: '
            : 'Az Alacrity által készített arculati javaslat. Nem hivatalos oldal; a hivatalos oldal: '}
          <a href={OFFICIAL[lang]}>{OFFICIAL[lang].replace(/^https:\/\/(www\.)?/, '')}</a>
        </p>
      </footer>
    </>
  )
}
