import React from 'react'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, Contact, Lang } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'
import { STRINGS } from '@/utilities/strings'

type FooterData = Record<Lang, { label: string; links: Action[] }[]>

/** Contact, the groups of the menu, the company's registration and the notice that this site is unofficial. */
export async function Footer({ lang }: { lang: Lang }) {
  const [groups, c] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Contact>('contact')])
  const s = STRINGS[lang]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <p className="footer-brand">FAUR</p>
            <p>{c.address[lang].map((l) => <span key={l}>{joined(l)}</span>)}</p>
            <p>
              <span>
                {s.phone} <a href={c.phone.href}>{c.phone.label}</a>
              </span>
              <span>
                {s.marketing} <a href={c.marketing.href}>{c.marketing.label}</a>
              </span>
              <span>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </span>
            </p>
            <p>{c.legal.map((l) => <span key={l}>{l}</span>)}</p>
          </address>
          <nav aria-label={lang === 'ro' ? 'Pagini' : 'Pages'}>
            {groups[lang].map((g) => (
              <div key={g.label}>
                <h2>{g.label}</h2>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <A href={l.href}>{l.label}</A>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="footer-notice">
          {s.notice} <A href={OFFICIAL_URL}>faur.ro</A>
        </p>
      </div>
    </footer>
  )
}
