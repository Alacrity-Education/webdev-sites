import React from 'react'
import { getCompany, getHeader } from '@/data/site'
import { OFFICIAL_URL, shown, T, tel, tight } from '@/site/strings'
import type { Lang } from '@/types'
import { A } from './Md'
import type { MenuGroup, MenuLink } from './SiteMenu'

/** Contact details, the menu's groups again, then the notice. */
export async function Footer({ lang = 'ro' }: { lang?: Lang }) {
  const [{ items, cta, other, notice }, c] = await Promise.all([getHeader(lang), getCompany()])
  const t = T[lang]
  const flat = (l: MenuLink | MenuGroup) => ('children' in l ? l.children : [l])
  const single = items.filter((i) => !i.children) as MenuLink[]
  const groups = [
    ...items.filter((i) => i.children).map((g) => ({ label: g.label, links: g.children!.flatMap(flat) })),
    { label: t.pages, links: [{ label: lang === 'es' ? 'Inicio' : 'Acasă', href: lang === 'es' ? '/es' : '/' }, ...single, cta, other] },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{c.name}</h2>
            <address>
              {tight(c.street)}
              <br />
              {tight(c.city)}
            </address>
            <p>
              <a className="phone" href={tel(c.phone)}>
                {tight(shown(c.phone, lang))}
              </a>
              <a className="phone" href={`mailto:${c.email}`}>
                {c.email}
              </a>
            </p>
          </div>
          {groups.map((g) => (
            <nav aria-label={g.label} className={g.links.length > 7 ? 'footer-long' : undefined} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {notice} <a href={OFFICIAL_URL}>nervia.ro</a>
        </p>
      </div>
    </footer>
  )
}
