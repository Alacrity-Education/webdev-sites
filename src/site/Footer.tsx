import React from 'react'
import { CTA, EMAIL, FACEBOOK, NAV, OFFICIAL, PHONE } from './nav'
import { Ext } from './parts'
import type { MenuItem, MenuLink } from './SiteMenu'

const single = NAV.filter((i) => !i.children)
const groups = NAV.filter((i) => i.children) as (Omit<MenuItem, 'children'> & { children: MenuLink[] })[]

export const Footer = () => (
  <footer className="foot">
    <div className="stripes" aria-hidden="true" />
    <div className="wrap foot-cols">
      <div>
        <h2>Teatrul pentru Copii și Tineret „Vasilache”</h2>
        <p>
          Strada Victoriei nr.&nbsp;13
          <br />
          710336 Botoșani
        </p>
        <p>
          <a href={PHONE.href}>{PHONE.label}</a>
          <br />
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <br />
          <Ext href={FACEBOOK}>Facebook</Ext>
        </p>
      </div>
      <nav aria-label="Meniu din subsol">
        <div>
          <h3>Teatrul</h3>
          <ul>
            {[...single, CTA].map((l) => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        {groups.map((g) => (
          <div key={g.label}>
            <h3>{g.label}</h3>
            <ul>
              {g.children.map((l) => (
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
        <a href={OFFICIAL}>teatrulvasilache.ro</a>
      </p>
    </div>
  </footer>
)
