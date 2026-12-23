import Link from 'next/link'
import React from 'react'
import { Logo } from '@/components/Logo'
import { getGlobal } from '@/data/site'
import { type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuLink[]; cta: MenuLink }

export async function Header() {
  const { items, cta } = await getGlobal<Nav>('header')
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Logo alt="Livco Design, prima pagină" />
        </Link>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
