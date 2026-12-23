import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getCompany, getGlobal, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'

/** Contact details, then the same groups as the menu. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getNav(), getCompany()])
  const single = nav.items.filter((i) => !i.children) as MenuLink[]
  const columns = [
    { title: 'Pagini', links: [{ label: 'Prima pagină', href: '/' }, ...single] },
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-company">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={c.logo.height} loading="lazy" src={c.logo.src} width={c.logo.width} />
            <p>
              {c.legalName}
              <span className="line">{c.city}</span>
            </p>
            <p>
              <a className="phone" href={tel(c.contact.phone)}>
                {c.contact.phone}
              </a>
              {c.contact.emails.map((e) => (
                <a className="phone" href={`mailto:${e}`} key={e}>
                  {e}
                </a>
              ))}
            </p>
          </div>
          <div className="footer-groups">
            {columns.map((x) => (
              <nav aria-label={x.title} key={x.title}>
                <h2>{x.title}</h2>
                <ul>
                  {x.links.map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <p className="urgent">
          În caz de urgență, sunați la <a href="tel:112">112</a>.
        </p>
        <p className="footer-notice">
          {f.notice} <a href={c.official.url}>{c.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
