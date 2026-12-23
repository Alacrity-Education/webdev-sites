import React from 'react'
import { Logo } from '@/components/Logo'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Action, Contact, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const TEXT = {
  ro: {
    pages: 'Pagini',
    mobile: 'Mobil',
    phone: 'Tel./fax',
    external: '(pe alt site)',
    notice: 'Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial:',
  },
  en: {
    pages: 'Pages',
    mobile: 'Mobile',
    phone: 'Phone/fax',
    external: '(external site)',
    notice: 'Redesign proposal made by Alacrity. Unofficial site; the official site:',
  },
}

const Links: React.FC<{ title: string; links: Action[]; wide?: boolean }> = ({ title, links, wide }) => (
  <nav aria-label={title} className={wide ? 'wide' : undefined}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href + l.label}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the same groups as the menu, and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [nav, c] = await Promise.all([getGlobal<Nav>(lang === 'en' ? 'header-en' : 'header'), getGlobal<Contact>('contact')])
  const t = TEXT[lang]
  const groups = nav.items.filter((i) => i.children)
  const single = nav.items.filter((i) => !i.children) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            {c.address.map((l) => (
              <p key={l}>{lang === 'en' ? l.replace('județul Ilfov', 'Ilfov county, Romania') : l}</p>
            ))}
            <p>
              {t.mobile} <a href={c.mobile.href}>{c.mobile.label}</a>
            </p>
            <p>
              {t.phone} <a href={c.phone.href}>{c.phone.label}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          <Links links={single} title={t.pages} />
          {groups.map((g) => (
            <Links key={g.label} links={g.children as MenuLink[]} title={g.label} wide />
          ))}
        </div>
        <p className="footer-notice">
          {t.notice}{' '}
          <A href={OFFICIAL_URL} note={t.external}>
            {OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}
          </A>
        </p>
      </div>
    </footer>
  )
}
