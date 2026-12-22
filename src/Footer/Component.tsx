import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { t } from '@/strings'
import type { Lang } from '@/types'
import { OFFICIAL_URL, tel } from '@/utilities/siteMetadata'

type FooterData = Record<Lang, { links: MenuLink[]; note: string; notice: string }>

/** The same groups as the menu, then the company. */
export async function Footer({ lang }: { lang: Lang }) {
  const [footer, header, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getCompany()])
  const f = footer[lang]
  const nav = header[lang]
  const columns = [
    { title: 'Tibsil', links: [...(nav.items.filter((i) => !i.children) as MenuLink[]), nav.cta] },
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          {columns.map((col) => (
            <nav aria-label={col.title} className={col.links.length > 8 ? 'footer-long' : undefined} key={col.title}>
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
          <div>
            <h2>{t(lang).company}</h2>
            <address>
              <span className="line">{c.name[lang]}</span>
              {c.address[lang].map((l) => (
                <span className="line" key={l}>
                  {l}
                </span>
              ))}
            </address>
            <p>
              <a className="phone" href={tel(c.phone)}>
                {c.phone}
              </a>
              <a className="phone" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
            <ul>
              {f.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href} lang={lang}>
                    {l.label}
                  </A>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-notice">
          <p>{f.note}</p>
          <p>
            {f.notice} <a href={OFFICIAL_URL[lang]}>www.tibsil.ro</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
