import Link from 'next/link'
import React from 'react'
import { BOOKING, EMAIL, OFFICIAL, PHONE, ROUTES, SITE_NAME, type Lang } from '../i18n'
import { NAV } from '../nav'
import { Ext } from './Ext'
import { Mark } from './Mark'

export function Footer({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <span className="foot-mark">
            <Mark size={48} />
          </span>
          <p>
            <strong>{SITE_NAME[lang]}</strong>
          </p>
        </div>
        {NAV.map((group) => (
          <nav aria-label={group.label[lang]} key={group.label.ro}>
            <h2>
              {group.links ? (
                group.label[lang]
              ) : (
                <Link href={group.pages[0]![lang]}>{group.label[lang]}</Link>
              )}
            </h2>
            {group.links ? (
              <ul>
                {group.links.map(({ label, href }) => (
                  <li key={href.ro}>
                    <Link href={href[lang]}>{label[lang]}</Link>
                  </li>
                ))}
              </ul>
            ) : (
              <ul>
                <li>
                  {ro
                    ? 'Strada Iuliu Maniu nr. 12–14, Carei, județul Satu Mare'
                    : 'Nagykároly, Iuliu Maniu utca 12–14. szám, Szatmár megye'}
                </li>
                <li>
                  Telefon: <a href={PHONE.href}>{PHONE.label}</a>
                </li>
                <li>
                  {ro ? 'Grupuri: ' : 'Csoportok: '}
                  <a href={BOOKING.href}>{BOOKING.label}</a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </li>
              </ul>
            )}
          </nav>
        ))}
      </div>
      <div className="wrap foot-note">
        <p>
          {ro
            ? 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: '
            : 'Az Alacrity által készített redesign-javaslat. Nem hivatalos oldal; a hivatalos oldal: '}
          <Ext href={OFFICIAL} lang={lang}>
            www.culturacarei.ro
          </Ext>
        </p>
        <p>
          <Link href={ROUTES.notice[lang]}>
            {ro ? 'Despre această propunere și datele tale' : 'A javaslatról és az adatkezelésről'}
          </Link>
        </p>
      </div>
    </footer>
  )
}
