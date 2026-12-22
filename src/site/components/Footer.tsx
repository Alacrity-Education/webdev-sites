import React from 'react'
import { ADDRESS, CTA, CUI, EMAIL, MENU, OFFICIAL, PHONE } from '../facts'
import type { MenuLink } from './SiteMenu'
import { Ext } from './ui'

export function Footer() {
  const groups = MENU.filter((m) => m.children)
  return (
    <footer className="foot">
      <div className="rope" />
      <div className="wrap foot-grid">
        {groups.map((g) => (
          <nav aria-label={g.label} key={g.label}>
            <h2>{g.label}</h2>
            <ul>
              {(g.children as MenuLink[]).map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
              {g.label === 'Centrul Cultural' && (
                <>
                  <li>
                    <a href="/evenimente">Evenimente</a>
                  </li>
                  <li>
                    <a href={CTA.href}>Calendarul de evenimente</a>
                  </li>
                  <li>
                    <a href="/scoala-de-arta#taxe">Taxele Școlii de Artă</a>
                  </li>
                </>
              )}
            </ul>
          </nav>
        ))}
        <div>
          <h2>Contact</h2>
          <ul>
            <li>{ADDRESS}, Sighetu Marmației, județul Maramureș</li>
            <li>
              Telefon: <a href={PHONE.href}>{PHONE.label}</a>
            </li>
            <li>
              <a className="break" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </li>
            <li>CUI {CUI}</li>
            <li>
              <a href="/contact">Pagina de contact</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="foot-note">
        <p className="wrap">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
          <Ext href={`${OFFICIAL}/`}>centrulculturalsighet.ro</Ext>
        </p>
      </div>
    </footer>
  )
}
