import React from 'react'
import { Mark } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; tagline: string; address: string[]; pages: string; notice: string }

const Links: React.FC<{ links: MenuLink[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.label}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Contact, the menu with its groups, and the notice that the site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const f = (await getGlobal<Record<Lang, FooterData>>('footer'))[lang]
  const nav = (await getGlobal<Record<Lang, Nav>>('header'))[lang]
  const single = [...nav.items.filter((i) => !i.children), nav.cta] as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <p className="footer-brand">
              <Mark /> {f.name}
            </p>
            <p className="tagline">{f.tagline}</p>
            <Paragraphs text={f.address} />
          </address>
          <nav aria-label={f.pages}>
            <h2>{f.pages}</h2>
            <Links links={single} />
          </nav>
          {nav.items
            .filter((i) => i.children)
            .map((g) => (
              <nav aria-label={g.label} className={g.children!.length > 8 ? 'long' : undefined} key={g.label}>
                <h2>{g.label}</h2>
                <Links links={g.children as MenuLink[]} />
              </nav>
            ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
