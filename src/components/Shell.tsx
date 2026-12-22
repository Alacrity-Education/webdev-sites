import type { ReactNode } from 'react'

import contact from '@content/contact.json'
import { EVENTBOOK, href, OFFICIAL, other, ROUTES, type Lang, type PageKey } from '@/site/routes'
import { t } from '@/site/strings'

import { Menu } from './Menu'

const MAIN: PageKey[] = ['concerts', 'tickets', 'festivals', 'education', 'about', 'gallery', 'contact']
const ABOUT: PageKey[] = ['about', 'orchestra', 'choir', 'quartet', 'conductors']

export function Shell({ lang, page, id, children }: { lang: Lang; page: PageKey; id?: string; children: ReactNode }) {
  const s = t(lang)
  const twin = href(page, other(lang), id)
  const isCurrent = (k: PageKey) => k === page || (k === 'about' && ABOUT.includes(page))
  const link = (k: PageKey) => (
    <a href={href(k, lang)} aria-current={k === page ? 'page' : isCurrent(k) ? 'true' : undefined}>
      {s.nav[k]}
    </a>
  )
  return (
    <>
      <a className="skip" href="#continut">{s.skip}</a>
      <div className="frieze frieze-thin" aria-hidden="true" />
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href={href('home', lang)}>
            <img src="/brand/sigla.png" width={28} height={81} alt="" />
            <span>
              <span className="brand-1">{s.siteLines[0]}</span>
              <span className="brand-2">{s.siteLines[1]}</span>
            </span>
          </a>
          <Menu open={s.menu} close={s.close}>
            <nav aria-label={s.mainNav}>
              <ul className="nav">
                {MAIN.map((k) => <li key={k}>{link(k)}</li>)}
              </ul>
            </nav>
            <p className="lang" aria-label={s.language}>
              <span lang={lang} aria-current="true">{lang === 'ro' ? 'Română' : 'Magyar'}</span>
              <a href={twin} lang={other(lang)} hrefLang={other(lang)}>{lang === 'ro' ? 'Magyar' : 'Română'}</a>
            </p>
          </Menu>
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <div className="frieze" aria-hidden="true" />
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-name">{s.site}</p>
            <address>
              {contact.address[lang].map((l) => <span key={l}>{l}</span>)}
              <a href="tel:+40265262548">0265 262 548</a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </address>
          </div>
          <ul className="footer-links">
            {(['concerts', 'tickets', 'festivals', 'education', 'news'] as PageKey[]).map((k) => <li key={k}>{link(k)}</li>)}
          </ul>
          <ul className="footer-links">
            {([...ABOUT, 'gallery'] as PageKey[]).map((k) => <li key={k}>{link(k)}</li>)}
          </ul>
          <ul className="footer-links">
            <li>{link('contact')}</li>
            <li>{link('publicInfo')}</li>
            {contact.social.map(([name, url]) => <li key={name}><a href={url} rel="noopener">{name}</a></li>)}
            <li><a href={EVENTBOOK} rel="noopener">Eventbook</a></li>
          </ul>
        </div>
        <div className="wrap">
          <p className="disclaimer">
            {lang === 'ro'
              ? 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: '
              : 'Az Alacrity által készített arculati javaslat. Nem hivatalos oldal; a hivatalos oldal: '}
            <a href={OFFICIAL}>www.filarmonicams.ro</a>
          </p>
        </div>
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
