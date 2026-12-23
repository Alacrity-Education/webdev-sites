import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; motto: string; address: string[]; more: MenuLink[]; notice: string }

/** Contact, the same groups as the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const plain = [...(nav.items.filter((i) => !i.children) as MenuLink[]), ...f.more]
  const list = (title: string, links: MenuLink[]) => (
    <nav aria-label={title} key={title}>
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
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo seal={false} />
            <p>{f.motto}</p>
            <p>{f.name}</p>
            <Paragraphs text={f.address} />
          </address>
          {nav.items.filter((i) => i.children).map((i) => list(i.label, i.children as MenuLink[]))}
          {list('Pagini', plain)}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
