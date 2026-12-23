import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'
import { STRINGS } from '@/utilities/strings'

/** Contact, the same pages as the menu, the company's registration and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [navs, c] = await Promise.all([getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  const nav = navs[lang]
  const s = STRINGS[lang]
  // The menu's single pages under one heading, with the page linked only from here, then its own group.
  const groups = [
    { label: s.pages, links: [...nav.items.filter((i) => !i.children), ...nav.more] as MenuLink[] },
    ...nav.items.filter((i) => i.children).map((i) => ({ label: i.label, links: i.children as MenuLink[] })),
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>{c.legal.map((l) => <span key={l}>{l}</span>)}</p>
          </div>
          <address>
            <h2>{s.contact}</h2>
            <p>{c.address[lang].map((l) => <span key={l}>{joined(l)}</span>)}</p>
            <p>
              <span>
                <a href={c.phone.href}>{c.phone[lang]}</a>
              </span>
              <span>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </span>
            </p>
          </address>
          <nav aria-label={s.pages}>
            {groups.map((g) => (
              <div key={g.label}>
                <h2>{g.label}</h2>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="footer-notice">
          {s.notice} <A href={OFFICIAL_URL[lang]}>{OFFICIAL_URL[lang].replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
