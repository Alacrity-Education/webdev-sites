import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { tagline: string; name: string; contact: { label: string; lines: string[] }[]; notice: string }

const Links: React.FC<{ label: string; links: Action[] }> = ({ label, links }) => (
  <nav aria-label={label}>
    <h2>{label}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** Contact, the menu with its groups, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const groups = nav.items.filter((i) => i.children)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>{f.tagline}</p>
            <p>{f.name}</p>
          </div>
          <address>
            {f.contact.map((c) => (
              <div key={c.label}>
                <h2>{c.label}</h2>
                <Paragraphs text={c.lines} />
              </div>
            ))}
          </address>
          <Links label="Pagini" links={[...nav.items.filter((i) => !i.children), nav.cta] as Action[]} />
          {groups.map((g) => (
            <Links key={g.label} label={g.label} links={g.children as Action[]} />
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
