import type { ReactNode } from 'react'

import { getMenu } from '@/site/data'
import { ADDRESS, COUNCIL, EMAIL, FACEBOOK, FULL_NAME, OFFICIAL, PHONES } from '@/site/meta'

import { A, Ext, tel } from './Parts'
import { SiteMenu, type MenuGroup, type MenuLink } from './SiteMenu'

export async function Shell({ children }: { children: ReactNode }) {
  const { items, cta } = await getMenu()
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/" aria-label={`${FULL_NAME}, prima pagină`}>
            <img src="/emblema.svg" width={150} height={145} alt="" />
            <span>Muzeul de Mineralogie<br />„Victor Gorduza” Baia Mare</span>
          </a>
          <SiteMenu items={items} cta={cta} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <address>
            <strong>{FULL_NAME}</strong>
            <span>{ADDRESS}</span>
            <span className="footer-phones">{PHONES.map((p) => <a key={p} href={tel(p)}>{p}</a>)}</span>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <Ext href={FACEBOOK}>Facebook</Ext>
            <span>În subordinea <Ext href={COUNCIL}>Consiliului Județean Maramureș</Ext></span>
          </address>
          <nav aria-label="Subsol" className="footer-nav">
            {items.map((g) => (
              <div key={g.label}>
                <h2>{g.label}</h2>
                <ul>
                  {g.children!.flatMap((c) =>
                    'children' in c
                      ? [
                          <li key={c.label} className="footer-sub">{(c as MenuGroup).label}</li>,
                          ...(c as MenuGroup).children.map((l) => <li key={l.label + l.href}><A l={l} /></li>),
                        ]
                      : [<li key={(c as MenuLink).href}><A l={c as MenuLink} /></li>],
                  )}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="wrap footer-end">
          <p>
            Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>muzeuminbm.ro</a>
          </p>
        </div>
      </footer>
    </>
  )
}
