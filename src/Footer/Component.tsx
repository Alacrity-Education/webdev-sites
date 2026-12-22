import React from 'react'
import { getNav } from '@/Header/tree'
import { NavA } from '@/components/NavA'
import { External } from '@/components/External'
import type { Action } from '@/types'
import { getGlobal } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type Lang = { address: string[]; phone: string; more: string; links: Action[]; notice: string }

/** The header's groups as columns; its single links share the last column with the other sites. */
export const Footer: React.FC<{ lang?: 'ro' | 'en' }> = async ({ lang = 'ro' }) => {
  const [f, nav] = await Promise.all([getGlobal<Record<string, Lang>>('footer').then((g) => g[lang]!), getNav(lang)])
  const columns = nav.filter((i) => i.links).map((i) => ({ title: i.label, links: i.links! }))
  const singles = nav.flatMap((i) => (i.link ? [i.link] : []))
  return (
    <footer className="site-footer">
      <div className="wrap">
        <address>
          <strong>{f.address[0]}</strong>
          <span>{f.address.slice(1).join(', ')}</span>
          <a href="tel:+40723071648">{f.phone}</a>
          <a href="mailto:office@kogayon.ro">office@kogayon.ro</a>
        </address>
        <div className="footer-grid">
          {[...columns, { title: f.more, links: [...singles, ...f.links.map((l) => ({ ...l, ro: false }))] }].map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2>{g.title}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <NavA link={l} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice}{' '}
          <a href={OFFICIAL_URL}>
            kogayon.ro
            <External />
          </a>
        </p>
      </div>
    </footer>
  )
}
