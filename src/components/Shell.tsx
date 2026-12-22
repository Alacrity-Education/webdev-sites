import type { ReactNode } from 'react'

import { getMenu } from '@/site/data'
import { ADDRESS, EMAIL, FACEBOOK, FULL_NAME, OFFICIAL, PHONE, TRIPADVISOR } from '@/site/meta'

import { Ext } from './Parts'
import { SiteMenu, type MenuLink } from './SiteMenu'

const L = ({ l }: { l: MenuLink }) => (l.external ? <Ext href={l.href}>{l.label}</Ext> : <a href={l.href}>{l.label}</a>)

export async function Shell({ children }: { children: ReactNode }) {
  const { items, cta } = await getMenu()
  const groups = items.filter((i) => i.children)
  const single = items.filter((i) => !i.children) as MenuLink[]
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/" aria-label="Castelul Corvinilor, prima pagină">
            <img src="/sigla.svg" width={176} height={72} alt="" />
          </a>
          <SiteMenu items={items} cta={cta} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <address>
            <img src="/sigla-alb.svg" width={210} height={86} alt="" />
            <strong>{FULL_NAME}</strong>
            <span>{ADDRESS}</span>
            <a href={`tel:${PHONE.replace(/ /g, '')}`}>{PHONE}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <Ext href={FACEBOOK}>Facebook</Ext>
            <Ext href={TRIPADVISOR}>TripAdvisor</Ext>
          </address>
          <nav aria-label="Subsol" className="footer-nav">
            {groups.map((g) => (
              <div key={g.label} className="footer-long">
                <h2>{g.label}</h2>
                <ul>{(g.children as MenuLink[]).map((l) => <li key={l.href}><L l={l} /></li>)}</ul>
              </div>
            ))}
            <div>
              <h2>Vizită</h2>
              <ul>{[...single, cta].map((l) => <li key={l.href}><L l={l} /></li>)}</ul>
            </div>
          </nav>
        </div>
        <p className="wrap footer-end">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>castelulcorvinilor.ro</a>
        </p>
      </footer>
    </>
  )
}
