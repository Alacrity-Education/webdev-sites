import React from 'react'
import { ADDRESS, EMAIL, FACEBOOK, INSTAGRAM, MENU, MOBILE, OFFICIAL, RADIO } from '../facts'
import type { MenuLink } from './SiteMenu'
import { Ext } from './ui'

const L = ({ l }: { l: MenuLink }) =>
  l.external ? <Ext href={l.href}>{l.label}</Ext> : <a href={l.href}>{l.label}</a>

export function Footer() {
  const single = [...MENU.filter((m) => !m.children), RADIO] as MenuLink[]
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        {MENU.filter((m) => m.children).map((g) => (
          <nav aria-label={g.label} data-long={g.children!.length > 8 || undefined} key={g.label}>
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
          <h2>Alte pagini</h2>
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
              <a href={MOBILE.href}>{MOBILE.label}</a>
            </li>
            <li>
              <a className="break" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
            <li>
              <Ext href={FACEBOOK}>Facebook</Ext>
            </li>
            <li>
              <Ext href={INSTAGRAM}>Instagram</Ext>
            </li>
          </ul>
        </div>
      </div>
      <div className="foot-note">
        <p className="wrap">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <Ext href={`${OFFICIAL}/`}>traditiiclujene.ro</Ext>
        </p>
      </div>
    </footer>
  )
}
