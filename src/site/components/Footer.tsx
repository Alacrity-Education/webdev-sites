import React from 'react'
import {
  CTA,
  CUI,
  EMAIL,
  FACEBOOK,
  FACEBOOK_CINEMA,
  MENU,
  OFFICIAL,
  PHONE,
  PHONE_CINEMA,
  PHONE_FID,
  YOUTUBE,
} from '../facts'
import type { MenuLink } from './SiteMenu'
import { Ext } from './ui'

const L = ({ l }: { l: MenuLink }) =>
  l.external ? <Ext href={l.href}>{l.label}</Ext> : <a href={l.href}>{l.label}</a>

export function Footer() {
  const groups = MENU.filter((m) => m.children).map((m) => ({
    label: m.label,
    links: m.children as MenuLink[],
  }))
  const rest = [...MENU.filter((m) => m.href), CTA] as MenuLink[]
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        {[{ label: 'Site', links: rest }, ...groups].map((g) => (
          <nav aria-label={`${g.label}, în subsol`} key={g.label}>
            <h2>{g.label}</h2>
            <ul>
              {g.links.map((l) => (
                <li key={l.label}>
                  <L l={l} />
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2>Contact</h2>
          <ul>
            <li>
              Secretariat: <a href={PHONE.href}>{PHONE.label}</a>
            </li>
            <li>
              Bilete Filarmonică: <a href={PHONE_FID.href}>{PHONE_FID.label}</a>
            </li>
            <li>
              Bilete teatru și cinema: <a href={PHONE_CINEMA.href}>{PHONE_CINEMA.label}</a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <Ext href={FACEBOOK}>Facebook Filarmonica</Ext>
            </li>
            <li>
              <Ext href={FACEBOOK_CINEMA}>Facebook Cinema</Ext>
            </li>
            <li>
              <Ext href={YOUTUBE}>YouTube</Ext>
            </li>
            <li>C.U.I. {CUI}</li>
          </ul>
        </div>
      </div>
      <div className="foot-note">
        <p className="wrap">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <Ext href={`${OFFICIAL}/`}>centrulculturalvalcea.ro</Ext>
        </p>
      </div>
    </footer>
  )
}
