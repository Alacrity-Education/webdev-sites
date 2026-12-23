import React from 'react'
import { getCompany, getHeader } from '@/data/site'
import { OFFICIAL_URL, tel, tight } from '@/site/strings'
import { A } from './Md'
import type { MenuLink } from './SiteMenu'

/** Contact details, the menu again, then the notice. */
export async function Footer() {
  const [{ items, cta, notice, more }, c] = await Promise.all([getHeader(), getCompany()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{c.name}</h2>
            <address>
              {tight(c.street)}
              <br />
              {tight(c.city)}
            </address>
            {c.phones.map((p) => (
              <a className="phone" href={tel(p)} key={p}>
                {tight(p)}
              </a>
            ))}
          </div>
          <nav aria-label="Subsol">
            <ul>
              {[...(items as MenuLink[]), cta, ...more].map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {notice} <a href={OFFICIAL_URL}>indus.ro</a>
        </p>
      </div>
    </footer>
  )
}
