import React from 'react'
import { EMAIL, FACEBOOK, HOURS, MENU, OFFICIAL, PHONE } from '../facts'
import type { MenuLink } from './SiteMenu'
import { Ext } from './ui'

export function Footer() {
  const plain = MENU.filter((m) => m.href) as MenuLink[]
  const groups = MENU.filter((m) => m.children)
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <nav aria-label="Centrul Cultural">
          <h2>Centrul Cultural</h2>
          <ul>
            <li>
              <a href="/">Acasă</a>
            </li>
            {plain.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        {groups.map((g) => (
          <nav aria-label={g.label} key={g.label}>
            <h2>{g.label}</h2>
            <ul>
              {(g.children as MenuLink[]).map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2>Ne găsești aici</h2>
          <ul>
            <li>Casa Memorială „Petre Ștefănescu-⁠Goangă”, Piața Poligon nr. 2, Brăila</li>
            <li>Program: {HOURS}</li>
            <li>
              Telefon/fax: <a href={PHONE.href}>{PHONE.label}</a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <Ext href={FACEBOOK}>Facebook</Ext>
            </li>
          </ul>
        </div>
      </div>
      <div className="foot-note">
        <p className="wrap">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <Ext href={`${OFFICIAL}/`}>www.culturabraila.ro</Ext>
        </p>
      </div>
    </footer>
  )
}
