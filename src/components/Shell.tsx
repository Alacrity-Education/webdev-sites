import type { ReactNode } from 'react'

import { ADMIN, depts, LEGAL, OFFICIAL, STREET, TOWN, TRANSPORT_LAND, TRANSPORT_MOBILE } from '@content/company'
import { cta, menu } from '@/site/menu'

import { Mail, Tel } from './Bits'
import { type MenuLink, SiteMenu } from './SiteMenu'

const FootLink = ({ l }: { l: MenuLink }) => <a href={l.href}>{l.label}{l.external && <span aria-hidden="true"> ↗</span>}</a>
const Logo = () => <img src="/brand/logo.svg" width={2930} height={905} alt="Labirint Com" />

export function Shell({ children }: { children: ReactNode }) {
  const groups = menu.filter((m) => m.children)
  const single = [...menu.filter((m) => !m.children), cta] as MenuLink[]
  return (
    <>
      <a className="skip" href="#continut">Sari la conținut</a>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/" title="Pagina principală"><Logo /></a>
          <SiteMenu items={menu} cta={cta} />
        </div>
      </header>
      <main id="continut" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-top">
          <div>
            <address>
              <strong>{LEGAL}</strong><br />
              {STREET}<br />{TOWN}<br />
              <Mail />
            </address>
            <dl>
              <div><dt>Transport</dt><dd><Tel n={TRANSPORT_LAND} />, <Tel n={TRANSPORT_MOBILE} /></dd></div>
              <div><dt>Piese și service</dt><dd><Tel n={depts.service.phones[0].n} /></dd></div>
              <div><dt>Vopsitorie, ITP, administrație</dt><dd><Tel n={ADMIN} /></dd></div>
            </dl>
          </div>
          <nav aria-label="Meniul din subsol">
            {groups.map((g) => (
              <div key={g.label} className={g.label === 'Subdivizii' ? 'foot-wide' : undefined}>
                <p>{g.label}</p>
                <ul>
                  {g.children!.map((c) => (
                    <li key={c.label}>
                      {'children' in c
                        ? <>{c.label}: {c.children.map((l, i) => <span key={l.href}>{i > 0 && ', '}<FootLink l={l} /></span>)}</>
                        : <FootLink l={c} />}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <ul className="foot-single">{single.map((l) => <li key={l.label}><FootLink l={l} /></li>)}</ul>
          </nav>
        </div>
        <p className="wrap disclaimer">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={OFFICIAL}>labirintcom.ro</a>
        </p>
      </footer>
    </>
  )
}
