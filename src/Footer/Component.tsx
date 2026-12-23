import React from 'react'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { MenuLink } from '@/Header/SiteMenu'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { official: { label: string; links: Action[] }; notice: string }

const Links: React.FC<{ title: string; links: Action[]; wide?: boolean }> = ({ title, links, wide }) => (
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

/** Contact, the menu again with its group, the official pages and the unofficial-site notice. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <section>
            <h2>{c.name}</h2>
            {c.phones.map((p) => (
              <p key={p.href}>
                <a href={p.href}>{p.label}</a>
              </p>
            ))}
            {c.emails.map((e) => (
              <p key={e}>
                <a href={`mailto:${e}`}>{e}</a>
              </p>
            ))}
            <p>{joined(c.address.join(', '))}</p>
            <p>
              {c.hours.map((h) => (
                <span className="line" key={h.days}>
                  {h.days}: {h.time}
                </span>
              ))}
              Sunați înainte de a veni.
            </p>
          </section>
          <Links links={nav.items.filter((i) => i.href) as Action[]} title="Pagini" />
          {nav.items
            .filter((i) => i.children)
            .map((i) => (
              <Links key={i.label} links={i.children as MenuLink[]} title={i.label} wide />
            ))}
          <Links links={f.official.links} title={f.official.label} />
        </div>
        <p className="footer-end">
          {joined(f.notice)} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
        </p>
      </div>
    </footer>
  )
}
