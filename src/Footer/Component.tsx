import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Company } from '@/types'
import { tel } from '@/utilities/phone'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** How to reach the firm, the pages of the menu and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ title: string; notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Company>('company')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2 className="footer-title">{f.title}</h2>
            <p className="footer-phones">
              {c.phones.map((p) => (
                <a href={tel(p)} key={p}>
                  {p}
                </a>
              ))}
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {nav.items.map((l) => (
                <li key={l.href}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-firm">
            <Logo white />
            <p>
              {c.legalName}
              <br />
              {joined(c.address)}
              <br />
              {c.taxCode}, {c.register}
            </p>
          </div>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>{OFFICIAL_URL}</A>
        </p>
      </div>
    </footer>
  )
}
