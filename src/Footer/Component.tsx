import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { T } from '@/i18n'
import type { Action, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ title: string; links: Action[]; lang: Lang }> = ({ title, links, lang }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href} lang={lang}>
            {l.label}
          </A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the same groups as the menu and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [{ notice }, nav, c] = await Promise.all([getGlobal<{ notice: Record<Lang, string> }>('footer'), getGlobal<Nav>(`header-${lang}`), getContact()])
  const groups = nav.items.filter((i) => i.children)
  const single = nav.items.filter((i) => !i.children) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>
              <strong>{c.name}</strong>
            </p>
            {c.address[lang].map((l) => (
              <p key={l}>{l}</p>
            ))}
            <p className="footer-direct">
              {c.phones.map((p) => (
                <a href={p.href} key={p.href}>
                  {p.label}
                </a>
              ))}
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p className="dated">{t.dated}</p>
          </address>
          <Links lang={lang} links={single} title={t.pages} />
          {groups.map((g) => (
            <Links key={g.label} lang={lang} links={g.children as MenuLink[]} title={g.label} />
          ))}
        </div>
        <p className="footer-notice">
          {notice[lang]}{' '}
          <A href={OFFICIAL_URL} lang={lang}>
            karpat-fa.ro
          </A>
        </p>
      </div>
    </footer>
  )
}
