import React from 'react'
import { A } from '@/components/Md'
import { Address } from '@/components/Place'
import { getClinic, getGlobal, getNav } from '@/data/site'
import type { MenuLink } from '@/Header/SiteMenu'
import { tel } from '@/utilities/phone'

const List: React.FC<{ title: string; links: MenuLink[] }> = ({ title, links }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Repeats the menu: its plain links under "Pagini", then each dropdown under its own name. */
export async function Footer() {
  const [f, nav, { name, kind, address, contact, official }] = await Promise.all([getGlobal<{ notice: string }>('footer'), getNav(), getClinic()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{name}</h2>
            <p>{kind}</p>
            <Address address={address} />
            <p>{address.landmark}</p>
          </div>
          <div>
            <h2>Programări</h2>
            {[contact.phone, contact.mobile].map((n) => (
              <a className="phone" href={tel(n)} key={n}>
                {n}
              </a>
            ))}
            <a className="phone" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>
          <List links={nav.items.filter((i) => i.href) as MenuLink[]} title="Pagini" />
          {nav.items.map((i) => i.children && <List key={i.label} links={i.children as MenuLink[]} title={i.label} />)}
        </div>
        <p className="footer-notice">
          {f.notice} <a href={official.url}>{official.label}</a>
        </p>
      </div>
    </footer>
  )
}
