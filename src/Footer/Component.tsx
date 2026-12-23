import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; transport: { title: string; text: string[] }; notice: string }

const Links: React.FC<{ links: MenuLink[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Contact, transport, the groups of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const groups = nav.items.filter((i) => i.children)
  const plain = nav.items.filter((i): i is MenuItem & MenuLink => !i.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <address>
            <Logo white />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          <div>
            <h2>{f.transport.title}</h2>
            <Paragraphs text={f.transport.text} />
          </div>
          <nav aria-label="Pagini principale">
            <h2>Pagini</h2>
            <Links links={plain} />
          </nav>
        </div>
        <nav aria-label="Toate paginile" className="footer-groups">
          {groups.map((g) => (
            <div key={g.label}>
              <h2>{g.label}</h2>
              <Links links={g.children as MenuLink[]} />
            </div>
          ))}
        </nav>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
