import React from 'react'
import { getCompany, getHeader } from '@/data/site'
import { OFFICIAL_URL, tel, tight } from '@/site/strings'
import { Arcs } from './Arcs'
import { A } from './Md'
import type { MenuLink } from './SiteMenu'

/** Company data and the menu again, then the notice. */
export async function Footer() {
  const [{ items, cta, notice }, c] = await Promise.all([getHeader(), getCompany()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-name">
            <Arcs />
            <div>
              <h2>{c.name}</h2>
              <p>{c.register}</p>
              <p>CIF {tight(c.taxId)}</p>
            </div>
          </div>
          <div>
            <h2>Contact</h2>
            <p>
              <a href={tel(c.phone)}>{tight(c.phone)}</a>
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <address>
              {tight(c.street)}, {c.city}
            </address>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {[...(items as MenuLink[]), cta].map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {notice} <a href={OFFICIAL_URL}>sunterminal.ro</a>
        </p>
      </div>
    </footer>
  )
}
