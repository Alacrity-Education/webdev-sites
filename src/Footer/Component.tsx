import React from 'react'
import { A, Paragraphs } from '@/components/Md'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action } from '@/types'

type FooterData = { address: string[]; notice: string }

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

/** Contact, the menu with its groups, and the notice that the site is unofficial (the address is plain text). */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo />
            <Paragraphs text={f.address} />
          </address>
          {nav.items.map((i) => i.children && <Links key={i.label} label={i.label} links={i.children as Action[]} />)}
          <Links label="Firma" links={nav.items.filter((i) => i.href) as Action[]} />
        </div>
        <p className="footer-notice">{f.notice}</p>
      </div>
    </footer>
  )
}
