import React from 'react'
import { Logo } from '@/components/Logo'
import { A, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Contact } from '@/types'
import { tel } from '@/utilities/phone'
import { OFFICIAL_URL } from '@/utilities/siteMetadata'

/** Phone, both addresses, the menu again and the notice that the site is unofficial. */
export async function Footer() {
  const [{ notice }, nav, { phone, email, places }] = await Promise.all([getGlobal<{ notice: string }>('footer'), getGlobal<Nav>('header'), getGlobal<Contact>('contact')])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <p className="brand">
              <Logo white />
              <span className="wordmark">
                Con Filer <span>Product</span>
              </span>
            </p>
            <p>
              <a href={tel(phone)}>{phone}</a>
              <br />
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          </div>
          {places.map((p) => (
            <div key={p.id}>
              <h2>{p.title}</h2>
              <p>
                {p.lines.map((l) => (
                  <React.Fragment key={l}>
                    {joined(l)}
                    <br />
                  </React.Fragment>
                ))}
              </p>
            </div>
          ))}
          <nav aria-label="Pagini">
            <ul>
              {nav.items.map((l) => (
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
