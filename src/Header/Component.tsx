import Link from 'next/link'
import React from 'react'

import { Mark } from '@/components/Mark'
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
          <Mark />
          <span>
            Centrul de Îngrijire <span className="brand-name">Alinare Mică</span>
          </span>
        </Link>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
