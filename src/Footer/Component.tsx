import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { T } from '@/i18n'
import type { Action, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { official: { label: string; links: Action[] }; notice: string }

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

/** Contact, the same groups as the menu, the official site's own pages and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>(`footer-${lang}`), getGlobal<Nav>(`header-${lang}`), getContact()])
  const groups = nav.items.filter((i) => i.children)
  const single = nav.items.filter((i) => !i.children) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p>{t.workplace}:</p>
            {c.address.map((l) => (
              <p key={l}>{l}</p>
            ))}
            <p className="footer-direct">
              {t.phone} <a href={c.phone.href}>{c.phone.label}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {groups.map((g) => (
            <Links key={g.label} lang={lang} links={g.children as MenuLink[]} title={g.label} />
          ))}
          <Links lang={lang} links={single} title={t.pages} />
          <Links lang={lang} links={f.official.links} title={f.official.label} />
        </div>
        <p className="footer-notice">
          {f.notice}{' '}
          <A href={OFFICIAL_URL} lang={lang}>
            nokiplast.ro
          </A>
        </p>
      </div>
    </footer>
  )
}
