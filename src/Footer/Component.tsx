import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A, Phone } from '@/components/Md'
import { getCompany, getFooter, getNav } from '@/data/site'
import { type Lang, UI } from '@/i18n'
import { joined } from '@/utilities/text'

/** Contact details, the same pages as the menu, and the pages on the official website. */
export async function Footer({ lang }: { lang: Lang }) {
  const [f, nav, company] = await Promise.all([getFooter(lang), getNav(lang), getCompany(lang)])
  const ui = UI[lang]
  const columns = [
    { title: ui.pages, links: nav.items as MenuLink[] },
    { title: ui.official, links: f.official },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <p className="footer-name">{company.legalName}</p>
            <address>
              {company.contact.address.map((l) => (
                <span className="line" key={l}>
                  {joined(l)}
                </span>
              ))}
              <Phone className="line">{company.contact.phone}</Phone>
              <a className="line" href={`mailto:${company.contact.email}`}>
                {company.contact.email}
              </a>
            </address>
          </div>
          {columns.map((c) => (
            <nav aria-label={c.title} key={c.title}>
              <h2>{c.title}</h2>
              <ul>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href} lang={lang}>
                      {l.label}
                    </A>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <p className="footer-notice">
          {f.notice} <a href={company.official.url}>{company.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
