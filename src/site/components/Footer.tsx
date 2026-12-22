import React from 'react'
import { ADDRESS, EMAIL, MENU, OFFICIAL, PHONE, SUPPORT } from '../facts'
import type { MenuLink } from './SiteMenu'
import { Ext } from './ui'

const L = ({ l }: { l: MenuLink }) =>
  l.external ? <Ext href={l.href}>{l.label}</Ext> : <a href={l.href}>{l.label}</a>

export function Footer() {
  const groups = MENU.filter((m) => m.children)
  const single = [...MENU.filter((m) => m.href && m.href !== '/' && m.href !== '/contact'), SUPPORT] as MenuLink[]
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        {groups.map((g) => (
          <nav aria-label={g.label} key={g.label}>
            <h2>{g.label}</h2>
            <ul>
              {(g.children as MenuLink[]).map((l) => (
                <li key={l.label}>
                  <L l={l} />
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <nav aria-label="Alte pagini">
          <h2>Activitate</h2>
          <ul>
            {single.map((l) => (
              <li key={l.label}>
                <L l={l} />
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            <li>{ADDRESS}</li>
            <li>
              Telefon: <a href={PHONE.href}>{PHONE.label}</a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <a href="/contact">Pagina de contact</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="foot-note">
        <p className="wrap">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <Ext href={`${OFFICIAL}/`}>fundatiasperanta.ro</Ext>
        </p>
      </div>
    </footer>
  )
}
