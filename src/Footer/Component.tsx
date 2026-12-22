import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Company, FooterData, Lang, Nav } from '@/types'
import { tel } from '@/utilities/phone'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links = ({ items }: { items: MenuLink[] }) => (
  <ul>
    {items.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Contact, the same groups as the menu, and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [footer, header, c] = await Promise.all([
    getGlobal<Record<Lang, FooterData>>('footer'),
    getGlobal<Record<Lang, Nav>>('header'),
    getGlobal<Company>('company'),
  ])
  const f = footer[lang]
  const { items } = header[lang]
  const group = items.find((i) => i.children) as (MenuItem & { children: MenuLink[] }) | undefined
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>
              {c.name}
              <br />
              {joined(c.street)}
              <br />
              {c.town}
            </p>
            <p>
              {f.phone}: <a href={tel(c.phone)}>{lang === 'ro' ? c.phone : c.phoneAbroad}</a>
              <br />
              <a href={`mailto:${c.emails[0]}`}>{c.emails[0]}</a>
            </p>
          </div>
          <nav aria-label={f.pages}>
            <div>
              <h2>{f.pages}</h2>
              <Links items={items.filter((i) => i.href) as MenuLink[]} />
            </div>
            {group && (
              <div>
                <h2>{group.label}</h2>
                <Links items={group.children} />
              </div>
            )}
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
        </p>
      </div>
    </footer>
  )
}
