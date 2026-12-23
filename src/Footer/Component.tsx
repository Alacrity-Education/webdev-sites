import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; more: MenuLink[]; notice: string }

const isGroup = (c: MenuLink | MenuGroup): c is MenuGroup => 'children' in c

const List: React.FC<{ links: MenuLink[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Contact, the same groups as the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <strong className="footer-name">{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          {nav.items
            .filter((i) => i.children)
            .map((i) => (
              <nav aria-label={i.label} key={i.label}>
                <h2>{i.label}</h2>
                <List links={i.children!.filter((c): c is MenuLink => !isGroup(c))} />
                {i.children!.filter(isGroup).map((g) => (
                  <React.Fragment key={g.label}>
                    <h3>{g.label}</h3>
                    <List links={g.children} />
                  </React.Fragment>
                ))}
              </nav>
            ))}
          <nav aria-label="Alte pagini">
            <h2>Coffee Expert</h2>
            <List links={f.more} />
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
