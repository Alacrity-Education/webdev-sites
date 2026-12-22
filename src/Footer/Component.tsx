import React from 'react'

import { getFooter, getHeader, tel } from '@/components/site/content'
import { A, nb } from '@/components/site/ui'
import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'
import { SITE_FULL_NAME } from '@/utilities/siteMetadata'

const flat = (item: MenuItem): MenuLink[] =>
  (item.children ?? []).flatMap((c) => ('children' in c ? c.children : [c]))

const List: React.FC<{ title: string; links: MenuLink[] }> = ({ title, links }) => (
  <nav aria-label={`${title} (subsol)`} className={links.length > 8 ? 'site-footer__long' : undefined}>
    <h2>{title}</h2>
    <ul>
      {links.map((l) => (
        <li key={l.label}>
          <A href={l.href}>{nb(l.label)}</A>
        </li>
      ))}
    </ul>
  </nav>
)

/** The menu again (from header.json), contact details and the notice. */
export async function Footer() {
  const { items, cta } = await getHeader()
  const { contact, disclaimer } = await getFooter()
  const single = [{ label: 'Acasă', href: '/' }, ...items.filter((i) => i.href), cta] as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__columns">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/emblema.webp" alt="" width={64} height={64} loading="lazy" />
            <p>{SITE_FULL_NAME}</p>
            <address>
              {contact.address.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
              {contact.phones
                .filter((p) => p.label !== 'Fax')
                .map((p) => (
                  <React.Fragment key={p.number}>
                    <a href={tel(p.number)}>{nb(p.number)}</a>
                    <br />
                  </React.Fragment>
                ))}
              {contact.emails.map((e) => (
                <React.Fragment key={e.address}>
                  <a href={`mailto:${e.address}`}>{e.address}</a>
                  <br />
                </React.Fragment>
              ))}
            </address>
          </div>
          <List title="Pagini" links={single} />
          {items
            .filter((i) => i.children)
            .map((i) => (
              <List key={i.label} title={i.label} links={flat(i)} />
            ))}
        </div>
        <p className="site-footer__note">
          {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
        </p>
      </div>
    </footer>
  )
}
