import React from 'react'
import { A } from '@/components/Md'
import { Address } from '@/components/Place'
import { getClinic, getGlobal, getNav } from '@/data/site'
import type { Action } from '@/types'
import { tel } from '@/utilities/phone'

export async function Footer() {
  const [f, nav, { fullName, address, contact, official }] = await Promise.all([getGlobal<{ notice: string; groups: Record<string, Action[]> }>('footer'), getNav(), getClinic()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{fullName}</h2>
            <Address address={address} />
          </div>
          <div>
            <h2>Programări</h2>
            <a className="phone" href={tel(contact.phone)}>
              {contact.phone}
            </a>
            <a className="phone" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {nav.items.filter((l) => l.href).map((l) => (
                <li key={l.href}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
          {nav.items.filter((l) => l.children).map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {f.groups[g.label]!.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <a href={official.url}>{official.label}</a>
        </p>
      </div>
    </footer>
  )
}
