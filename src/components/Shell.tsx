import type { ReactNode } from 'react'

import { ENGLISH, FAX, LEGAL, OFFICIAL, PHONE, STREET, TOWN } from '@content/company'
import { menu, services } from '@/site/menu'

import { Logo, Mail, Tel, telHref } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/" aria-label="Nordik Group, prima pagină"><Logo /></a>
          <SiteMenu items={menu} cta={{ label: PHONE, href: telHref(PHONE) }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <address>
            <Logo />
            {LEGAL}<br />
            {STREET}<br />
            {TOWN}
          </address>
          <p className="footer-contact">
            <span className="big"><Tel n={PHONE} /></span><br />
            <Mail /><br />
            Fax <span className="tel">{FAX}</span><br />
            <a href={ENGLISH} hrefLang="en"><span lang="en">English</span>, pe nordikgroup.ro</a>
          </p>
          <nav aria-label="Meniul din subsol">
            <ul>
              {menu.map((m) => <li key={m.label}><a href={m.href ?? '/servicii'}>{m.label}</a></li>)}
            </ul>
            <ul>
              {services.map((s) => <li key={s.href}><a href={s.href}>{s.label}</a></li>)}
            </ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>nordikgroup.ro</a>
        </p>
      </footer>
    </>
  )
}
