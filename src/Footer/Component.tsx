import React from 'react'
import { type Fact } from '@/components/FactList'
import { Logo } from '@/components/Logo'
import { A, Md } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

export type FooterData = { name: string; contact: Fact[]; notice: string }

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

/** Contact, the same groups as in the menu, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const single = nav.items.filter((i) => i.href) as Action[]
  const groups = nav.items.filter((i) => i.children) as { label: string; children: Action[] }[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <strong>{f.name}</strong>
            {f.contact.map((c) => (
              <p key={c.label}>
                {c.label}: <Md>{c.value}</Md>
              </p>
            ))}
          </address>
          <Links links={single} title="Pagini" />
          {groups.map((g) => (
            <Links key={g.label} links={g.children} title={g.label} />
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
