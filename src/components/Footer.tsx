import React from 'react'
import { getCompany, getHeader } from '@/data/site'
import { tel, tight } from '@/site/strings'
import { A } from './Md'
import type { MenuLink } from './SiteMenu'

/** Contact details, the menu again, then the notice. The official address is plain text on purpose. */
export async function Footer() {
  const [{ items, cta, notice, official }, c] = await Promise.all([getHeader(), getCompany()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{c.brand}</h2>
            <p>{c.slogan}</p>
          </div>
          <div>
            <h2>Contact</h2>
            <a className="phone" href={tel(c.phone)}>
              {tight(c.phone)}
            </a>
            <a className="phone" href={`mailto:${c.email}`}>
              {c.email}
            </a>
            <address>
              Adresa proiectului: {tight(c.street)},
              <br />
              {c.city}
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
          {notice} {official}
        </p>
      </div>
    </footer>
  )
}
