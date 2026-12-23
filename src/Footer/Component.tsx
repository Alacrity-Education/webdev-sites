import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getFooter, getNav, getPharmacy } from '@/data/site'
import { tel } from '@/utilities/phone'

/** Contact details, then the same groups as the menu. */
export async function Footer() {
  const [f, nav, p] = await Promise.all([getFooter(), getNav(), getPharmacy()])
  const single = nav.items.filter((i) => !i.children) as MenuLink[]
  const columns = [
    { title: p.name, links: [{ label: 'Prima pagină', href: '/' }, ...single] },
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-contact stack">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={p.logo.height} loading="lazy" src={p.logo.light} width={p.logo.width} />
            <address>
              {p.legalName}
              {p.address.map((l) => (
                <span className="line" key={l}>
                  {l}
                </span>
              ))}
            </address>
            <p>
              {p.phones.map((n) => (
                <a className="phone" href={tel(n)} key={n}>
                  {n}
                </a>
              ))}
              <a className="phone" href={`mailto:${p.email}`}>
                {p.email}
              </a>
            </p>
          </div>
          <div className="footer-groups">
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
        </div>
        <p className="footer-notice">
          {f.notice} <a href={p.official.url}>{p.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
