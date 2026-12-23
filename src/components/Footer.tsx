import React from 'react'
import { getCompany, getHeader } from '@/data/site'
import { OFFICIAL_URL, tel, tight } from '@/site/strings'
import { A } from './Md'
import type { MenuLink } from './SiteMenu'

/** Contact details, the menu again, then the notice. */
export async function Footer() {
  const [{ items, cta, notice }, c] = await Promise.all([getHeader(), getCompany()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{c.name}</h2>
            <address>
              {c.building}
              <br />
              {tight(c.street)}
              <br />
              {tight(c.city)}
            </address>
          </div>
          <div>
            <h2>Telefon și e-mail</h2>
            <ul>
              {c.phones.map((p) => (
                <li key={p}>
                  <a href={tel(p)}>{tight(p)}</a>
                </li>
              ))}
              <li>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </li>
            </ul>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {([...items, cta] as MenuLink[]).map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {notice} <a href={OFFICIAL_URL}>highstreet.ro</a>
        </p>
      </div>
    </footer>
  )
}
