import React from 'react'
import { Logo } from '@/components/Logo'
import { A, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { name: string; text: string[]; groups: { title: string; links: Action[] }[]; notice: string }

/** Contact, the pages of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const f = await getGlobal<FooterData>('footer')
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <strong className="sr">{f.name}</strong>
            <Paragraphs text={f.text} />
          </address>
          {f.groups.map((g) => (
            <nav aria-label={g.title} key={g.title}>
              <h2>{g.title}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{l.label}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
        </p>
      </div>
    </footer>
  )
}
