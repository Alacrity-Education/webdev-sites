import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; links: Action[]; notice: string }

const Links: React.FC<{ links: Action[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** The same groups as the menu. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const plain = (item: MenuItem) => (item.children ?? []).filter((c) => !('children' in c)) as Action[]
  const [about, catalog] = nav.items.filter((i) => i.children) as [MenuItem, MenuItem]
  const single = nav.items.filter((i) => !i.children) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <nav aria-label="Catalog" className="footer-catalog">
            <h2>{catalog.label}</h2>
            <Links links={plain(catalog)} />
            <div>
              {(catalog.children ?? []).map(
                (c) =>
                  'children' in c && (
                    <div key={c.label}>
                      <h3>{c.href ? <A href={c.href}>{c.label}</A> : c.label}</h3>
                      <Links links={c.children} />
                    </div>
                  ),
              )}
            </div>
          </nav>
          <nav aria-label="Firma">
            <h2>{about.label}</h2>
            <Links links={[...plain(about), ...single, ...f.links]} />
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <a href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https:\/\/|\/$/g, '')}</a>
        </p>
      </div>
    </footer>
  )
}
