import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; motto: string; address: string[]; notice: string }

/** Contact, the same groups as the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const groups = nav.items.filter((i) => i.children) as { label: string; children: MenuLink[] }[]
  const single = nav.items.filter((i) => i.href)
  const list = (links: { label: string; href?: string }[]) => (
    <ul>
      {links.map((l) => (
        <li key={l.label}>
          <A href={l.href!}>{l.label}</A>
        </li>
      ))}
    </ul>
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p className="motto">{f.motto}</p>
          </div>
          <address>
            <h2>{f.name}</h2>
            <Paragraphs text={f.address} />
          </address>
          <nav aria-label="Pagini">
            {groups.map((g) => (
              <div key={g.label}>
                <h2>{g.label}</h2>
                {list(g.children)}
              </div>
            ))}
            <div>
              <h2>Pagini</h2>
              {list(single)}
            </div>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
