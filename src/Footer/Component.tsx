import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Lang } from '@/types'
import { T } from '@/utilities/labels'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** The same groups as the menu: each dropdown as its own list, single pages together. */
export async function Footer({ lang }: { lang: Lang }) {
  const [nav, c] = await Promise.all([getGlobal<Nav>('header'), getCompany(lang)])
  const t = T[lang]
  const items = nav[lang]
  const single = items.filter((i) => !i.children) as MenuLink[]
  const groups = items.filter((i) => i.children) as (MenuItem & { children: MenuLink[] })[]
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
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p>
              <strong>{c.name}</strong>
              <br />
              {c.street}
              <br />
              {c.town}
              <br />
              {c.county}
            </p>
            <p>
              <a href={`tel:${c.tel}`}>{c.phone}</a>
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>
              {c.hours}
              <br />
              {t.phoneFirst}
            </p>
          </address>
          <nav aria-label={t.firm}>
            <h2>{t.firm}</h2>
            {list(single)}
          </nav>
          {groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              {list(g.children)}
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {t.officialNotice}{' '}
          <A href={OFFICIAL_URL} lang={lang}>
            reacto.ro
          </A>
        </p>
      </div>
    </footer>
  )
}
