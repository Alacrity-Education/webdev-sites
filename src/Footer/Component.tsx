import React from 'react'
import { A } from '@/components/Md'
import { Address } from '@/components/Place'
import { getClinic, getGlobal, getNav } from '@/data/site'
import type { Action } from '@/types'
import { tel } from '@/utilities/phone'

const Links: React.FC<{ title: string; items: Action[] }> = ({ title, items }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

export async function Footer() {
  const [f, nav, { company, address, contact, official }] = await Promise.all([
    getGlobal<{ notice: string; services: Action[] }>('footer'),
    getNav(),
    getClinic(),
  ])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{company}</h2>
            <Address address={address} />
            {[contact.phone, contact.mobile].map((p) => (
              <a className="phone" href={tel(p)} key={p}>
                {p}
              </a>
            ))}
            <a className="phone" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>
          <Links items={[...nav.items, ...(nav.cta ? [nav.cta] : [])] as Action[]} title="Pagini" />
          <Links items={f.services} title="Servicii" />
        </div>
        <p className="footer-notice">
          {f.notice} <a href={official.url}>{official.label}</a>
        </p>
      </div>
    </footer>
  )
}
