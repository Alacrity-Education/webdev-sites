import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getContact, getGlobal } from '@/data/site'
import type { Action } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

type FooterData = { groups: { label: string; links: Action[] }[]; notice: string }

/** Both showrooms, the same groups as the menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, c] = await Promise.all([getGlobal<FooterData>('footer'), getContact()])
  return (
    <footer className="site-footer">
      <div className="stripes" />
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <Logo onBlue />
            {c.showrooms.map((s) => (
              <p key={s.id}>
                <strong>{joined(s.name)}</strong>
                <span className="line">{joined(s.place)}</span>
                {s.phones.map((p) => (
                  <a href={p.href} key={p.href}>
                    {p.label}
                  </a>
                ))}
              </p>
            ))}
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {f.groups.map((g) => (
            <nav aria-label={g.label} key={g.label}>
              <h2>{g.label}</h2>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{joined(l.label)}</A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>topglass.ro</A>
        </p>
      </div>
    </footer>
  )
}
