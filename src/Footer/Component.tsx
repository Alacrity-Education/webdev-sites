import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; slogan: string; titles: string[]; columns: string[][]; notice: string }

const Links: React.FC<{ links: Action[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Contact, the pages of the menu, the product groups and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const products = nav.items.find((i) => i.children)!
  const all = products.children!.find((c): c is MenuLink => 'href' in c)!
  const pages = [...nav.items.flatMap((i) => (i.children ? [{ label: i.label, href: all.href }] : [i as MenuLink])), nav.cta]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo white />
            <p lang="en">{f.slogan}</p>
          </div>
          {f.columns.map((lines, i) => (
            <address key={f.titles[i]}>
              <h2>{f.titles[i]}</h2>
              <Paragraphs text={lines} />
            </address>
          ))}
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <Links links={pages} />
          </nav>
        </div>
        <nav aria-label="Produse, toate grupele" className="footer-products">
          {products.children!
            .filter((c): c is MenuGroup => 'children' in c)
            .map((g) => (
              <div key={g.label}>
                <h2>{g.label}</h2>
                <Links links={g.children} />
              </div>
            ))}
        </nav>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
