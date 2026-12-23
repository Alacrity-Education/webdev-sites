import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A, Gap } from '@/components/Md'
import { getCompany, getGlobal, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'

/** Contact details, the pages, and the forms on the official site. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string; official: { title: string; links: MenuLink[] } }>('footer'), getNav(), getCompany()])
  const columns = [{ title: 'Pagini', links: nav.items as MenuLink[] }, f.official]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-company">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={c.logo.height} loading="lazy" src={c.logo.src} width={c.logo.width} />
            <p>
              {c.legalName}
              <span className="line">
                {c.kind}, {c.area}
              </span>
            </p>
            <p>
              {c.contact.phones.map((p) => (
                <a className="phone" href={tel(p)} key={p}>
                  {p}
                </a>
              ))}
            </p>
            <p>
              Adresă: <Gap>{c.missing[0]!.text}</Gap>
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
