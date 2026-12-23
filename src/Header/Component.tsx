import Link from 'next/link'
import React from 'react'

import { Wordmark } from '@/components/Wordmark'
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
          <Wordmark />
          <span className="sr">, pagina iniziale</span>
        </Link>
        <SiteMenu
          cta={cta}
          items={items}
          strings={{ nav: 'Menu principale', open: 'Menu', close: 'Chiudi', external: 'su un altro sito' }}
        />
      </div>
    </header>
  )
}
