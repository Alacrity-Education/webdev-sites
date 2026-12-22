import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { A, Phone } from '@/components/Md'
import { getFooter, getLab, getNav } from '@/data/site'
import { type Lang, pathOf, UI } from '@/i18n'
import { joined } from '@/utilities/text'

/** Contact details, then the same groups as the menu. */
export async function Footer({ lang }: { lang: Lang }) {
  const [f, nav, lab] = await Promise.all([getFooter(lang), getNav(lang), getLab(lang)])
  const ui = UI[lang]
  const columns = [
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
    {
      title: ui.otherPages,
      links: [{ label: ui.home, href: pathOf('home', lang) }, ...(nav.items.filter((i) => !i.children) as MenuLink[]), ...f.legal],
    },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-lab">
            <p className="footer-name">{lab.legalName}</p>
            <ul>
              {lab.points.map((p) => (
                <li key={p.id}>
                  <strong>{p.name}</strong>
                  {p.status && <span className="line">{p.status}</span>}
                  {p.address.map((l) => (
                    <span className="line" key={l}>
                      {joined(l)}
                    </span>
                  ))}
                </li>
              ))}
            </ul>
            <p>
              <Phone className="phone">{lab.contact.phone}</Phone>
              <Phone className="phone">{lab.contact.mobile}</Phone>
              <a className="phone" href={`mailto:${lab.contact.email}`}>
                {lab.contact.email}
              </a>
            </p>
          </div>
          <div className="footer-groups">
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
        </div>
        <p className="footer-notice">
          {f.notice} <a href={lab.official.url}>{lab.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
