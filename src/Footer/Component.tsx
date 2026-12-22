import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { Places } from '@/components/Places'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { official: { label: string; links: Action[] }; notice: string }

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

/** The "Contact rapid" of the original pages, the menu, the official pages and the unofficial-site notice. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <section className="quick">
            <h2>Contact rapid</h2>
            <p>{c.name}</p>
            {c.phones.map((p) => (
              <p className="big" key={p.href}>
                <a href={p.href}>{p.label}</a>
              </p>
            ))}
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p>Fax: {c.fax.label}</p>
          </section>
          <section>
            <h2>Puncte de lucru</h2>
            <Places places={c.places} />
          </section>
          <Links links={nav.items as Action[]} title="Pagini" />
          <Links links={f.official.links} title={f.official.label} />
        </div>
        <div className="footer-end">
          <Logo />
          <p>
            {joined(f.notice)} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
          </p>
        </div>
      </div>
    </footer>
  )
}
