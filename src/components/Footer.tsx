import React from 'react'
import { getCompany, getNav } from '@/data/site'
import { OFFICIAL_URL, tel } from '@/site/config'
import type { MenuLink } from './SiteMenu'

export async function Footer() {
  const [nav, c] = await Promise.all([getNav(), getCompany()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>Showroom</h2>
            <address>
              {c.showroom.street}
              <br />
              {c.showroom.city}
            </address>
          </div>
          <div>
            <h2>Telefon și e-mail</h2>
            <ul>
              <li>
                <a href={tel(c.phone)}>{c.phone}</a>
              </li>
              <li>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </li>
            </ul>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {[...(nav.items as MenuLink[]), nav.cta].map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {nav.notice} <a href={OFFICIAL_URL}>caucci.ro</a>
        </p>
      </div>
    </footer>
  )
}
