import type { ReactNode } from 'react'

import { getFestival } from '@/site/data'
import { CTA, EMAIL, FACEBOOK, FULL_NAME, menu, OFFICIAL, PHONES, PRIVACY, TIKTOK } from '@/site/links'

import { Ext } from './Parts'
import { SiteMenu, type MenuLink } from './SiteMenu'

const FooterLink = ({ l }: { l: MenuLink }) => (l.external ? <Ext href={l.href}>{l.label}</Ext> : <a href={l.href}>{l.label}</a>)

export async function Shell({ children }: { children: ReactNode }) {
  const items = menu((await getFestival()).editions)
  const single = items.filter((i) => !i.children) as MenuLink[]
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/"><img src="/brand/logo.svg" width={205} height={90} alt="Teatrul Luceafărul Iași, prima pagină" /></a>
          <SiteMenu items={items} cta={CTA} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <address>
            <strong>{FULL_NAME}</strong>
            <span>Str. Grigore Ureche nr. 5, Iași</span>
            <a href={`tel:+4${PHONES[0]!.replace(/ /g, '')}`}>{PHONES[0]}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <Ext href={FACEBOOK}>Facebook</Ext>
            <Ext href={TIKTOK}>TikTok</Ext>
          </address>
          <nav aria-label="Subsol" className="footer-nav">
            <ul>{[...single, CTA].map((l) => <li key={l.href}><FooterLink l={l} /></li>)}</ul>
            {items.filter((i) => i.children).map((g) => (
              <div key={g.label} data-long={g.children!.length > 8 || undefined}>
                <h2>{g.label}</h2>
                <ul>{(g.children as MenuLink[]).map((l) => <li key={l.href}><FooterLink l={l} /></li>)}</ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="wrap footer-end">
          <p><Ext href={PRIVACY}>Politica de confidențialitate</Ext></p>
          <p>
            Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a className="nowrap" href={OFFICIAL}>luceafarul-theatre.ro</a>
          </p>
        </div>
      </footer>
    </>
  )
}
