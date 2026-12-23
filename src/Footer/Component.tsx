import React from 'react'
import { A } from '@/components/Bits'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

const Links: React.FC<{ title: string; links: MenuLink[]; wide?: boolean }> = ({ title, links, wide }) => (
  <nav aria-label={title} className={wide ? 'wide' : undefined}>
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

/** Contact, the same groups as the menu and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  const group = nav.items.find((i) => i.children)!
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" height={332} src="/emsar-alb.svg" width={1420} />
            <p>{c.units[0]!.name}</p>
            {c.address.map((l) => (
              <p key={l}>{l}</p>
            ))}
            {c.phones.map((p) => (
              <p key={p.href}>
                Tel/fax <a href={p.href}>{p.label}</a>
              </p>
            ))}
            <p>
              <a href={`mailto:${c.emails[0]}`}>{c.emails[0]}</a>
            </p>
          </address>
          <Links links={group.children as MenuLink[]} title={group.label} wide />
          <Links links={[...(nav.items.filter((i) => !i.children) as MenuLink[]), nav.cta]} title="Emsar" />
        </div>
        <p className="notice">
          {f.notice} <A href={OFFICIAL_URL}>emsar.ro</A>
        </p>
      </div>
    </footer>
  )
}
