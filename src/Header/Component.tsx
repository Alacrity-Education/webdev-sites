import Link from 'next/link'
import React from 'react'
import { Mark } from '@/components/Mark'
import { getCompany, getGlobal } from '@/data/site'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[] }

export async function Header() {
  const [{ items }, c] = await Promise.all([getGlobal<Nav>('header'), getCompany()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label={`${c.name}, home page`} className="brand" href="/">
          <Mark className="brand-mark" />
          <span className="brand-name">
            <strong>Asix</strong> Design
          </span>
        </Link>
        <SiteMenu
          cta={{ label: c.phone, href: `tel:${c.phoneHref}` }}
          items={items}
          strings={{ nav: 'Main menu', open: 'Menu', close: 'Close', external: 'on another site' }}
        />
      </div>
    </header>
  )
}
