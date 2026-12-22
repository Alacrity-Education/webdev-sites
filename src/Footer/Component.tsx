import React from 'react'
import type { Nav } from '@/Header/Component'
import { A, Paragraphs } from '@/components/Md'
import { Tree } from '@/components/Tree'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; address: string[]; columns: { title: string; links: Action[] }[]; notice: string }

export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Tree />
            <strong>{f.name}</strong>
            <Paragraphs text={f.address} />
          </address>
          {[{ title: 'Meniu', links: nav.items }, ...f.columns].map((c) => (
            <nav aria-label={c.title} key={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <a href={OFFICIAL_URL}>{OFFICIAL_URL.replace('https://', '')}</a>
        </p>
      </div>
    </footer>
  )
}
