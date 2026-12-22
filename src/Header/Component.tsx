import Link from 'next/link'
import React from 'react'

import { getBar, getGlobal } from '@/data/site'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[] }

export async function Header() {
  const [{ items }, bar] = await Promise.all([getGlobal<Nav>('header'), getBar()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {bar.name}
          <span className="sr">, prima pagină</span>
        </Link>
        <SiteMenu items={items} />
      </div>
    </header>
  )
}
