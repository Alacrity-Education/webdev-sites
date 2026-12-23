import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import { PHONES } from '@/utilities/siteMetadata'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header() {
  const { items, cta } = await getGlobal<Nav>('header')
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Logo alt="Valvery, fabrica de ambalaje: pagina de început" />
        </Link>
        <a className="header-phone" href={PHONES[0].href}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1Z" fill="currentColor" />
          </svg>
          <span className="sr">Telefon: </span>
          <span className="header-number">{PHONES[0].text}</span>
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
