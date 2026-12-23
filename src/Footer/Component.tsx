import React from 'react'
import type { MenuGroup, MenuLink } from '@/Header/SiteMenu'
import { Brand } from '@/components/Brand'
import { A } from '@/components/Md'
import { getClinic, getGlobal, getNav } from '@/data/site'
import { tel } from '@/utilities/phone'

type FooterData = { more: MenuLink[]; notice: string }

/** Contact details, then the same groups as the menu. */
export async function Footer() {
  const [f, nav, { contact, official }] = await Promise.all([getGlobal<FooterData>('footer'), getNav(), getClinic()])
  const groups = nav.items.filter((i) => i.children)
  const columns = [
    ...groups.map((i) => ({
      title: i.label,
      links: (i.children as (MenuLink | MenuGroup)[]).flatMap((c) => ('children' in c ? c.children : [c])),
    })),
    { title: 'Alte pagini', links: [...(nav.items.filter((i) => !i.children) as MenuLink[]), ...f.more] },
  ]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-clinic">
            <Brand />
            <address>
              {contact.address.map((l) => (
                <span className="line" key={l}>
                  {l}
                </span>
              ))}
            </address>
            <p>
              <a className="phone" href={tel(contact.phone)}>
                {contact.phone}
              </a>
              <a className="phone" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </p>
            <p>{contact.hours}</p>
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
          {f.notice} <a href={official.url}>{official.label}</a>
        </p>
      </div>
    </footer>
  )
}
