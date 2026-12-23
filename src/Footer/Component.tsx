import React from 'react'
import type { Nav } from '@/Header/Component'
import { A } from '@/components/Md'
import { Week } from '@/components/Hours'
import { Phones } from '@/components/PlaceInfo'
import { getCompany, getGlobal, getPlace } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** The menu, then the shop and the workshop, as in the footer visitors know. */
export async function Footer() {
  const [{ notice }, nav, c, magazin, atelier] = await Promise.all([
    getGlobal<{ notice: string }>('footer'),
    getGlobal<Nav>('header'),
    getCompany(),
    getPlace('magazin'),
    getPlace('atelier'),
  ])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <nav aria-label="Pagini">
            <h2>{c.legalName}</h2>
            <ul>
              <li>
                <A href="/">Prima pagină</A>
              </li>
              {nav.items.map((i) => (
                <li key={i.label}>
                  <A href={i.href!}>{i.label}</A>
                </li>
              ))}
            </ul>
          </nav>
          {[magazin, atelier].map((p) => (
            <div key={p.name}>
              <h2>{p.name}</h2>
              <p>
                {p.street}, {p.city}
              </p>
              <Week hours={p.hours} rows={p.rows} />
              <Phones phones={p.phones} />
            </div>
          ))}
          <div>
            <h2>E-mail</h2>
            <ul>
              {c.emails.map((e) => (
                <li key={e}>
                  <a href={`mailto:${e}`}>{e}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="footer-notice">
          {notice} <a href={OFFICIAL_URL}>soradiprod.ro</a>
        </p>
      </div>
    </footer>
  )
}
