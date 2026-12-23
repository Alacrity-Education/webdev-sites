import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { official: { label: string; links: Action[] }; notice: string }

const Links: React.FC<{ title: string; links: Action[]; wide?: boolean }> = ({ title, links, wide }) => (
  <nav aria-label={title} className={wide ? 'wide' : undefined}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href + l.label}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the same groups as the menu, the company's own pages and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getContact()])
  const groups = nav.items.filter((i) => i.children)
  const single = nav.items.filter((i) => !i.children) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <address>
            <Logo light />
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
          </address>
          <dl>
            {c.departments.slice(0, 3).map((d) => (
              <div key={d.name}>
                <dt>{d.name}</dt>
                {d.phones.map((p) => (
                  <dd key={p.href}>
                    <a href={p.href}>{p.label}</a>
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
        <div className="footer-links">
          {groups.map((g, i) => (
            <Links key={g.label} links={g.children as MenuLink[]} title={g.label} wide={i === 0} />
          ))}
          <div>
            <Links links={single} title="Pagini" />
            <Links links={f.official.links} title={f.official.label} />
          </div>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/(www\.)?|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
