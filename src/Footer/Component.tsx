import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { pages: Action[]; official: { label: string; links: Action[] }; notice: string }

const Links: React.FC<{ title: string; links: Action[] }> = ({ title, links }) => (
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

/** Logo and contact, the menu again, the official pages and the unofficial-site notice. */
export async function Footer() {
  const [f, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <Logo alt={c.name} />
          <section>
            <h2>Contact</h2>
            <p>
              <a href={c.mobile.href}>{c.mobile.label}</a>
            </p>
            <p>
              Tel./fax: <a href={c.fax.href}>{c.fax.label}</a>
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p className="muted">Punct de lucru: {joined(c.address.join(', '))}</p>
          </section>
          <Links links={f.pages} title="Pagini" />
          <Links links={f.official.links} title={f.official.label} />
        </div>
        <p className="footer-end">
          {joined(f.notice)} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
        </p>
      </div>
    </footer>
  )
}
