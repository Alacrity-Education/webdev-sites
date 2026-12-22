import React from 'react'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import { A, Md, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; contact: { title: string; lines: string[] }; notice: string }

/** The same groups as the menu: single pages together, then one column for each dropdown. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const single = nav.items.filter((i) => !i.children) as MenuLink[]
  const columns = [
    { title: 'Fundația', links: [{ label: 'Acasă', href: '/' }, ...single, nav.cta] },
    ...nav.items
      .filter((i) => i.children)
      .map((i) => ({ title: i.label, links: i.children!.flatMap((c) => ('children' in c ? c.children : [c])) })),
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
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
          <div>
            <h2>{f.contact.title}</h2>
            <ul>
              {f.contact.lines.map((l) => (
                <li key={l}>
                  <Md>{l}</Md>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="footer-notice">
          {f.notice} <a href={OFFICIAL_URL}>{OFFICIAL_URL.replace('https://', '')}</a>
        </p>
      </div>
    </footer>
  )
}
