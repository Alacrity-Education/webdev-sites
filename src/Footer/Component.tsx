import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; motto: string; address: string[]; notice: string }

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

/** The row of bars at the foot of the company's pages: narrow at the ends, joined in the middle. */
const Bars: React.FC = () => (
  <svg aria-hidden="true" className="bars" preserveAspectRatio="none" viewBox="0 0 580 14">
    {Array.from({ length: 29 }, (_, i) => {
      const width = 19 - Math.abs(i - 14) * 1.2
      return <rect height="14" key={i} width={width} x={i * 20 + (20 - width) / 2} />
    })}
  </svg>
)

/** Contact, the same groups as the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Bars />
        <div className="footer-grid">
          <address>
            <strong className="wordmark">{f.name}</strong>
            <p className="motto">{f.motto}</p>
            <Paragraphs text={f.address} />
          </address>
          <Links label="Pagini" links={nav.items.filter((i) => !i.children) as MenuLink[]} />
          {nav.items
            .filter((i) => i.children)
            .map((i) => (
              <Links key={i.label} label={i.label} links={i.children as MenuLink[]} />
            ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
