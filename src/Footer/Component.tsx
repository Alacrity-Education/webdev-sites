import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { Phones } from '@/components/Phone'
import { getFirm, getGlobal, getNav } from '@/data/site'

/** The menu's groups again, then the items that stand alone. */
export async function Footer() {
  const [{ notice }, { items }, firm] = await Promise.all([getGlobal<{ notice: string }>('footer'), getNav(), getFirm()])
  const single = items.filter((i) => i.href) as MenuLink[]
  const columns = [...items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })), { title: 'Alte pagini', links: single }]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-firm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={firm.legalName} height={60} src="/logo-alb.svg" width={252} />
            <p className="footer-phones">
              <Phones contact={firm.contact} />
            </p>
            <address>
              {firm.address.map((l) => (
                <span className="line" key={l}>
                  {l}
                </span>
              ))}
            </address>
            <p>
              <a href={`mailto:${firm.contact.email}`}>{firm.contact.email}</a>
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
          {notice} <a href={firm.official.url}>{firm.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
