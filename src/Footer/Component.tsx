import React from 'react'
import { Address, Phone } from '@/blocks/Contact'
import { Brand } from '@/components/Brand'
import { A } from '@/components/Md'
import type { MenuLink } from '@/Header/SiteMenu'
import { getClinic, getFooter, getNav } from '@/data/site'

/** Contact details, then the same groups as the menu. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getFooter(), getNav(), getClinic()])
  const columns = [
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
    { title: 'Clinica', links: [{ label: 'Prima pagină', href: '/' }, ...(nav.items.filter((i) => !i.children) as MenuLink[])] },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-clinic">
            <Brand kind={c.kind} name={c.name} />
            <p>
              {c.legalName}
              <Address lines={c.address} />
            </p>
            <p>
              <Phone>{c.contact.phone}</Phone>
              <Phone>{c.contact.mobile}</Phone>
              <a className="phone" href={`mailto:${c.contact.email}`}>
                {c.contact.email}
              </a>
            </p>
          </div>
          {columns.map((g) => (
            <nav aria-label={g.title} key={g.title}>
              <h2>{g.title}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <a href={c.official.url}>{c.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
