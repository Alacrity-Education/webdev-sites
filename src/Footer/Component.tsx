import React from 'react'
import { A, Mail, Phones } from '@/components/ui'
import { getMenu, getSite } from '@/data/site'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import { UI } from '@/i18n'
import type { Lang } from '@/types'

const flat = (item: MenuItem): MenuLink[] =>
  item.children ? item.children.flatMap((c) => ('children' in c ? c.children : [c])) : [item as MenuLink]

/** Contact details, the menu again (one column per group) and the notice. */
export async function Footer({ lang }: { lang: Lang }) {
  const [site, menu, t] = [await getSite(lang), await getMenu(lang), UI[lang]]
  const groups = menu.items.filter((i) => i.children)
  const columns = [
    { label: t.footerMenu, links: [...menu.items.filter((i) => !i.children).flatMap(flat), menu.cta], wide: false },
    ...groups.map((g) => ({ label: g.label, links: flat(g), wide: true })),
    { ...site.more, wide: false },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className={groups.length ? 'footer-grid footer-groups' : 'footer-grid'}>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={site.logo.height} src={site.logo.light} width={site.logo.width} />
            <address>
              {site.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
            <Phones phones={site.phones} />
            <p>
              <Mail address={site.email} />
            </p>
          </div>
          {columns.map((c) => (
            <nav aria-label={c.label} className={c.wide ? 'footer-wide' : undefined} key={c.label}>
              <h2>{c.label}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label + l.href}>
                    <A href={l.href} lang={lang}>
                      {l.label}
                    </A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-note">
          {site.notice}{' '}
          <A href={site.official} lang={lang}>
            {site.officialLabel}
          </A>
        </p>
      </div>
    </footer>
  )
}
