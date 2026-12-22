import React from 'react'

import { getFooter, getHeader } from '@/components/arte/content'
import { A, nb } from '@/components/arte/ui'
import { Logo } from '@/components/Logo/Logo'
import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'

const flat = (item: MenuItem): MenuLink[] =>
  (item.children ?? []).flatMap((c) => ('children' in c ? c.children : [c]))

/** The menu again (from header.json), contact details and the notice. */
export async function Footer() {
  const { items, cta } = await getHeader()
  const { contact, disclaimer } = await getFooter()
  const single = [...items.filter((i) => i.href), cta]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__top">
          <Logo />
          <address>
            {contact.address.map((l) => (
              <React.Fragment key={l}>
                {l}
                <br />
              </React.Fragment>
            ))}
          </address>
          <p>
            <a href={contact.phoneHref}>{contact.phone}</a>
            <br />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
          <ul>
            {single.map((l) => (
              <li key={l.label}>
                <A href={l.href!}>{l.label}</A>
              </li>
            ))}
          </ul>
        </div>
        <div className="site-footer__columns">
          {items
            .filter((i) => i.children)
            .map((i) => (
              <nav key={i.label} aria-label={`${i.label} (subsol)`}>
                <h2>{i.label}</h2>
                <ul>
                  {flat(i).map((l) => (
                    <li key={l.label}>
                      <A href={l.href}>{nb(l.label)}</A>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
        </div>
        <p className="site-footer__note">
          {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
        </p>
      </div>
    </footer>
  )
}
