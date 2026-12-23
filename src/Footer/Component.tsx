import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = Record<Lang, { name: string; address: string[]; pages: string; trademarks: string; notice: string }>

const Links: React.FC<{ label: string; links: MenuLink[] }> = ({ label, links }) => (
  <nav aria-label={label}>
    <h2>{label}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the same groups as the menu, and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [footer, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const f = footer[lang]
  const { items } = nav[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <strong className="wordmark">{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <Links label={f.pages} links={items.filter((i) => !i.children) as MenuLink[]} />
          {items
            .filter((i) => i.children)
            .map((i) => (
              <Links key={i.label} label={i.label} links={i.children as MenuLink[]} />
            ))}
        </div>
        <div className="footer-notice">
          <p>{f.trademarks}</p>
          <p>
            {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
          </p>
        </div>
      </div>
    </footer>
  )
}
