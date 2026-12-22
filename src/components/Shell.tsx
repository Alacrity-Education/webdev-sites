import type { ReactNode } from 'react'

import { city, mails, places } from '@content/contact'
import { menu } from '@/site/menu'
import { href, OFFICIAL, other, pick, type Lang, type PageKey } from '@/site/routes'

import { Mail, Tel } from './Bits'
import { FooterGroup } from './FooterGroup'
import { SiteMenu, type MenuLink } from './SiteMenu'

export function Shell({ lang, page, id, children }: { lang: Lang; page: PageKey; id?: string; children: ReactNode }) {
  const x = pick(lang)
  const { items, cta } = menu(lang)
  const names = { ro: 'Română', hu: 'Magyar' }
  return (
    <>
      <a className="skip" href="#continut">{x('Sari la conținut', 'Ugrás a tartalomra')}</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href={href('home', lang)}>
            <img src="https://autosport-service.ro/img/logo.png" width={368} height={79} alt="Autosport" />
          </a>
          <SiteMenu
            items={items}
            cta={cta}
            strings={x(
              { nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' },
              { nav: 'Főmenü', open: 'Menü', close: 'Bezárás', external: 'másik honlapon' },
            )}
            extra={
              <p className="lang">
                <span className="sr">{x('Limba', 'Nyelv')}: </span>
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
        <nav className="wrap footer-menu" aria-label={x('Meniul din subsol', 'Lábléc menü')}>
          <ul>
            {items.map((item) => (
              <li key={item.label} className="footer-group">
                {item.children ? (
                  <FooterGroup label={item.label}>
                    {(item.children as MenuLink[]).map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
                  </FooterGroup>
                ) : (
                  <a className="footer-single" href={item.href}>{item.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="wrap footer-contact">
          <address>
            <strong>{x('AUTOSPORT SRL', 'AUTOSPORT KFT')}</strong><br />
            {x(<>{places.service.street.ro}, 530321 {city.ro}</>, <>530321 {city.hu}, {places.service.street.hu}</>)}<br />
            <Tel to="service" /> · <Mail to={mails.office} />
          </address>
        </div>
        <p className="wrap disclaimer">
          {x(
            'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: ',
            'Az Alacrity által készített arculati javaslat. Nem hivatalos oldal; a hivatalos oldal: ',
          )}
          <a href={OFFICIAL[lang]}>autosport-service.ro</a>
        </p>
      </footer>
    </>
  )
}
