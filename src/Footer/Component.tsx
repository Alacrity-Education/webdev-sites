import React from 'react'
import type { MenuItem } from '@/Header/SiteMenu'
import { A, joined } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'

/** Contact details, then the same pages as the menu. */
export async function Footer() {
  const [{ items }, c] = await Promise.all([getGlobal<{ items: MenuItem[] }>('header'), getCompany()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="stack">
            <p className="footer-name">{c.name}</p>
            <p>{c.slogan}</p>
            <p>{c.values.join(', ')}</p>
          </div>
          <address className="stack">
            <p>
              {joined(c.address.street)}, {c.address.town}
            </p>
            <p className="phones">
              {c.phones.map((p) => (
                <A href={`tel:${p}`} key={p}>
                  {p}
                </A>
              ))}
            </p>
            <p>
              <a href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
          <nav aria-label="Pagini">
            <ul>
              {items.map((l) => (
                <li key={l.href}>
                  <A href={l.href!}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          Propunere de redesign realizată de Alacrity. Site neoficial; site-ul oficial: <a href={c.official.url}>{c.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
