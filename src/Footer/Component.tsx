import React from 'react'
import { A } from '@/components/Md'
import { getFirm, getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { tel } from '@/utilities/phone'

export async function Footer() {
  const [f, { company, address, contact, official, map }] = await Promise.all([getGlobal<{ notice: string; links: Action[] }>('footer'), getFirm()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>Telefon dispecerat</h2>
            <a className="footer-number" href={tel(contact.dispatch)}>
              {contact.dispatch}
            </a>
            <p>
              Telefon: <a href={tel(contact.phone)}>{contact.phone}</a>
            </p>
          </div>
          <div>
            <h2>{company}</h2>
            <address>
              {address.street.replace('nr. ', 'nr. ')}, {address.town}
            </address>
            <p>
              <A href={map}>Harta</A>
            </p>
            <p>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {f.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <a href={official.url}>{official.label}</a>
        </p>
      </div>
    </footer>
  )
}
