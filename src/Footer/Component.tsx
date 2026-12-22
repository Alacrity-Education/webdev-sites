import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { Phones } from '@/components/Phone'
import { Address } from '@/components/Place'
import { getClinic, getGlobal, getNav } from '@/data/site'
import { weekInShort } from '@/hours/dates'

type FooterData = { columns: { title: string; links: MenuLink[] }[]; notice: string }

export async function Footer() {
  const [f, nav, clinic] = await Promise.all([getGlobal<FooterData>('footer'), getNav(), getClinic()])
  const columns = [{ title: 'Pagini', links: nav.items as MenuLink[] }, ...f.columns]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-clinic">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={clinic.legalName} height={90} src="/logo-alb.svg" width={215} />
            <p>{clinic.slogan}</p>
            <p className="footer-phones">
              <Phones contact={clinic.contact} />
            </p>
            <Address lines={clinic.address} />
            <p>
              Program: {weekInShort(clinic.hours).replace(/ (?=\d)/g, ' ')}. Sunați înainte de a veni.
            </p>
            <p>
              <a href={`mailto:${clinic.contact.email}`}>{clinic.contact.email}</a>
            </p>
          </div>
          {columns.map((c) => (
            <nav aria-label={c.title} key={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <a href={clinic.official.url}>{clinic.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
