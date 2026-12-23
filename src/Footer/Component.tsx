import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import { word } from '@/i18n'
import type { Contact, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same groups as the menu, and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string; extra: MenuLink[] }>(`footer-${lang}`), getGlobal<Nav>(`header-${lang}`), getGlobal<Contact>('contact')])
  const list = (label: string, links: MenuLink[]) => (
    <nav aria-label={label} key={label}>
      <h2>{label}</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <A href={l.href}>{joined(l.label)}</A>
          </li>
        ))}
      </ul>
    </nav>
  )
  const groups = nav.items.flatMap((i) => (i.children ?? []) as MenuGroup[])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <address>
          <Logo />
          <p>
            <span>{c.legal}</span>, <span>{c.city[lang]}</span>
          </p>
          <p>
            {c.phones.map((p) => (
              <a href={p.href} key={p.href}>
                {p.value[lang]}
              </a>
            ))}
            {c.emails.map((e) => (
              <a href={`mailto:${e}`} key={e}>
                {e}
              </a>
            ))}
          </p>
        </address>
        <div className="footer-grid">
          {list(word(lang, 'pages'), nav.items.filter((i): i is MenuLink => !!i.href))}
          {groups.slice(1).map((g) => list(g.label, g.children))}
          {list(word(lang, 'links'), [...groups[0]!.children, ...f.extra])}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
