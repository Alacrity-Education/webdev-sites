import React from 'react'
import { A } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getFirm, getGlobal, getNav } from '@/data/site'
import { type Lang, T } from '@/i18n'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'

type Group = { label: string; href?: string; links: MenuLink[] }

/** The groups of the menu; a group with headings of its own becomes one list for each heading. */
const groups = (item: MenuItem): Group[] => {
  const own = (item.children ?? []).flatMap((c) => ('children' in c ? [] : [c]))
  const inner = (item.children ?? []).flatMap((c) => ('children' in c ? [{ label: c.label, links: c.children }] : []))
  return inner.length ? inner : [{ label: item.label, href: item.href, links: own }]
}

/** Contact details, then the same groups as the menu. */
export async function Footer({ lang }: { lang: Lang }) {
  const [notice, { items }, firm] = await Promise.all([getGlobal<Record<Lang, string>>('footer'), getNav(lang), getFirm()])
  const t = T[lang]
  const { street, town } = firm.address[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-contact">
          <div>
            <p className="footer-name">{firm.legal}</p>
            <address>
              {street}, {town}
            </address>
          </div>
          <Phones lang={lang} short />
          <p>
            <a href={`mailto:${firm.email}`}>{firm.email}</a>
          </p>
        </div>
        <nav aria-label={t.pages} className="footer-nav">
          {items.flatMap(groups).map((item) => (
            <div key={item.label}>
              <h2>{item.href ? <a href={item.href}>{item.label}</a> : item.label}</h2>
              <ul>
                {item.links.map((l) => (
                  <li key={l.label + l.href}>
                    <A href={l.href} lang={lang}>
                      {l.label}
                    </A>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <p className="footer-notice">
          {notice[lang]} <a href={firm.official.url}>{firm.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
