import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; galleries: MenuLink[]; notice: string }

const Column: React.FC<{ title: string; links: MenuLink[] }> = ({ title, links }) => (
  <nav aria-label={title}>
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

/** Contact, the menu with its groups, the galleries and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const pages = nav.items.filter((i) => i.href) as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="roll" height={236} src="/rulou.svg" width={320} />
        <div className="footer-grid">
          <address>
            <Logo white />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <Column links={[{ label: 'Pagina de început', href: '/' }, ...pages]} title="Pagini" />
          <Column links={f.galleries} title="Lucrări" />
          {nav.items
            .filter((i) => i.children)
            .map((i) => (
              <Column key={i.label} links={i.children!.flatMap((c) => ('children' in c ? c.children : [c]))} title={i.label} />
            ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
