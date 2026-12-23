import { Fragment, type ReactNode } from 'react'

import { COUNTY, departments, HOURS, LEGAL, OFFICIAL, POSTCODE, TOWN } from '@content/company'
import { contact, menu } from '@/site/menu'

import { Tel } from './Bits'
import { type MenuLink, SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/" aria-label="Inter-Expres, prima pagină">
            <b>Inter-Expres</b><span>Câmpulung Muscel</span>
          </a>
          <SiteMenu items={menu} cta={contact} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-top">
            {departments.map((d) => (
              <address key={d.id}>
                <strong>{d.name}</strong>
                <Tel n={d.phone} />
                {d.street && <span>{d.street}, {TOWN}</span>}
                {d.street && <span>{HOURS} (sunați înainte)</span>}
              </address>
            ))}
          </div>
          <nav className="footer-nav" aria-label="Meniul din subsol">
            {menu.map((m) => m.children ? (
              <Fragment key={m.label}>
                <div>
                  <p>{m.label}</p>
                  <ul>{(m.children as MenuLink[]).map((c) => <li key={c.href}><a href={c.href}>{c.label}</a></li>)}</ul>
                </div>
              </Fragment>
            ) : <a key={m.label} href={m.href}>{m.label}</a>)}
            <a href={contact.href}>{contact.label}</a>
          </nav>
          <p className="disclaimer">
            {LEGAL}, {POSTCODE} {TOWN}, {COUNTY}.<br />
            Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>inter-expres.ro</a>
          </p>
        </div>
      </footer>
    </>
  )
}
