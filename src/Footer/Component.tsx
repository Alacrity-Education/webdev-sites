import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; tagline: string; address: string[]; notice: string }

const Links: React.FC<{ links: MenuLink[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Contact, the pages of the menu, its groups and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const pages = [...nav.items.filter((i) => i.href), nav.cta] as MenuLink[]
  const groups = nav.items.filter((i) => i.children?.length)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <span className="brand-block">
              <Logo />
            </span>
            <p className="tagline">{f.tagline}</p>
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <Links links={pages} />
          </nav>
          {groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              <Links links={g.children!.filter((c): c is MenuLink => 'href' in c)} />
              {g.children!
                .filter((c): c is MenuGroup => 'children' in c)
                .map((c) => (
                  <React.Fragment key={c.label}>
                    <h3>{c.label}</h3>
                    <Links links={c.children} />
                  </React.Fragment>
                ))}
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
