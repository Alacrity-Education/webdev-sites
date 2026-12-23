import React from 'react'
import type { Nav } from '@/Header/Component'
import { A, Md } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** The address, then the same links as the menu. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([
    getGlobal<{ notice: string; more: { label: string; href: string }[] }>('footer'),
    getGlobal<Nav>('header'),
    getCompany(),
  ])
  const links = [...nav.items.map((i) => ({ label: i.label, href: i.href! })), ...f.more]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h2>{c.legalName}</h2>
            <p>
              {c.street}
              <br />
              {c.city}
            </p>
          </div>
          <div>
            <h2>Contact</h2>
            <p>
              Tel./fax:{' '}
              <a className="nowrap" href={`tel:${c.phoneHref}`}>
                {c.phone}
              </a>
              <br />
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
            <p className="source">
              <Md>{c.source}</Md>
            </p>
          </div>
          <nav aria-label="Meniu în subsol">
            <h2>Pagini</h2>
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <A href={OFFICIAL_URL}>euroeval.ro</A>
        </p>
      </div>
    </footer>
  )
}
