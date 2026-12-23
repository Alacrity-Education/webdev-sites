import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { title: string; text: string; phone: MenuLink; email: MenuLink; name: string; address: string[]; notice: string }

const Column: React.FC<{ title: string; links: MenuLink[]; wide?: boolean }> = ({ title, links, wide }) => (
  <nav aria-label={`${title}, în subsol`} className={wide ? 'footer-wide' : undefined}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** How to ask for an offer, then the menu with its groups and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const pages = nav.items.filter((i) => i.href) as MenuLink[]
  return (
    <footer className="site-footer">
      <svg aria-hidden="true" className="footer-arc" preserveAspectRatio="none" viewBox="0 0 100 10">
        <path d="M0 10Q50 -10 100 10Z" fill="currentColor" />
      </svg>
      <div className="wrap">
        <div className="offer">
          <div>
            <h2>{joined(f.title)}</h2>
            <p>{joined(f.text)}</p>
          </div>
          <p className="offer-links">
            <a className="offer-phone" href={f.phone.href}>
              {f.phone.label}
            </a>
            <a href={f.email.href}>{f.email.label}</a>
          </p>
        </div>
        <div className="footer-grid">
          <address>
            <Logo white />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <Column links={[{ label: 'Prima pagină', href: '/' }, ...pages]} title="Pagini" />
          {nav.items
            .filter((i) => i.children)
            .map((i) => (
              <Column key={i.label} links={i.children!.flatMap((c) => ('children' in c ? c.children : [c]))} title={i.label} wide />
            ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
