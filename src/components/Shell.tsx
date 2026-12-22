import type { ReactNode } from 'react'

import footer from '@content/globals/footer.json'
import headerEn from '@content/globals/header-en.json'
import header from '@content/globals/header.json'
import { OFFICIAL, t } from '@/site/strings'
import type { Lang } from '@/site/types'
import { SiteMenu, type MenuItem, type MenuLink } from './SiteMenu'
import { A } from './ui'

type RawLink = { label: string; href: string }
type Raw = { label: string; href?: string; children?: (RawLink | { label: string; children: RawLink[] })[] }
const mark = (l: RawLink): MenuLink => ({ ...l, external: /^https?:/.test(l.href) })
const menu = (lang: Lang): { items: MenuItem[]; cta: MenuLink } => {
  const raw = (lang === 'ro' ? header : headerEn) as { items: Raw[]; cta: RawLink }
  return {
    cta: raw.cta,
    items: raw.items.map((i) => ({
      ...i,
      children: i.children?.map((c) => ('children' in c ? { ...c, children: c.children.map(mark) } : mark(c))),
    })),
  }
}

/** `twin` is the same page in the other language. */
export function Shell({ lang, twin, children }: { lang: Lang; twin: string; children: ReactNode }) {
  const s = t(lang)
  const { items, cta } = menu(lang)
  const other: Lang = lang === 'ro' ? 'en' : 'ro'
  const home = lang === 'ro' ? '/' : '/en'
  return (
    <>
      <a className="skip" href="#continut">{s.skip}</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href={home}>
            <img alt="" height={392} src="/logo.png" width={331} />
            <span>{lang === 'ro' ? <>Parcul Național<br /><b>Ceahlău</b></> : <><b>Ceahlău</b><br />National Park</>}</span>
          </a>
          <SiteMenu
            cta={cta}
            extra={
              <p className="lang">
                <a href={twin} hrefLang={other} lang={other}>{other === 'ro' ? 'Română' : 'English'}</a>
              </p>
            }
            items={items}
            strings={{ nav: s.nav, open: s.open, close: s.close, external: s.external }}
          />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <nav aria-label={s.footerNav} className="wrap footer-menu">
          {items.filter((i) => i.children).map((i) => (
            <div key={i.label}>
              <h2>{i.label}</h2>
              <ul>
                {i.children!.flatMap((c) => ('children' in c ? c.children : [c])).map((l) => (
                  <li key={l.label + l.href}><A href={l.href} lang={lang}>{l.label}</A></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <ul className="footer-main">
              {items.filter((i) => i.href).map((i) => <li key={i.href}><a href={i.href}>{i.label}</a></li>)}
              <li><a href={cta.href}>{cta.label}</a></li>
              <li><a href={twin} hrefLang={other} lang={other}>{other === 'ro' ? 'Română' : 'English'}</a></li>
            </ul>
          </div>
        </nav>
        <div className="wrap footer-contact">
          <address>
            <strong>{s.admin}</strong><br />
            {s.address}<br />
            <a href="tel:+40233256600">+40 233 256 600</a> · <a href="mailto:pnc@ceahlaupark.ro">pnc@ceahlaupark.ro</a>
          </address>
          <p>
            <strong>{s.emergency}</strong><br />
            <a href="tel:112">112</a> · Salvamont <a href="tel:+40725826668">0725 826 668</a>
          </p>
          <ul>{footer.links.map((l) => <li key={l.href}><A href={l.href} lang={lang}>{l.label}</A></li>)}</ul>
        </div>
        <p className="wrap disclaimer">{s.notice} <a href={`${OFFICIAL}/`}>www.ceahlaupark.ro</a></p>
      </footer>
    </>
  )
}
