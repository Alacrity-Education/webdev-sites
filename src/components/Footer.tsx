import React from 'react'
import { getCompany, getSite } from '@/data/site'
import { OFFICIAL_URL, tel, tight } from '@/site/strings'
import type { Lang } from '@/types'
import { A } from './Md'

/** Contact details, the menu again, then the notice. */
export async function Footer({ lang }: { lang: Lang }) {
  const [site, c] = await Promise.all([getSite(lang), getCompany()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{c.name}</h2>
            <address>
              {tight(c.street[lang])}
              <br />
              {tight(c.city[lang])}
            </address>
          </div>
          <div>
            <h2>{site.cta.label}</h2>
            <ul>
              <li>
                <a href={tel(c.phone)}>{tight(c.phone)}</a>
              </li>
              <li>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </li>
            </ul>
          </div>
          <nav aria-label={site.ui.pages}>
            <h2>{site.ui.pages}</h2>
            <ul className="footer-pages">
              {[{ label: site.ui.home, href: lang === 'ro' ? '/' : '/en' }, ...site.menu, site.cta].map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {site.notice} <a href={OFFICIAL_URL}>mariarosetti.ro</a>
        </p>
      </div>
    </footer>
  )
}
