import React from 'react'

import { getFooter, getHeader } from '@/components/site/content'
import { A, nb } from '@/components/site/ui'
import type { MenuLink } from '@/components/SiteMenu/SiteMenu'

/** The menu again (from header.json), contact details and the notice. */
export async function Footer() {
  const { items, cta } = await getHeader()
  const { contact, disclaimer } = await getFooter()
  const groups = items.filter((i) => i.children)
  const single = [...items.filter((i) => !i.children), cta] as MenuLink[]
  const list = (links: MenuLink[]) => (
    <ul>
      {links.map((l) => (
        <li key={l.href}>
          <A href={l.href}>{nb(l.label)}</A>
        </li>
      ))}
    </ul>
  )
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__columns">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-alb.svg" alt="Transilvania Golf Club" width={3992} height={2260} loading="lazy" />
            <address>
              {contact.place.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
            </address>
          </div>
          <nav aria-label="Pagini (subsol)" className="site-footer__nav">
            <div>
              <h2>Pagini</h2>
              {list(single)}
            </div>
            {groups.map((g) => (
              <div key={g.label}>
                <h2>{g.label}</h2>
                {list(g.children as MenuLink[])}
              </div>
            ))}
          </nav>
          <div>
            <h2>Contact</h2>
            <ul>
              {contact.phones.map((p) => (
                <li key={p.number}>
                  <a href={p.href}>{nb(p.number)}</a>
                </li>
              ))}
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              {contact.social.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="site-footer__note">
          {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
        </p>
      </div>
    </footer>
  )
}
