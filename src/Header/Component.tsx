import Link from 'next/link'
import React from 'react'

import { getNav } from '@/bjcs/data'
import { Mark } from '@/bjcs/Mark'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

/** Marks links that leave the site, so the content file does not have to. */
const link = (l: { label: string; href: string }): MenuLink => ({
  label: l.label,
  href: l.href,
  external: /^https?:/.test(l.href),
})

export async function Header() {
  const { items, cta } = await getNav()
  return (
    <header className="site-header">
      <div className="header-row">
        <Link className="brand" href="/">
          <Mark />
          <span>
            Biblioteca Județeană
            <strong>„Paul Iorgovici”</strong>
            Caraș-Severin
          </span>
        </Link>
        <SiteMenu
          cta={link(cta)}
          items={items.map(
            (i): MenuItem =>
              i.children
                ? { label: i.label, children: i.children.map(link) }
                : link({ label: i.label, href: i.href! }),
          )}
        />
      </div>
    </header>
  )
}
