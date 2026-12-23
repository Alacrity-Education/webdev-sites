import React from 'react'
import { A, joined } from '@/components/Md'
import { getCatalog, getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { official: { label: string; links: Action[] }; notice: string }

const Links: React.FC<{ title: string; links: Action[]; className?: string }> = ({ title, links, className }) => (
  <nav aria-label={title} className={className}>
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

/** Contact, the same groups as the menu, the official site's own pages and the notice that this site is unofficial. */
export async function Footer() {
  const [f, nav, c, catalog] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact'), getCatalog()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <h2>{c.name}</h2>
            <p>
              Tel. <a href={c.phone.href}>{c.phone.label}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            {c.address.map((l) => (
              <p key={l}>{joined(l)}</p>
            ))}
          </address>
          <Links
            className="footer-groups"
            links={[...catalog.map((g) => ({ label: g.title, href: `/catalog/${g.slug}` })), { label: 'Tot catalogul', href: '/catalog' }]}
            title="Catalog Online"
          />
          <Links links={nav.items.filter((i) => !i.children) as Action[]} title="Pagini" />
          <Links links={f.official.links} title={f.official.label} />
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
