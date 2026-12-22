import React from 'react'
import type { MenuLink } from '@/Header/SiteMenu'
import { Brand } from '@/components/Brand'
import { A } from '@/components/Md'
import { Address, Phones } from '@/blocks/Visit'
import { getFooter, getLab, getNav } from '@/data/site'

/** Contact details, then the same groups as the menu. */
export async function Footer() {
  const [f, nav, lab] = await Promise.all([getFooter(), getNav(), getLab()])
  const columns = [
    ...nav.items.map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
    { title: 'Alte pagini', links: [...(nav.cta ? [nav.cta] : []), ...f.legal, { label: 'English', href: '/en' }] },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-lab">
            <Brand />
            <p>
              {lab.legalName}
              <Address lab={lab} />
            </p>
            <p>
              <Phones lab={lab} />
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
                      <A href={l.href}>{l.label}</A>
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
