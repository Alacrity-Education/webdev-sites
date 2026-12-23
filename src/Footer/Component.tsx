import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { Address } from '@/blocks/Visit'
import { getGlobal, getLab, getNav } from '@/data/site'
import { weekInShort } from '@/hours/dates'
import type { Accreditation } from '@/types'
import { tel } from '@/utilities/phone'

/** Contact details, hours and accreditation, then the menu. */
export async function Footer() {
  const [{ notice }, nav, lab, accreditation] = await Promise.all([
    getGlobal<{ notice: string }>('footer'),
    getNav(),
    getLab(),
    getGlobal<Accreditation>('accreditation'),
  ])
  const links = [...nav.items, nav.cta] as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-lab">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={lab.logo.height} loading="lazy" src={lab.logo.light} width={lab.logo.width} />
            <p>
              {lab.legalName}
              <Address lines={lab.address} />
            </p>
            <p>
              <a className="phone" href={tel(lab.contact.phone)}>
                {lab.contact.phone}
              </a>
              <a className="phone" href={`mailto:${lab.contact.email}`}>
                {lab.contact.email}
              </a>
            </p>
          </div>
          <div className="footer-info">
            <h2>Recoltare probe biologice</h2>
            <p>{weekInShort(lab.collection)}</p>
            <p>Sâmbătă, duminică și de sărbătorile legale: închis</p>
            <h2>Acreditare</h2>
            <p>
              <A href={accreditation.link.href}>{accreditation.text}</A>
            </p>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {notice} <a href={lab.official.url}>{lab.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
