import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; offices: { name: string; lines: string[] }[]; extra: Action[]; notice: string }

const Links: React.FC<{ links: Action[] }> = ({ links }) => (
  <ul>
    {links.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** Both offices, the menu with the same groups, and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  const groups = nav.items.filter((i) => i.children)
  const pages = nav.items.filter((i) => !i.children) as Action[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Logo />
        <div className="footer-grid">
          <address>
            <h2>{f.name}</h2>
            {f.offices.map((o) => (
              <div key={o.name}>
                <strong>{o.name}</strong>
                <Paragraphs text={o.lines} />
              </div>
            ))}
          </address>
          {groups.map((g) => (
            <nav aria-label={`${g.label}, în subsol`} key={g.label}>
              <h2>{g.label}</h2>
              <Links links={g.children as Action[]} />
            </nav>
          ))}
          <nav aria-label="Firma, în subsol">
            <h2>Firma</h2>
            <Links links={[...pages, nav.cta, ...f.extra]} />
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
