import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Contact, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = Record<Lang, { pages: string; notice: string }>

const Column: React.FC<{ title: string; links: MenuLink[] }> = ({ title, links }) => (
  <div>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </div>
)

/** Contact, the same groups as the menu and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [all, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Record<Lang, Nav>>('header'), getGlobal<Contact>('contact')])
  const f = all[lang]
  const items: MenuItem[] = nav[lang].items
  const plain = items.filter((i) => i.href) as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <span className="tab">
              <Logo />
            </span>
            <p className="legal">{c.legal}</p>
            {c.address[lang].map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            <p>
              <a href={c.phone[lang].href}>{c.phone[lang].label}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          <nav aria-label={f.pages}>
            {items.map((i) => i.children && <Column key={i.label} links={i.children as MenuLink[]} title={i.label} />)}
            <Column links={plain} title={f.pages} />
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
