import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; also: { title: string; links: MenuLink[] }; notice: string }

const isGroup = (i: MenuItem) => Boolean(i.children?.length)

/** The menu's groups again: single pages together, then each group under its own name. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const columns = [
    { title: 'Pagini', links: [...nav.items.filter((i) => !isGroup(i)), nav.cta] as MenuLink[] },
    ...nav.items.filter(isGroup).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
    f.also,
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="footer-logo" height={184} loading="lazy" src={`${OFFICIAL_URL}img/logo.png`} width={258} />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          {columns.map((c) => (
            <nav aria-label={c.title} key={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <a href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https:\/\/|\/$/g, '')}</a>
        </p>
      </div>
    </footer>
  )
}
