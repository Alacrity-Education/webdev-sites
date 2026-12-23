import React from 'react'
import { getCompany, getHeader } from '@/data/site'
import { OFFICIAL_URL, tel, tight } from '@/site/strings'
import { Logo } from './Logo'
import { A } from './Md'
import type { MenuLink } from './SiteMenu'

/** Address, direct numbers and the menu again, then the notice. */
export async function Footer() {
  const [{ items, cta, notice }, c] = await Promise.all([getHeader(), getCompany()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo dark="#fff" />
            <h2>{c.name}</h2>
            <p>{c.motto}</p>
            <address>
              {tight(c.street)}
              <br />
              {tight(c.city)}
            </address>
            <p>
              <a href={tel(c.phone)}>{tight(c.phone)}</a>
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </div>
          <div>
            <h2>Telefoane directe</h2>
            <ul>
              {c.lines.map((l) => (
                <li key={l.id}>
                  {l.label}
                  <br />
                  <a href={tel(l.phone)}>{tight(l.phone)}</a>
                </li>
              ))}
            </ul>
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
          {notice} <a href={OFFICIAL_URL}>prodcomplex.ro</a>
        </p>
      </div>
    </footer>
  )
}
