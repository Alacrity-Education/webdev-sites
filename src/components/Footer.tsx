import React from 'react'
import { getCompany, getHeader } from '@/data/site'
import { OFFICIAL_URL, tel, tight } from '@/site/strings'
import { A } from './Md'
import type { MenuLink } from './SiteMenu'

/** Contact details, every page of the site, then the notice. */
export async function Footer() {
  const [{ items, cta, notice }, c] = await Promise.all([getHeader(), getCompany()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{c.name}</h2>
            <address>
              {tight(c.street)}, {tight(c.city)}
            </address>
            <p>
              Telefon <a href={tel(c.phone)}>{tight(c.phone)}</a>
            </p>
            <p>
              Mobil <a href={tel(c.mobile)}>{tight(c.mobile)}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </div>
          <nav aria-label="Harta site">
            <h2>Harta site</h2>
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
          {notice} <a href={OFFICIAL_URL}>palcominternational.ro</a>
        </p>
      </div>
    </footer>
  )
}
