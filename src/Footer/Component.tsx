import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { getFooter, getHeader } from '@/components/site/content'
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
  const { items } = await getHeader()
  const { contact, disclaimer } = await getFooter()
  const single = [{ label: 'Acasă', href: '/' }, ...items.filter((i) => i.href)] as MenuLink[]
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__columns">
          <div>
            <Logo />
            <p>{SITE_FULL_NAME}</p>
            <address>
              {contact.address.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
              <a href={contact.phoneHref}>{nb(contact.phone)}</a>
              <br />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </address>
            <p>
              {contact.social.map((s) => (
                <React.Fragment key={s.href}>
                  <A href={s.href}>{s.label}</A>
                  <br />
                </React.Fragment>
              ))}
            </p>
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
