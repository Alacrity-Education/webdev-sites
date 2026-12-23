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
        <div className="footer-row">
          <div>
            <h2>{c.name}</h2>
            <address>
              {tight(c.street)}, {tight(c.city)}
            </address>
            <a className="phone" href={tel(c.phone)}>
              {tight(c.phone)}
            </a>
            {c.emails.map((e) => (
              <a className="phone" href={`mailto:${e}`} key={e}>
                {e}
              </a>
            ))}
          </div>
          <nav aria-label="Meniu din subsol">
            <ul>
              {[...(items as MenuLink[]), cta, { label: 'Facebook', href: c.facebook }].map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {notice} <a href={OFFICIAL_URL}>centralbusinessplaza.ro</a>
        </p>
      </div>
    </footer>
  )
}
