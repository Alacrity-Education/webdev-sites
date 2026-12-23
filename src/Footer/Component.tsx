import React from 'react'
import { Logo } from '@/components/Logo'
import { Ext, joined } from '@/components/Md'
import type { Contact, Ui } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact details, the groups of the menu, and the notice that the site is unofficial. */
export const Footer: React.FC<{ ui: Ui; contact: Contact }> = ({ ui, contact: c }) => {
  const t = ui.strings
  const single = ui.menu.filter((i) => i.href)
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo white />
            <p>{t.slogan}</p>
            <p>
              <strong>{t.address}</strong>
              {joined(c.street)}, {c.town}, {t.country}
            </p>
            <p>
              <strong>{t.phone}</strong>
              <a href={c.phoneHref}>{c.phone}</a>
            </p>
            <p>
              <strong>{t.fax}</strong>
              <a href={c.faxHref}>{c.fax}</a>
            </p>
            <p>
              <strong>{t.email}</strong>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {ui.menu
            .filter((i) => i.children)
            .map((g, n) => (
              <nav aria-label={g.label} key={g.label}>
                <h2>{g.label}</h2>
                <ul>
                  {[...g.children!, ...(n ? single : [])].map((l) => (
                    <li key={l.label}>
                      <a href={l.href}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
        </div>
        <p className="footer-notice">
          {t.notice} <Ext href={OFFICIAL_URL} note={t.external!}>www.weglandalpin.ro</Ext>
        </p>
      </div>
    </footer>
  )
}
