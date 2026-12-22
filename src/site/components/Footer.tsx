import React from 'react'
import { EMAIL, FACEBOOK, MENU, OFFICIAL, PHONE } from '../facts'
import type { MenuLink } from './SiteMenu'
import { Ext } from './ui'

const L = ({ l }: { l: MenuLink }) =>
  l.external ? <Ext href={l.href}>{l.label}</Ext> : <a href={l.href}>{l.label}</a>

export function Footer() {
  const groups = MENU.filter((m) => m.children)
  const flat = groups.flatMap((g) =>
    g.children!.some((c) => 'children' in c)
      ? g.children!.map((c) => ({
          label: c.label === 'Centrul Cultural' ? g.label : c.label,
          links: (c as { children: MenuLink[] }).children,
        }))
      : [{ label: g.label, links: g.children as MenuLink[] }],
  )
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        {flat.map((g) => (
          <nav aria-label={g.label} key={g.label}>
            <h2>{g.label}</h2>
            <ul>
              {g.links.map((l) => (
                <li key={l.label}>
                  <L l={l} />
                </li>
              ))}
              {g.label === 'Evenimente' && (
                <li>
                  <a href="/tarife">Tarife</a>
                </li>
              )}
            </ul>
          </nav>
        ))}
        <div>
          <h2>Contact</h2>
          <ul>
            <li>Piața Victoriei nr. 7, 330085 Deva, județul Hunedoara</li>
            <li>
              Telefon: <a href={PHONE.href}>{PHONE.label}</a>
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
              <a href="/contact">Pagina de contact</a>
            </li>
            <li>
              <a href="/contact#legaturi-utile">Legături utile</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="foot-note">
        <p className="wrap">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <Ext href={`${OFFICIAL}/`}>www.centrulculturaldeva.ro</Ext>
        </p>
      </div>
    </footer>
  )
}
