import React from 'react'
import type { Action } from '@/types'
import { A } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type Lang = { groups: { title: string; links: Action[] }[]; address: string[]; notice: string }

export const Footer: React.FC<{ lang?: 'ro' | 'en' }> = async ({ lang = 'ro' }) => {
  const f = (await getGlobal<Record<string, Lang>>('footer'))[lang]!
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            {f.address.map((l, i) => (i ? <span key={l}>{l}</span> : <strong key={l}>{l}</strong>))}
            <a href="tel:+40723071648">{lang === 'en' ? '+40 723 071 648' : '0723 071 648'}</a>
            <a href="mailto:office@kogayon.ro">office@kogayon.ro</a>
          </address>
          {f.groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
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
          {f.notice} <a href={OFFICIAL_URL}>kogayon.ro</a>
        </p>
      </div>
    </footer>
  )
}
