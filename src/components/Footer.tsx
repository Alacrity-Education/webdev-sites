import React from 'react'
import { getCompany, getNav } from '@/data/site'
import { homeOf, OFFICIAL_URL, shown, T, tel } from '@/site/strings'
import type { Lang } from '@/types'
import { A } from './Md'
import type { MenuLink } from './SiteMenu'

/** The same groups as the menu, then the company, the contact details and the legal pages. */
export async function Footer({ lang }: { lang: Lang }) {
  const [nav, c] = await Promise.all([getNav(lang), getCompany()])
  const t = T[lang]
  const single = nav.items.filter((i) => !i.children) as MenuLink[]
  const columns = [
    { title: 'Modarom', links: [{ label: t.home, href: homeOf(lang) }, ...single, nav.cta] },
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
    { title: t.legal, links: nav.legal },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-contact">
            <h2>{c.name}</h2>
            <address>
              <span className="line">{c.street[lang]}</span>
              <span className="line">{c.city[lang]}</span>
            </address>
            {c.phones.map((p) => (
              <a className="phone" href={tel(p)} key={p}>
                {shown(p, lang)}
              </a>
            ))}
            <a className="phone" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </div>
          {columns.map((col) => (
            <nav aria-label={col.title} key={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href} lang={lang}>
                      {l.label}
                    </A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {nav.notice} <a href={OFFICIAL_URL}>www.modarom.ro</a>
        </p>
      </div>
    </footer>
  )
}
