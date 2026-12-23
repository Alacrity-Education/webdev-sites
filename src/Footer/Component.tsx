import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { MAIL, OFFICIAL_URL, PHONES } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; motto: string; social: Action[]; notice: string }

/** The same items as the menu: single pages in one list, the group and the social networks beside it. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const lists = [
    { title: 'Pagini', links: nav.items.filter((i) => !i.children) as Action[] },
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
    { title: 'Rețele sociale', links: f.social },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
            {PHONES.map((p) => (
              <p key={p.href}>
                <a href={p.href}>{p.text}</a>
              </p>
            ))}
            <p>
              <a href={`mailto:${MAIL}`}>{MAIL}</a>
            </p>
          </address>
          {lists.map((l) => (
            <nav aria-label={l.title} key={l.title}>
              <h2>{l.title}</h2>
              <ul>
                {l.links.map((a) => (
                  <li key={a.href}>
                    <A href={a.href}>{a.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="motto">{f.motto}</p>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>valvery.ro</A>
        </p>
      </div>
    </footer>
  )
}
