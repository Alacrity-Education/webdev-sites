import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getGlobal, getNav, getSite } from '@/data/site'
import { tel } from '@/utilities/phone'

/** Contact details, then the same groups as the menu. */
export async function Footer() {
  const [{ notice }, nav, site] = await Promise.all([getGlobal<{ notice: string }>('footer'), getNav(), getSite()])
  const { contact } = site
  const columns = [
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
    { title: 'Clinica', links: [{ label: 'Acasă', href: '/' }, ...(nav.items.filter((i) => !i.children) as MenuLink[])] },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={site.logo.height} loading="lazy" src={site.logo.light} width={site.logo.width} />
          <div>
            <h2>Programări și contact</h2>
            <p>
              <a className="phone" href={tel(contact.phone)}>
                {contact.phone}
              </a>
              <a className="phone" href={tel(contact.mobile)}>
                {contact.mobile}
              </a>
            </p>
            <address>
              {contact.address}
              <span className="line">{contact.addressMore}</span>
            </address>
            <p>
              {contact.days}, <span className="nowrap">{contact.hours}</span>
              <span className="line">Sunați înainte de a veni.</span>
            </p>
          </div>
          {columns.map((c) => (
            <nav aria-label={c.title} key={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {notice} <a href={site.official.url}>{site.official.label}</a>
          <span className="line">{site.legalName}</span>
        </p>
      </div>
    </footer>
  )
}
