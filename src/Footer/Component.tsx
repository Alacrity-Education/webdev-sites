import React from 'react'
import { Address, Phones } from '@/blocks/Contact'
import type { MenuLink } from '@/Header/SiteMenu'
import { Brand } from '@/components/Brand'
import { A } from '@/components/Md'
import { getClinic, getFooter, getNav } from '@/data/site'

/** Contact details, then the same groups as the menu. The items without a group stand together in the first column. */
export async function Footer() {
  const [f, nav, clinic] = await Promise.all([getFooter(), getNav(), getClinic()])
  const single = [...nav.items.filter((i) => !i.children), nav.cta] as MenuLink[]
  const columns = [
    ...nav.items.filter((i) => i.children).map((i) => ({ title: i.label, links: i.children as MenuLink[] })),
    { title: 'Alte pagini', links: single },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-clinic">
            <Brand />
            <p>
              <Address clinic={clinic} />
            </p>
            <p>
              <Phones clinic={clinic} />
              <a className="phone" href={`mailto:${clinic.contact.email}`}>
                {clinic.contact.email}
              </a>
            </p>
            <p className="footer-legal">
              {clinic.legalName}
              <span className="line">{clinic.registration}</span>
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
          {f.notice} <a href={clinic.official.url}>{clinic.official.label}</a>
        </p>
      </div>
    </footer>
  )
}
