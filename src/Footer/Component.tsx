import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getClinic, getGlobal, getNav } from '@/data/site'

/** Contact details, the same pages as the menu, and the company's own details. */
export async function Footer() {
  const [f, { items }, clinic] = await Promise.all([
    getGlobal<{ company: string[]; links: MenuLink[]; notice: string }>('footer'),
    getNav(),
    getClinic(),
  ])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="stack">
            <h2>{clinic.name}</h2>
            <address>
              {clinic.address.street},
              <br />
              {clinic.address.corner}
              <br />
              {clinic.address.town}
            </address>
            <Phones />
            <p>
              <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
            </p>
          </div>
          <nav aria-label="Pagini">
            <h2>Pagini</h2>
            <ul>
              {items.map((l) => (
                <li key={l.label}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Informații utile</h2>
            <ul>
              {f.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
            <p className="company">
              {f.company.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
          </div>
        </div>
        <p className="footer-notice">
          {f.notice} <a href={clinic.official.url}>{clinic.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
