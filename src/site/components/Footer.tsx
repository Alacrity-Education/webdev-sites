import React from 'react'
import { projects, species, type Lang } from '../content'
import { ADDRESS, EMAIL, FACEBOOK, menuEn, menuRo, NAME, OFFICIAL, PHONE, YOUTUBE } from '../facts'
import type { MenuLink } from './SiteMenu'
import { Ext } from './ui'

export async function Footer({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const items = (ro ? menuRo : menuEn)(await projects(), await species())
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        {items
          .filter((m) => m.children)
          .map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {/* Of the long lists, the footer repeats only the first link: the full list. */}
                {g.children!
                  .map((c): MenuLink => ('children' in c ? { ...c.children[0]!, label: c.label } : c))
                  .map((l) => (
                    <li key={l.label}>
                      {l.external ? (
                        <Ext href={l.href} lang={lang}>
                          {l.label}
                        </Ext>
                      ) : (
                        <a href={l.href}>{l.label}</a>
                      )}
                    </li>
                  ))}
              </ul>
            </nav>
          ))}
        <div>
          <h2>Contact</h2>
          <ul>
            <li>{NAME}</li>
            <li>{ADDRESS}</li>
            <li>
              {ro ? 'Telefon' : 'Phone'}: <a href={PHONE.href}>{PHONE.label}</a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <Ext href={FACEBOOK} lang={lang}>
                Facebook
              </Ext>
            </li>
            <li>
              <Ext href={YOUTUBE} lang={lang}>
                YouTube
              </Ext>
            </li>
            <li>
              <Ext href={`${OFFICIAL}/politica-de-confidentialitate`} lang={lang}>
                {ro ? 'Politica de confidențialitate' : 'Privacy policy (in Romanian)'}
              </Ext>
            </li>
          </ul>
        </div>
      </div>
      <div className="foot-note">
        <p className="wrap">
          {ro
            ? 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: '
            : 'Redesign proposal made by Alacrity. Unofficial website; the official website: '}
          <Ext href={`${OFFICIAL}/`} lang={lang}>
            www.acdb.ro
          </Ext>
        </p>
      </div>
    </footer>
  )
}
