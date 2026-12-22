import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { Address } from '@/components/Place'
import { getGlobal, getLab, getNav } from '@/data/site'
import { weekInShort } from '@/hours/dates'
import { tel } from '@/utilities/phone'

type FooterData = { extra: MenuLink[]; notice: string }

export async function Footer() {
  const [f, nav, lab] = await Promise.all([getGlobal<FooterData>('footer'), getNav(), getLab()])
  const columns = [
    { title: 'Pagini', links: nav.items as MenuLink[] },
    { title: 'Pe site-ul oficial', links: f.extra },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-clinic">
            <h2>{lab.legalName}</h2>
            <Address address={lab.address} />
            <p>{weekInShort(lab.hours, lab.unknown)}</p>
            <p>
              <a className="phone" href={tel(lab.contact.phone)}>
                {lab.contact.phone}
              </a>
              <a className="phone" href={`mailto:${lab.contact.email}`}>
                {lab.contact.email}
              </a>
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
          {f.notice} <a href={lab.official.url}>{lab.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
