import React from 'react'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, Contact } from '@/types'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact, the pages under the names of the original menu, and the notice that this site is unofficial. */
export async function Footer() {
  const [f, c] = await Promise.all([
    getGlobal<{ notice: string; groups: { label: string; links: Action[] }[] }>('footer'),
    getGlobal<Contact>('contact'),
  ])
  const list = ({ label, links }: { label: string; links: Action[] }) => (
    <nav aria-label={label} key={label}>
      <h2>{label}</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <A href={l.href}>{joined(l.label)}</A>
          </li>
        ))}
      </ul>
    </nav>
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <address>
            <h2>{c.name}</h2>
            <p>{c.address.map((l) => <span key={l}>{joined(l)}</span>)}</p>
            <p>
              {c.phones.map((p) => (
                <span key={p.label}>
                  {p.label} {p.href ? <a href={p.href}>{p.value}</a> : p.value}
                </span>
              ))}
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          {f.groups.map(list)}
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL.replace(/^https?:\/\/|\/$/g, '')}</A>
        </p>
      </div>
    </footer>
  )
}
