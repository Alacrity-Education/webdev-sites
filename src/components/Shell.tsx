import { Fragment, type ReactNode } from 'react'

import { ADDRESS, FAX, LEGAL, LINKEDIN, MOBILE, NEWS, OFFICIAL } from '@content/company'
import { menu } from '@/site/menu'

import { Ext, Mail, nb, Tel, telHref } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Direct la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/"><img src="/brand/logo.svg" width={684} height={106} alt="Cargosfera, prima pagină" /></a>
          <SiteMenu items={menu} />
          <a className="call" href={telHref(MOBILE)} aria-label={`Sunați la ${MOBILE}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
            <span>{nb(MOBILE)}</span>
          </a>
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div>
            <img className="footer-logo" src="/brand/logo.svg" width={684} height={106} alt="Cargosfera" loading="lazy" />
            <address>{LEGAL}<br />Sediu social: {ADDRESS[0]}<br />{ADDRESS[1]}</address>
          </div>
          <dl>
            <div><dt>Mobil</dt><dd><Tel n={MOBILE} /></dd></div>
            <div><dt>Fax</dt><dd>{nb(FAX)}</dd></div>
            <div><dt>E⁠-⁠mail</dt><dd><Mail /></dd></div>
          </dl>
          <nav aria-label="Meniul din subsol">
            <ul>
              {menu.map((l) => (
                <Fragment key={l.label}>
                  {/* the order of the official menu: Evenimente stands before Contact */}
                  {l.label === 'Contact' && <li><a href={NEWS}>Evenimente (2014)<Ext /></a></li>}
                  <li><a href={l.href}>{l.label}</a></li>
                </Fragment>
              ))}
              <li><a href={LINKEDIN}>LinkedIn<Ext /></a></li>
            </ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>cargosfera.ro</a>
        </p>
      </footer>
    </>
  )
}
