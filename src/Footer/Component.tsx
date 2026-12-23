import React from 'react'
import { A } from '@/components/Md'
import { Address, Phones } from '@/components/Place'
import { getClinic, getGlobal, getNav } from '@/data/site'
import type { Action } from '@/types'

export async function Footer() {
  const [f, nav, { name, locations, email, facebook, official }] = await Promise.all([getGlobal<{ notice: string }>('footer'), getNav(), getClinic()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {locations.map((l) => (
            <div key={l.id}>
              <h2>{l.name}</h2>
              <Address address={l.address} />
              <Phones phones={[l.contact.phone, l.contact.mobile]} />
              <a className="phone" href={`mailto:${l.contact.email}`}>
                {l.contact.email}
              </a>
            </div>
          ))}
          <nav aria-label="Pagini" className="footer-nav">
            <h2>Pagini</h2>
            <ul>
              {[{ label: 'Acasă', href: '/' }, ...(nav.items as Action[])].map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>{name}</h2>
            <a className="phone" href={`mailto:${email}`}>
              {email}
            </a>
            <p>
              <A href={facebook}>Facebook</A>
            </p>
          </div>
        </div>
        <p className="footer-notice">
          {f.notice} <a href={official.url}>{official.url}</a>
        </p>
      </div>
    </footer>
  )
}
