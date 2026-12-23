import React from 'react'
import { A } from '@/components/Link'
import { getCompany, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { UI } from '@/i18n'
import type { Lang, Text } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Address and phone, the menu with its groups, and the notice of an unofficial site. */
export async function Footer({ lang }: { lang: Lang }) {
  const [nav, f, c] = await Promise.all([
    getGlobal<Nav>('header'),
    getGlobal<{ notice: Text }>('footer'),
    getCompany(),
  ])
  const t = UI[lang]
  const list = (links: MenuLink[]) => (
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href} lang={lang}>
            {l.label}
          </A>
        </li>
      ))}
    </ul>
  )
  const groups = nav[lang].filter((i) => i.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{c.legalName}</h2>
            <p>
              {c.address[lang].map((l) => (
                <React.Fragment key={l}>
                  {l}
                  <br />
                </React.Fragment>
              ))}
              <a className="nowrap" href={`tel:${c.phoneHref}`}>
                {c.phone}
              </a>
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </div>
          {groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              {list(g.children as MenuLink[])}
            </nav>
          ))}
          <nav aria-label={t.pages}>
            <h2>{t.pages}</h2>
            {list(nav[lang].filter((i) => !i.children) as MenuLink[])}
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice[lang]}{' '}
          <A href={OFFICIAL_URL} lang={lang}>
            ebconsult.ro
          </A>
        </p>
      </div>
    </footer>
  )
}
