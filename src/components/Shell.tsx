import type { ReactNode } from 'react'

import { branches, CUI, docs, EASYAWB, LEGAL, OFFICE, OFFICIAL, REG, SEAT, TRACK } from '@content/company'
import { menu, pages } from '@/site/menu'

import { Ext, Mail, Tel } from './Bits'
import { SiteMenu } from './SiteMenu'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/">
            <img src="/brand/logo.svg" width={304} height={80} alt="Transilvania Post, curierat rapid. Pagina principală" />
          </a>
          <SiteMenu items={menu} cta={{ label: 'Urmărire expediție', href: TRACK, external: true }} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          {branches.map((b) => (
            <address key={b.id}>
              <strong>{b.town}</strong><br />
              {b.street}<br />
              {b.phones.map((n) => <span className="row" key={n}><Tel n={n} /></span>)}
              luni-vineri, <span className="nowrap">{b.hours}</span><br />
              <Mail to={b.mails[0]} />
              {b.id === 'cluj' && <><br /><Mail to={OFFICE} /></>}
            </address>
          ))}
          <nav aria-label="Meniul din subsol">
            <strong>Pagini</strong>
            <ul>
              {pages.map((m) => <li key={m.label}><a href={m.href}>{m.label}</a></li>)}
              <li><Ext href={TRACK}>Urmărire expediție</Ext></li>
              <li><Ext href={EASYAWB}>EasyAWB</Ext></li>
            </ul>
          </nav>
          <nav aria-label="Documente">
            <strong>Documente</strong>
            <ul>
              <li><a href="/conditii">Condiții de expediere, pe scurt</a></li>
              <li><Ext href={docs.terms}>Termeni și condiții generale (PDF)</Ext></li>
              <li><Ext href={docs.gdpr}>Prelucrarea datelor personale</Ext></li>
              <li><Ext href={docs.clients}>Notă de informare clienți</Ext></li>
              <li><Ext href={docs.cookies}>Politica cookie (PDF)</Ext></li>
              <li><Ext href={docs.anpc}>ANPC</Ext></li>
              <li><Ext href={docs.sal}>ANPC, soluționarea alternativă a litigiilor</Ext></li>
            </ul>
          </nav>
        </div>
        <div className="wrap footer-end">
          <p>{LEGAL}, CUI {CUI}, <span className="nowrap">{REG}</span>. Sediu social: {SEAT.replace(/Cluj-Napoca$/, '')}<span className="nowrap">Cluj-Napoca</span>.</p>
          <p>Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>transilvaniapost.ro</a></p>
        </div>
      </footer>
    </>
  )
}
