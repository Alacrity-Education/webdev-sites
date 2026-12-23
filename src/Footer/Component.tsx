import React from 'react'
import { Address, Hours, Phones } from '@/blocks/Visit'
import { A } from '@/components/Md'
import { getGlobal, getLab } from '@/data/site'
import type { Action } from '@/types'

type FooterData = { pages: Action[]; links: Action[]; notice: string }

const Links: React.FC<{ title: string; items: Action[] }> = ({ title, items }) => (
  <nav aria-label={title}>
    <h2>{title}</h2>
    <ul>
      {items.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{l.label}</A>
        </li>
      ))}
    </ul>
  </nav>
)

export async function Footer() {
  const [f, lab] = await Promise.all([getGlobal<FooterData>('footer'), getLab()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{lab.legalName}</h2>
            <Address />
            <Phones />
            <a className="phone" href={`mailto:${lab.contact.email}`}>
              {lab.contact.email}
            </a>
          </div>
          <div>
            <h2>Program</h2>
            <Hours />
            <p>Sunați înainte să veniți.</p>
          </div>
          <Links items={f.pages} title="Pagini" />
          <Links items={f.links} title="Linkuri utile" />
        </div>
        <p className="footer-notice">
          {f.notice} <a href={lab.official.url}>{lab.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
