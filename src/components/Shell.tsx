import type { ReactNode } from 'react'

import contact from '@content/contact.json'
import { menu } from '@/site/menu'
import { EVENTBOOK, href, OFFICIAL, other, ROUTES, type Lang, type PageKey } from '@/site/routes'
import { t } from '@/site/strings'

import { FooterGroup } from './FooterGroup'
import { SiteMenu, type MenuLink } from './SiteMenu'

/** The groups of the menu again, as columns. */
function FooterMenu({ lang }: { lang: Lang }) {
  const s = t(lang)
  const { items, cta } = menu(lang)
  const link = (l: MenuLink) => (
    <a href={l.href}>{l.label}{l.external && <><span aria-hidden="true">{'\u00a0↗'}</span><span className="sr"> {s.external}</span></>}</a>
  )
  return (
    <nav className="wrap footer-menu" aria-label={s.footerNav}>
      <ul>
        <li className="footer-group">{link(cta)}</li>
        {items.map((item) => (
          <li key={item.label} className="footer-group">
            {item.children ? (
              <FooterGroup label={item.label}>
                {item.children.map((c) => 'children' in c
                  ? <li key={c.label} className="footer-sub"><span>{c.label}</span><ul>{c.children.map((l) => <li key={l.href}>{link(l)}</li>)}</ul></li>
                  : <li key={c.href}>{link(c)}</li>)}
              </FooterGroup>
            ) : link(item as MenuLink)}
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Shell({ lang, page, id, children }: { lang: Lang; page: PageKey; id?: string; children: ReactNode }) {
  const s = t(lang)
  const twin = other(lang)
  return (
    <>
      <a className="skip" href="#continut">{s.skip}</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href={href('home', lang)}>
            <img src="/brand/sigla.png" width={28} height={81} alt="" />
            <span>{s.siteLines[0]}<br />{s.siteLines[1]}</span>
          </a>
          <SiteMenu
            {...menu(lang)}
            strings={{ nav: s.mainNav, open: s.menu, close: s.close, external: s.externalShort }}
            extra={
              <p className="lang">
                <span className="sr">{s.language}: </span>
                {(['ro', 'hu'] as const).map((l) => {
                  const name = { ro: 'Română', hu: 'Magyar' }[l]
                  const label = <><span aria-hidden="true">{l.toUpperCase()}</span><span className="sr">{name}</span></>
                  return l === twin
                    ? <a key={l} href={href(page, l, id)} lang={l} hrefLang={l} title={name}>{label}</a>
                    : <span key={l} lang={l} className="lang-on">{label}</span>
                })}
              </p>
            }
          />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <FooterMenu lang={lang} />
        <div className="wrap footer-contact">
          <address>
            <strong>{s.site}</strong><br />
            {contact.address[lang].join(', ')}<br />
            <a href="tel:+40265262548">0265 262 548</a>, <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </address>
          <ul>
            {contact.social.map(([name, url]) => <li key={name}><a href={url} rel="noopener">{name}</a></li>)}
            <li><a href={EVENTBOOK} rel="noopener">Eventbook</a></li>
          </ul>
        </div>
        <p className="wrap disclaimer">
          {lang === 'ro'
            ? 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: '
            : 'Az Alacrity által készített arculati javaslat. Nem hivatalos oldal; a hivatalos oldal: '}
          <a href={OFFICIAL}>www.filarmonicams.ro</a>
        </p>
      </footer>
    </>
  )
}

export const routeOf = (lang: Lang, segments: string[]): { page: PageKey; id?: string } | null => {
  const p = segments.join('/')
  for (const [k, v] of Object.entries(ROUTES)) if (v[lang] === p) return { page: k as PageKey }
  if (segments.length === 2 && segments[0] === ROUTES.concerts[lang]) return { page: 'concerts', id: segments[1] }
  return null
}
