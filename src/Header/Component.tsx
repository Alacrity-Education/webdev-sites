import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header() {
  const { items, cta } = await getGlobal<Nav>('header')
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Logo />
          <span className="sr">, home page</span>
        </Link>
        <SiteMenu cta={cta} items={items} strings={{ nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another website' }} />
      </div>
    </header>
  )
}
