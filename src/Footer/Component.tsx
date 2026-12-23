import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action, Contact, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = Record<Lang, { pages: string; official: { label: string; links: Action[] }; notice: string; tel: string; country: string }>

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

/** Contact, the same groups as the menu, the company's own sites and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [all, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  const f = all[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <p>{c.name}</p>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
            {lang === 'en' && <p>{f.country}</p>}
            <p>
              {f.tel} <a href={c.phone.href}>{c.phone.label}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {nav[lang]
            .filter((i) => i.children)
            .map((g) => (
              <Links key={g.label} lang={lang} links={g.children as Action[]} title={g.label} />
            ))}
          <Links lang={lang} links={nav[lang].filter((i) => !i.children) as Action[]} title={f.pages} />
          <Links lang={lang} links={f.official.links} title={f.official.label} />
        </div>
        <p className="footer-notice">
          {f.notice}{' '}
          <A href={OFFICIAL_URL} lang={lang}>
            {OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}
          </A>
        </p>
      </div>
    </footer>
  )
}
