import Link from 'next/link'
import React from 'react'
import { getClinic, getGlobal, getNav } from '@/data/site'
import type { Action } from '@/types'
import { tel } from '@/utilities/phone'

const List: React.FC<{ links: Action[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <Link href={l.href}>{l.label}</Link>
      </li>
    ))}
  </ul>
)

export async function Footer() {
  const [f, nav, { name, kind, fullName, address, contact, official }] = await Promise.all([getGlobal<{ notice: string }>('footer'), getNav(), getClinic()])
  const plain = nav.items.filter((i) => i.href) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <img alt={name} className="footer-logo" height="1644" loading="lazy" src="/logo-alb.svg" width="4898" />
            <address>
              <span className="line">
                {kind}, {fullName}
              </span>
              {address.lines.map((l) => (
                <span className="line" key={l}>
                  {l.replace('nr. ', 'nr. ')}
                </span>
              ))}
            </address>
            <a className="phone" href={tel(contact.onCall)}>
              Telefon de gardă {contact.onCall}
            </a>
            <a className="phone" href={tel(contact.office)}>
              Birouri {contact.office}
            </a>
            <a className="phone" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <List links={plain} />
          </nav>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={g.label} className="footer-group" key={g.label}>
                <h2>{g.label}</h2>
                <List links={g.children as Action[]} />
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
