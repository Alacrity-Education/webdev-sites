import React from 'react'
import { ADDRESS, EMAIL, FACEBOOK, INSTAGRAM, NAV, OFFICIAL, PHONE, RESERVATIONS, YOUTUBE } from './nav'
import { Ext } from './parts'
import type { MenuItem, MenuLink } from './SiteMenu'

const flat = (i: MenuItem): MenuLink[] =>
  i.children ? i.children.flatMap((c) => ('children' in c ? c.children : [c])) : [{ label: i.label, href: i.href! }]

export const Footer = () => (
  <footer className="foot">
    <div className="wrap foot-cols">
      <div>
        <p>
          <strong>Teatrul „Tudor Vianu” Giurgiu</strong>
          <br />
          {ADDRESS}
        </p>
        <p>
          Rezervări: <a href={RESERVATIONS.href}>{RESERVATIONS.label}</a>
          <br />
          Telefon/fax: <a href={PHONE.href}>{PHONE.label}</a>
          <br />
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <p>
          <Ext href={FACEBOOK}>Facebook</Ext>
          <br />
          <Ext href={INSTAGRAM}>Instagram</Ext>
          <br />
          <Ext href={YOUTUBE}>YouTube</Ext>
        </p>
        <p>
          <Ext href={`${OFFICIAL}/politica-de-confidentialitate`}>Politica de confidențialitate</Ext>
          <br />
          <Ext href={`${OFFICIAL}/politica-cookie`}>Politica de cookie-uri</Ext>
        </p>
      </div>
      <nav aria-label="Meniu din subsol">
        {NAV.map((i) => (
          <div key={i.label}>
            <h2>{i.label}</h2>
            <ul>
              {flat(i).map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
    <div className="wrap legal">
      <p>
        Propunere de redesign realizată de Alacrity. Site neoficial; site-{'\u2060'}ul oficial:{' '}
        <a href={OFFICIAL}>teatrultudorvianu.ro</a>
      </p>
    </div>
  </footer>
)
