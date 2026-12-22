import type { ReactNode } from 'react'

import { legal, menu } from '@/site/menu'
import { BILETE, FACEBOOK, href, OFFICIAL, other, type Lang, type PageKey } from '@/site/routes'
import { t } from '@/site/strings'

import { FooterGroup } from './FooterGroup'
import { SiteMenu, type MenuLink } from './SiteMenu'

const Logo = ({ lang, light }: { lang: Lang; light?: boolean }) => (
  <a className="brand" href={href('home', lang)}>
    <img src={light ? '/brand/sigla-alba.svg' : '/brand/sigla.svg'} width={830} height={247} alt={t(lang).site} />
  </a>
)

/** The groups of the menu again, as columns. */
function FooterMenu({ lang }: { lang: Lang }) {
  const s = t(lang)
  const { items, cta } = menu(lang)
  const link = (l: MenuLink) => (
    <a href={l.href}>{l.label}{l.external && <><span aria-hidden="true">{'\u00a0↗'}</span><span className="sr"> {s.external}</span></>}</a>
  )
  const groups = items.filter((i) => i.children)
  const single = items.filter((i) => !i.children) as MenuLink[]
  return (
    <nav className="footer-menu" aria-label={s.footerNav}>
      <ul>
        {groups.map((g) => (
          <li key={g.label} className="footer-group">
            <FooterGroup label={g.label}>{(g.children as MenuLink[]).map((c) => <li key={c.href + c.label}>{link(c)}</li>)}</FooterGroup>
          </li>
        ))}
        <li className="footer-group footer-single"><ul>{[{ label: s.nav.home, href: href('home', lang) }, ...single, cta].map((l) => <li key={l.href}>{link(l)}</li>)}</ul></li>
      </ul>
    </nav>
  )
}

export function Shell({ lang, page, id, children }: { lang: Lang; page: PageKey; id?: string; children: ReactNode }) {
  const s = t(lang)
  const twin = other(lang)
  const ro = lang === 'ro'
  return (
    <>
      <a className="skip" href="#continut">{s.skip}</a>
      <header className="site-header">
        <div className="wrap header-row">
          <Logo lang={lang} />
          <SiteMenu
            {...menu(lang)}
            strings={{ nav: s.mainNav, open: s.menu, close: s.close, external: s.externalShort }}
            extra={
              <p className="lang">
                <span className="sr">{s.language}: </span>
                <a href={href(page, twin, id)} lang={twin} hrefLang={twin}>
                  <span aria-hidden="true">{twin.toUpperCase()}</span><span className="sr">{twin === 'ro' ? 'Română' : 'English'}</span>
                </a>
              </p>
            }
          />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div className="footer-contact">
            <Logo lang={lang} light />
            <address>
              Palatul Cultural, Piața George Enescu nr. 1<br />317323 Arad, România<br />
              {ro ? 'Casierie' : 'Box office'}: <a href="tel:+40730643695">0730 643 695</a><br />
              {ro ? 'Secretariat' : 'Office'}: <a href="tel:+40730643696">0730 643 696</a><br />
              <a href="mailto:office@filarmonicaarad.ro">office@filarmonicaarad.ro</a>
            </address>
          </div>
          <FooterMenu lang={lang} />
        </div>
        <ul className="wrap footer-links">
          {[{ label: 'Facebook', href: FACEBOOK }, { label: 'bilete.ro', href: BILETE }, { label: ro ? 'Primăria Arad' : 'Arad City Hall', href: 'http://www.primariaarad.ro/' }, ...legal(lang)].map((l) => (
            <li key={l.href}><a href={l.href} rel="noopener">{l.label}<span aria-hidden="true">{'\u00a0↗'}</span><span className="sr"> {s.external}</span></a></li>
          ))}
        </ul>
        <p className="wrap disclaimer">
          {ro
            ? 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: '
            : 'Redesign proposal by Alacrity. Unofficial website; the official website: '}
          <a href={OFFICIAL}>https://www.filarmonicaarad.ro</a>
        </p>
      </footer>
    </>
  )
}
