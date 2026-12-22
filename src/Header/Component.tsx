import Link from 'next/link'
import React from 'react'

import { getCompany, getGlobal } from '@/data/site'
import { tel } from '@/utilities/siteMetadata'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header() {
  const [{ items, cta }, c] = await Promise.all([getGlobal<Nav>('header'), getCompany()])
  const phone = c.phones[0]!
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Ortodac, pagina principală" height={322} src="/logo.svg" width={1060} />
        </Link>
        <a className="header-phone" href={tel(phone)}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d="M5 3h4l2 5-2.500 2a13 13 0 0 0 5.500 5.500l2-2.500 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z" fill="currentColor" />
          </svg>
          <span className="header-phone-text">
            <span className="sr">Sunați </span>
            {phone}
          </span>
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
