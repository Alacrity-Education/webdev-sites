import React from 'react'
import type { Nav } from '@/Header/Component'
import { A } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'
import { OFFICIAL_URL, tel } from '@/utilities/siteMetadata'

/** The same items as the menu, then address and phones. */
export async function Footer() {
  const [f, nav, c] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getCompany()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <nav aria-label="Footer">
            <h2>MobiRomantik</h2>
            <ul>
              {nav.items.map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Address</h2>
            <address>
              <span>{c.name}</span>
              {c.address.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li>
                <a href={tel(c.mobile)}>{c.mobile}</a>
              </li>
              <li>
                <a href={tel(c.phone)}>{c.phone}</a>
              </li>
              <li>
                <a href={`mailto:${c.email}`}>{c.email}</a>
              </li>
              <li>
                <A href={c.facebook}>Facebook</A>
              </li>
            </ul>
          </div>
        </div>
        <p className="footer-notice">
          {f.notice} <a href={OFFICIAL_URL}>mobiromantik.ro</a>
        </p>
      </div>
    </footer>
  )
}
