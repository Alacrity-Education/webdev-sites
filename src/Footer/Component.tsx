import React from 'react'
import { A, Md } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getFirm, getNav } from '@/data/site'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import { type Lang, T } from '@/i18n'

const Links: React.FC<{ title: string; links: MenuLink[] }> = ({ title, links }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact details, then the same groups as the menu. */
export async function Footer({ lang }: { lang: Lang }) {
  const [{ items, cta }, firm] = await Promise.all([getNav(lang), getFirm()])
  const t = T[lang]
  const groups = items.filter((i) => i.children)
  const single = [...items.filter((i) => i.href), cta] as (MenuItem & MenuLink)[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="stack">
            <h2>{firm.legal}</h2>
            <address>
              <Md>{firm.address.street}</Md>
              <br />
              {firm.address.town}
            </address>
            <Phones lang={lang} numbers={firm.phones} />
            <p>
              <a href={`mailto:${firm.email}`}>{firm.email}</a>
            </p>
          </div>
          {groups.map((g) => (
            <Links key={g.label} links={g.children as MenuLink[]} title={g.label} />
          ))}
          <Links links={[...single, t.other]} title={t.pages} />
        </div>
        <p className="footer-notice">
          {t.notice} <a href={firm.official.url}>{firm.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
