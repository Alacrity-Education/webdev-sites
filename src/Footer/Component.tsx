import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Action, Contact } from '@/types'
import { tel } from '@/utilities/phone'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Contact details, the menu again and the notice that the site is unofficial. */
export async function Footer() {
  const [{ notice, more }, nav, c] = await Promise.all([
    getGlobal<{ notice: string; more: Action[] }>('footer'),
    getGlobal<Nav>('header'),
    getGlobal<Contact>('contact'),
  ])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <p className="brand">
            <Logo />
            <span>
              <span className="wordmark">Best Profi</span>
              <br />
              {c.company}
            </span>
          </p>
          <div>
            <h2>Contact</h2>
            <p>
              <a href={tel(c.phone)}>{c.phone}</a>
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
              <br />
              {c.address.map((l) => (
                <React.Fragment key={l}>
                  {joined(l)}
                  <br />
                </React.Fragment>
              ))}
            </p>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {[...nav.items, ...more].map((l) => (
                <li key={l.href}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
        </p>
      </div>
    </footer>
  )
}
