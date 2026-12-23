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
        <a className="brand" href="/">
          <img alt="LUSOR SRL, prima pagină" height={680} src="/lusor.svg" width={4906} />
        </a>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
