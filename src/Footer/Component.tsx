import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { getFooter, getHeader } from '@/components/site/content'
import { A, nb } from '@/components/site/ui'
import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'

const flat = (item: MenuItem): MenuLink[] => (item.children ?? []).flatMap((c) => ('children' in c ? c.children : [c]))

const List: React.FC<{ title: string; links: MenuLink[] }> = ({ title, links }) => (
  <nav aria-label={`${title} (subsol)`}>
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
  const single = [{ label: 'Acasă', href: '/' }, cta, ...items.filter((i) => i.href)] as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__columns">
          <div>
            <Logo />
            <address>
              {contact.name}
              <br />
              {contact.address.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
              <a href={contact.phoneHref}>{nb(contact.phone)}</a>
            </address>
            <p>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
            <ul className="site-footer__single">
              {single.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          </div>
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
