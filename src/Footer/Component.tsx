import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { T } from '@/i18n'
import type { Contact, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the same groups as the menu and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [nav, extra, c] = await Promise.all([getGlobal<Nav>('header'), getGlobal<Record<Lang, MenuLink[]>>('footer'), getGlobal<Contact>('contact')])
  const t = T[lang]
  const groups = [
    ...nav[lang].filter((i) => i.children).map((i) => ({ label: i.label, links: i.children as MenuLink[] })),
    { label: t.pages, links: [...(nav[lang].filter((i) => !i.children) as MenuLink[]), ...extra[lang]] },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo full />
            <p>
              <span>{c.name}</span>
              {c.address[lang].map((l) => (
                <span key={l}>{l}</span>
              ))}
            </p>
            <p>
              <span>
                <a href={c.tel}>{c.phone[lang]}</a>
              </span>
              <span>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </span>
            </p>
          </address>
          <nav aria-label={t.pages}>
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
          {t.notice} <A href={OFFICIAL_URL}>cusco-ltd.com</A>
        </p>
      </div>
    </footer>
  )
}
