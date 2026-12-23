import React from 'react'
import { A, Md } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getFirm, getGlobal, getNav } from '@/data/site'

/** Contact details, then the same pages as the menu. */
export async function Footer() {
  const [{ notice }, { items, cta }, firm] = await Promise.all([getGlobal<{ notice: string }>('footer'), getNav(), getFirm()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="stack">
            <p className="footer-name">{firm.legal}</p>
            <address>
              <Md>{firm.address.street}</Md>
              <br />
              {firm.address.town}
            </address>
            <p>CIF {firm.taxId}</p>
          </div>
          <div className="stack">
            <h2>Contact</h2>
            <Phones />
            <p>
              <a href={`mailto:${firm.email}`}>{firm.email}</a>
            </p>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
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
