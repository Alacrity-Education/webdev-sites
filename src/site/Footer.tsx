import React from 'react'
import { ABOUT, EMAIL, FACEBOOK, FITAB, NAV, NAV_EN, OFFICIAL, PHONES, PUBLIC_INFO, YOUTUBE } from './nav'
import { Ext } from './parts'
import type { MenuLink } from './SiteMenu'

const List = ({ title, items, lang }: { title: string; items: MenuLink[]; lang?: 'en' }) => (
  <div>
    <h3>{title}</h3>
    <ul>
      {items.map((l) => (
        <li key={l.label}>{l.external ? <Ext href={l.href} lang={lang}>{l.label}</Ext> : <a href={l.href}>{l.label}</a>}</li>
      ))}
    </ul>
  </div>
)
const group = (label: string) => NAV.find((i) => i.label === label)!.children as MenuLink[]
const single = NAV.filter((i) => i.href) as MenuLink[]
const USEFUL: MenuLink[] = [
  { label: 'Site-ul festivalului', href: FITAB, external: true },
  { label: 'UNITER', href: 'https://www.uniter.ro/', external: true },
  { label: 'Resurse de guvernare deschisă', href: 'https://sgg.gov.ro/1/resurse-utile/', external: true },
  { label: 'Fii pregătit', href: 'https://fiipregatit.ro/', external: true },
  { label: 'Politica de confidențialitate', href: `${OFFICIAL}politica-de-confidentialitate/`, external: true },
  { label: 'Cookies', href: `${OFFICIAL}cookies/`, external: true },
]

export const Footer = ({ lang = 'ro' }: { lang?: 'ro' | 'en' }) => {
  const en = lang === 'en'
  return (
    <footer className="foot">
      <div className="wrap foot-cols">
        <div>
          <h2>{en ? '“Prichindel” Puppet Theatre Alba Iulia' : 'Teatrul de Păpuși „Prichindel” Alba Iulia'}</h2>
          <p>
            Str. Andrei Mureșanu nr.&nbsp;3
            <br />
            510117 Alba Iulia, {en ? 'Alba County, Romania' : 'jud. Alba'}
          </p>
          <p>
            {PHONES.map((p) => (
              <React.Fragment key={p.href}>
                <a href={p.href}>{p.label}</a>
                <br />
              </React.Fragment>
            ))}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <p>
            <Ext href={FACEBOOK} lang={lang}>Facebook</Ext> &nbsp; <Ext href={YOUTUBE} lang={lang}>YouTube</Ext>
          </p>
        </div>
        <nav aria-label={en ? 'Footer menu' : 'Meniu din subsol'}>
          {en ? (
            <List title="Menu" items={NAV_EN as MenuLink[]} lang="en" />
          ) : (
            <>
              <List title="Despre noi" items={ABOUT} />
              <List title="Spectacole" items={[...group('Spectacole'), ...group('Program')]} />
              <List title="Bilete online" items={group('Bilete online')} />
              <List title="Alte pagini" items={[{ label: 'Prima pagină', href: '/' }, ...single]} />
              <List title="Informații publice" items={PUBLIC_INFO} />
              <List title="Linkuri utile" items={USEFUL} />
            </>
          )}
        </nav>
      </div>
      <div className="wrap legal">
        <p>
          {en
            ? 'Redesign proposal by Alacrity. Unofficial website; official website: '
            : 'Propunere de redesign realizată de Alacrity. Site neoficial; site-\u2060ul oficial: '}
          <a href={OFFICIAL}>{OFFICIAL}</a>
        </p>
      </div>
    </footer>
  )
}
