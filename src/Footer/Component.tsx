import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; pages: string; address: string[]; notice: string }

const Links: React.FC<{ title: string; links: MenuLink[] }> = ({ title, links }) => (
  <nav aria-label={`${title}, subsol`}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.label}>
          <A href={l.href!}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the same groups as the menu, and the notice that the site is unofficial. The page ends in
 *  the furrows of the logo. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <svg aria-hidden="true" className="furrows" preserveAspectRatio="none" viewBox="0 0 1200 100">
        <path d="M0 26Q600-26 1200 26V100H0z" fill="currentColor" />
        <path d="M600 0L-667 100h34zM600 0L-295 100h30zM600 0L27 100h26zM600 0L259 100h22zM600 0L431 100h18zM600 0L592 100h16zM600 0L751 100h18zM600 0L919 100h22zM600 0L1147 100h26zM600 0L1465 100h30zM600 0L1833 100h34z" fill="#fff" />
      </svg>
      <div className="footer-body">
        <div className="wrap">
          <div className="footer-grid">
            <address>
              <Logo white />
              <h2>{f.name}</h2>
              <Paragraphs text={f.address} />
            </address>
            {nav.items
              .filter((i) => i.children)
              .map((g) => (
                <Links key={g.label} links={g.children as MenuLink[]} title={g.label} />
              ))}
            <Links links={nav.items.filter((i) => i.href) as MenuLink[]} title={f.pages} />
          </div>
          <p className="footer-notice">
            {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
          </p>
        </div>
      </div>
    </footer>
  )
}
