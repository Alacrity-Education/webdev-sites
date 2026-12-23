import Link from 'next/link'
import React from 'react'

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
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Brushes & Brooms, pagina principală" height={140} src="https://brushesbrooms.ro/images/logo.gif" width={220} />
        </Link>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
