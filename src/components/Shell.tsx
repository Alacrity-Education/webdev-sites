import type { ReactNode } from 'react'

import { FAX, OFFICIAL, PHONE, PHONE2 } from '@content/company'
import { footerMenu, menu } from '@/site/menu'

import { Mail, Tel } from './Bits'
import { FooterGroup } from './FooterGroup'
import { SiteMenu, type MenuLink } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  const groups = menu.filter((m) => m.children)
  const single = menu.filter((m) => !m.children)
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/">
            <img src={`${OFFICIAL}static/images/logo.png`} width={197} height={38} alt="Obadă Trans, prima pagină" />
          </a>
          <a className="call" href={`tel:+4${PHONE.replaceAll(' ', '')}`} aria-label={`Sună la ${PHONE}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg>
          </a>
          <SiteMenu items={menu} cta={{ label: PHONE.replaceAll(' ', '\u00a0'), href: `tel:+4${PHONE.replaceAll(' ', '')}` }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <address>
            <strong>Obadă Transmontana</strong><br />
            „Plăcerea de a călători”<br />
            SC OBADĂ TRANS SRL<br />
            Horezu, str. Gen. Magheru nr. 9, jud. Vâlcea<br />
            <Tel n={PHONE} />, <Tel n={PHONE2} /><br />
            <Tel n={FAX} /> (tel./fax)<br />
            <Mail />
          </address>
          <nav className="footer-menu" aria-label="Meniul din subsol">
            <div className="footer-group footer-plain">
              <ul>
                {[...single, ...footerMenu].map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}
              </ul>
            </div>
            {groups.map((g) => (
              <div key={g.label} className="footer-group" data-long={g.children!.length > 8 || undefined}>
                <FooterGroup label={g.label}>
                  {(g.children as MenuLink[]).map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
                </FooterGroup>
              </div>
            ))}
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <a href={OFFICIAL}>www.obada-transmontana.ro</a>
        </p>
      </footer>
    </>
  )
}
