import React from 'react'
import { A } from '@/components/Md'
import { Address, Phones } from '@/components/Place'
import { WeekHours } from '@/components/WeekHours'
import { getClinic, getGlobal, getNav } from '@/data/site'
import type { Action } from '@/types'

type FooterData = { notice: string; legal: { title: string; links: Action[] } }

const Links: React.FC<{ links: Action[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

export async function Footer() {
  const [f, nav, { fullName, address, contact, official, hours }] = await Promise.all([getGlobal<FooterData>('footer'), getNav(), getClinic()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{fullName}</h2>
            <Address address={address} />
            <Phones contact={contact} />
            <a className="phone" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>
          <div>
            <h2>Program</h2>
            <WeekHours hours={hours} />
            <p>Sunați înainte de a veni.</p>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <Links links={nav.items as Action[]} />
          </nav>
          <nav aria-label={f.legal.title}>
            <h2>{f.legal.title}</h2>
            <Links links={f.legal.links} />
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <a href={official.url}>{official.label}</a>
        </p>
      </div>
    </footer>
  )
}
