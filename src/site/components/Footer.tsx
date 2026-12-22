import React from 'react'
import { EMAIL, FACEBOOK, INSTAGRAM, MENU, OFFICIAL, PHONE, YOUTUBE } from '../facts'
import type { MenuLink } from './SiteMenu'
import { Ext } from './ui'

export function Footer() {
  const plain = MENU.filter((m) => m.href) as MenuLink[]
  const groups = MENU.filter((m) => m.children)
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        {groups.map((g) => (
          <nav aria-label={g.label} key={g.label}>
            <h2>{g.label}</h2>
            <ul>
              {(g.children as MenuLink[]).map((l) => (
                <li key={l.label}>{l.external ? <Ext href={l.href}>{l.label}</Ext> : <a href={l.href}>{l.label}</a>}</li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2>Contact</h2>
          <ul>
            <li>Str. Al. Ioan Cuza nr.{' '}15, 130007 Târgoviște</li>
            <li>Luni–vineri, 8:00–⁠16:00</li>
            <li>
              Telefon/fax: <a href={PHONE.href}>{PHONE.label}</a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <Ext href={FACEBOOK}>Facebook</Ext>
            </li>
            <li>
              <Ext href={INSTAGRAM}>Instagram</Ext>
            </li>
            <li>
              <Ext href={YOUTUBE}>YouTube</Ext>
            </li>
          </ul>
          <ul className="foot-more">
            <li>
              <a href="/">Acasă</a>
            </li>
            {plain.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="foot-note">
        <p className="wrap">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <Ext href={`${OFFICIAL}/`}>cjcd.ro</Ext>
        </p>
      </div>
    </footer>
  )
}
