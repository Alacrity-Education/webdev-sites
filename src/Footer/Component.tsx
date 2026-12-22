import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { getFooter, getNav } from '@/data/site'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const isGroup = (i: MenuItem) => Boolean(i.children?.length)

/** Contact details, then the menu again: single pages together, each group under its own name. */
export async function Footer({ lang }: { lang: Lang }) {
  const [f, nav] = await Promise.all([getFooter(lang), getNav(lang)])
  const columns = [
    ...nav.items.filter(isGroup).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
    { title: f.pages, links: [...nav.items.filter((i) => !isGroup(i)), nav.other] as MenuLink[] },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          {columns.map((c) => (
            <nav aria-label={c.title} key={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <a href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https:\/\/|\/$/g, '')}</a>
        </p>
      </div>
    </footer>
  )
}
