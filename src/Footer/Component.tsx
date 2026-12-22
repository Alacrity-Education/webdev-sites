import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { getFooter, getHeader } from '@/components/serafim/content'
import { Curve } from '@/components/serafim/Curve'
import { A, nb } from '@/components/serafim/ui'
import type { MenuItem, MenuLink } from '@/components/SiteMenu/SiteMenu'

const flat = (item: MenuItem): MenuLink[] =>
  (item.children ?? []).flatMap((c) => ('children' in c ? c.children : [c]))

const List: React.FC<{ title: string; links: MenuLink[]; wide?: boolean }> = ({ title, links, wide }) => (
  <nav aria-label={`${title} (subsol)`} className={wide ? 'site-footer__wide' : undefined}>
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
  const { contact, extra, disclaimer } = await getFooter()
  const single = items.filter((i) => i.href) as MenuLink[]
  return (
    <footer className="site-footer">
      <Curve kind="top" />
      <div className="wrap">
        <div className="site-footer__columns">
          <div>
            <Logo light />
            <address>
              {contact.address.map((l) => (
                <React.Fragment key={l}>
                  {nb(l)}
                  <br />
                </React.Fragment>
              ))}
              <a href={contact.phoneHref}>{contact.phone}</a>
              <br />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </address>
          </div>
          <List title="Pagini" links={[...single, ...extra]} />
          {items
            .filter((i) => i.children)
            .map((i) => (
              <List key={i.label} title={i.label} links={flat(i)} wide />
            ))}
        </div>
        <p className="site-footer__note">
          {disclaimer.text} <A href={disclaimer.href}>{disclaimer.label}</A>
        </p>
      </div>
    </footer>
  )
}
