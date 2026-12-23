import React from 'react'
import { getCompany, getHeader } from '@/data/site'
import { OFFICIAL_URL, SITE_NAME, T, tel, tight, type Lang } from '@/site/strings'
import { A } from './Md'
import type { MenuLink } from './SiteMenu'

/** How to ask for an offer, the menu again, then the notice. */
export async function Footer({ lang }: { lang: Lang }) {
  const [{ items, cta, notice }, c] = await Promise.all([getHeader(lang), getCompany(lang)])
  const t = T[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <h2>{t.offer}</h2>
            <p className="footer-ways">
              <a className="phone" href={tel(c.phones[0]!)}>
                {tight(c.phones[0]!)}
              </a>
              <a className="phone" href={tel(c.mobile)}>
                {tight(c.mobile)}
              </a>
              <a className="phone" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
          </div>
          <div>
            <h2>{t.address}</h2>
            <address>
              {SITE_NAME}
              <br />
              {tight(c.street)}
              <br />
              {tight(c.city)}
            </address>
          </div>
          <nav aria-label={t.pages}>
            <h2>{t.pages}</h2>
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
          {c.name}
          <br />
          {notice} <a href={OFFICIAL_URL[lang]}>archonto-casa.ro</a>
        </p>
      </div>
    </footer>
  )
}
