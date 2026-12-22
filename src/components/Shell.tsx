import type { ReactNode } from 'react'

import { getMenu } from '@/site/data'
import { EMAIL, FACEBOOK, FULL_NAME, OFFICIAL, PHONE } from '@/site/meta'

import { Ext, tel } from './Parts'
import { SiteMenu, type MenuGroup, type MenuLink } from './SiteMenu'

const L = ({ l }: { l: MenuLink }) => (l.external ? <Ext href={l.href}>{l.label}</Ext> : <a href={l.href}>{l.label}</a>)
const flat = (children: (MenuLink | MenuGroup)[]) => children.flatMap((c) => ('children' in c ? c.children : [c]))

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
            <img src="/emblema.svg" width={66} height={44} alt="" />
            <span>
              Muzeul Județean
              <small><span className="brand-long">„Aurelian Sacerdoțeanu” </span>Vâlcea</small>
            </span>
          </a>
          <SiteMenu items={items} cta={cta} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="steps" aria-hidden="true"><i /><i /><i /></div>
        <div className="footer-body">
          <div className="wrap footer-grid">
            <address>
              <strong>{FULL_NAME}</strong>
              <span>Calea lui Traian nr. 143, Râmnicu Vâlcea, 240612</span>
              <a href={tel(PHONE)}>{PHONE}</a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <Ext href={FACEBOOK}>Facebook</Ext>
              <span>Instituție subordonată <Ext href="http://www.cjvalcea.ro/">Consiliului Județean Vâlcea</Ext></span>
            </address>
            <nav aria-label="Subsol" className="footer-nav">
              {groups.map((g) => (
                <div key={g.label}>
                  <h2>{g.label}</h2>
                  <ul>{flat(g.children!).map((l) => <li key={l.href}><L l={l} /></li>)}</ul>
                </div>
              ))}
              <div>
                <h2>Vizită și contact</h2>
                <ul>{[cta, ...single].map((l) => <li key={l.href}><L l={l} /></li>)}</ul>
              </div>
            </nav>
          </div>
          <p className="wrap footer-end">
            Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>muzee-valcea.ro</a>
          </p>
        </div>
      </footer>
    </>
  )
}
