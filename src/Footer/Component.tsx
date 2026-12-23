import React from 'react'
import { A, joined } from '@/components/Md'
import { getFirm, getGlobal, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'

/** Contact details, then the same pages as the menu. */
export async function Footer() {
  const [{ notice }, { items, cta }, firm] = await Promise.all([getGlobal<{ notice: string }>('footer'), getNav(), getFirm()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <p className="footer-name">{firm.legal}</p>
            <p>{firm.motto}</p>
          </div>
          <div>
            <p>
              <a href={tel(firm.phone)}>{firm.phone}</a>
            </p>
            <p>
              <a href={`mailto:${firm.email}`}>{firm.email}</a>
            </p>
            <address>
              {joined(firm.address.street)}
              <br />
              {firm.address.town}
            </address>
          </div>
          <nav aria-label="Pagini">
            <ul>
              {[...items, cta].map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {notice} <a href={firm.official.url}>{firm.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
