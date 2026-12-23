import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { T } from '@/components/strings'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = Record<Lang, { motto: string; address: string[]; more: MenuLink[]; notice: string }>

const Links: React.FC<{ label: string; links: MenuLink[]; lang: Lang }> = ({ label, links, lang }) => (
  <nav aria-label={label}>
    <h2>{label}</h2>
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

/** Contact, the same groups as the menu, and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const f = (await getGlobal<FooterData>('footer'))[lang]
  const { items } = (await getGlobal<Nav>('header'))[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p className="motto">{f.motto}</p>
            <Paragraphs lang={lang} text={f.address} />
          </address>
          <Links label={T[lang].pages} lang={lang} links={[...(items.filter((i) => !i.children) as MenuLink[]), ...f.more]} />
          {items
            .filter((i) => i.children)
            .map((i) => (
              <Links key={i.label} label={i.label} lang={lang} links={i.children as MenuLink[]} />
            ))}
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
