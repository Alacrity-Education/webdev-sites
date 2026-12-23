import React from 'react'
import { Address } from '@/blocks/Contact'
import { A } from '@/components/Md'
import { getGlobal, getNav, getShop } from '@/data/site'
import { tel } from '@/utilities/phone'

export async function Footer() {
  const [f, nav, { fullName, address, contact, official, facebook }] = await Promise.all([getGlobal<{ notice: string }>('footer'), getNav(), getShop()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <img alt={fullName} className="footer-logo" height="189" loading="lazy" src="/logo-light.svg" width="367" />
          <div>
            <h2>Date de contact</h2>
            <Address lines={address.lines} />
            <p>{address.hint}</p>
            {[contact.phone, contact.landline].map((p) => (
              <a className="phone" href={tel(p)} key={p}>
                {p}
              </a>
            ))}
            <a className="phone" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>
          <nav aria-label="Navigare">
            <h2>Navigare</h2>
            <ul>
              {nav.items.map((l) => (
                <li key={l.href}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
              <li>
                <A href={facebook}>Facebook</A>
              </li>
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
