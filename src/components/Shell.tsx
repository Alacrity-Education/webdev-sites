import type { ReactNode } from 'react'

import { getMenu } from '@/site/data'
import { ADDRESS, COUNCIL, EMAIL, FULL_NAME, OFFICIAL, PHONE } from '@/site/meta'

import { Ext, tel } from './Parts'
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
          <a className="brand" href="/" aria-label={`${FULL_NAME}, prima pagină`}>
            <img src="/emblema.svg" width={64} height={56} alt="" />
            <span className="brand-full">Muzeul Județean de Etnografie<br />și Artă Populară Maramureș</span>
            <span className="brand-short">Muzeul de Etnografie<br />Maramureș</span>
          </a>
          <SiteMenu items={items} cta={cta} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="stitch" aria-hidden="true" />
        <div className="footer-body">
          <div className="wrap footer-grid">
            <address>
              <strong>{FULL_NAME}</strong>
              <span>{ADDRESS}</span>
              <a href={tel(PHONE)}>{PHONE}</a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <span>În subordinea <Ext href={COUNCIL}>Consiliului Județean Maramureș</Ext></span>
            </address>
            <nav aria-label="Subsol" className="footer-nav">
              {groups.map((g) => (
                <div key={g.label}>
                  <h2>{g.label}</h2>
                  <ul>{(g.children as MenuLink[]).map((l) => <li key={l.href}><L l={l} /></li>)}</ul>
                </div>
              ))}
              <div>
                <h2>De acasă</h2>
                <ul>{single.map((l) => <li key={l.href}><L l={l} /></li>)}</ul>
              </div>
            </nav>
          </div>
          <div className="wrap footer-end">
            <p>
              <Ext href={`${OFFICIAL}/termeni-si-conditii-de-utilizare-a-site-ului-www-etnografie-maramures-ro/`}>Termeni și condiții</Ext>
              <Ext href={`${OFFICIAL}/politica-de-confidentialitate-2/`}>Politica de confidențialitate</Ext>
            </p>
            <p>
              Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>etnografie-maramures.ro</a>
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
