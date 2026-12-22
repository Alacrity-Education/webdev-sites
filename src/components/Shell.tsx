import React from 'react'

import { getHeader, OFFICIAL } from '@/lib/content'
import { EMAIL, PHONE, SITE_NAME } from '@/lib/site'

import { Logo } from './Logo'
import { SiteMenu, type MenuLink } from './SiteMenu'
import { A } from './ui'

const FUNDERS = [
  ['logo-UE.jpg', 'Proiect finanțat de Uniunea Europeană'],
  ['logo-ministerul-agriculturii.jpg', 'Ministerul Agriculturii și Dezvoltării Rurale'],
  ['logo-afir.jpg', 'AFIR'],
  ['logo-leader.jpg', 'LEADER'],
  ['logo-pndr.jpg', 'Programul Național de Dezvoltare Rurală'],
]

export const Shell = async ({ children }: { children: React.ReactNode }) => {
  const { items, cta } = await getHeader()
  const groups = items.filter((i) => i.children?.length)
  return (
    <>
      <a className="skip" href="#continut">
        Sari la conținut
      </a>
      <header className="header">
        <div className="wrap header__bar">
          <a className="brand" href="/" aria-label={`${SITE_NAME}, pagina principală`}>
            <Logo />
            <span className="brand__name">
              GAL <b>Terasa Brăilei</b>
            </span>
          </a>
          <SiteMenu items={items} cta={cta} />
        </div>
      </header>
      <main id="continut">{children}</main>
      <footer className="footer">
        <div className="funders">
          <div className="wrap">
            {FUNDERS.map(([file, alt]) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={file} src={`${OFFICIAL}/images/banners/${file}`} width={200} height={200} alt={alt} loading="lazy" />
            ))}
          </div>
        </div>
        <div className="wrap footer__grid">
          <div className="footer__contact">
            <h2>{SITE_NAME}</h2>
            <p>
              Str. Florilor nr. 14, sat Cazasu,
              <br />
              comuna Cazasu, județul Brăila
            </p>
            <p>
              <a href={PHONE.href}>{PHONE.label}</a>
              <br />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <p>
              <a href="/contact">Contact și program</a>
            </p>
          </div>
          {groups.map((g) => (
            <nav key={g.label} aria-label={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {(g.children as MenuLink[]).map((l) => (
                  <li key={l.label}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Instituții">
            <h2>Instituții</h2>
            <ul>
              <li>
                <A href="https://www.afir.ro">AFIR</A>
              </li>
              <li>
                <A href="https://gal.afir.ro">Platforma GAL, AFIR</A>
              </li>
              <li>
                <A href="http://www.madr.ro/dezvoltare-rurala.html">MADR, dezvoltare rurală</A>
              </li>
              <li>
                <A href="http://www.madr.ro/axa-leader.html">MADR, LEADER</A>
              </li>
              <li>
                <A href="http://www.pndr.ro/">PNDR</A>
              </li>
            </ul>
          </nav>
        </div>
        <div className="wrap footer__end">
          <p>
            Informațiile privind Programul Național de Dezvoltare Rurală furnizate prin site-ul GAL sunt distribuite gratuit și nu
            sunt destinate comercializării.
          </p>
          <p>
            Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:{' '}
            <a href={OFFICIAL}>www.galterasabrailei.ro</a>
          </p>
        </div>
      </footer>
    </>
  )
}
