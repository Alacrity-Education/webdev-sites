import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getCompany, getGlobal } from '@/data/site'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header() {
  const [{ items, cta }, c] = await Promise.all([getGlobal<Nav>('header'), getCompany()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Logo alt="EdilCom, pagina de început" />
        </Link>
        <a className="header-phone" href={c.mobile.href}>
          <svg aria-hidden="true" height="20" viewBox="0 0 24 24" width="20">
            <path d="M6.6 2.5 9.4 3l1.3 4.6-2.3 1.9a13 13 0 0 0 6.1 6.1l1.9-2.3 4.6 1.3.5 2.8C21.7 19.2 20.3 21 18.5 21 10 21 3 14 3 5.5 3 3.7 4.8 2.3 6.6 2.5Z" fill="currentColor" />
          </svg>
          <span className="sr">Sunați la </span>
          <span className="header-phone-text">{c.mobile.label}</span>
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
