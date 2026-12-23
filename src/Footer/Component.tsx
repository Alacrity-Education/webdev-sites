import React from 'react'
import { A } from '@/components/Md'
import { Address, Phones } from '@/components/Facts'
import { getFirm } from '@/data/site'
import type { Strings } from '@/types'

/** Contact details, then the same pages as the menu. */
export async function Footer({ t }: { t: Strings }) {
  const firm = await getFirm()
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="stack">
            <p className="footer-name">{firm.legal}</p>
            <Address t={t} />
            <Phones t={t} />
            <p>
              <a href={`mailto:${firm.email}`}>{firm.email}</a>
            </p>
          </div>
          <nav aria-label={t.pages}>
            <h2>{t.pages}</h2>
            <ul>
              {[...t.menu, t.cta].map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t.links}>
            <h2>{t.links}</h2>
            <ul>
              {t.usefulLinks.map((l) => (
                <li key={l.href}>
                  <A href={l.href} t={t}>
                    {l.label}
                  </A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {t.notice} <a href={firm.official.url}>{firm.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
