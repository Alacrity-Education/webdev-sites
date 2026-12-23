import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A, joined } from '@/components/Md'
import { getCompany, getGlobal } from '@/data/site'

/** Contact details, then the same pages as the menu. */
export async function Footer() {
  const [f, c] = await Promise.all([getGlobal<{ links: MenuLink[]; notice: string }>('footer'), getCompany()])
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={c.name} height={890} loading="lazy" src="/logo-alb.svg" width={1530} />
            <p>{c.kind}</p>
          </div>
          <address>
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
              <br />
              Fișiere STL: <a href={`mailto:${c.sinter}`}>{c.sinter}</a>
            </p>
          </address>
          <nav aria-label="Pagini">
            <ul>
              {f.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="footer-notice">
          {f.notice} <a href={c.official.url}>{c.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
