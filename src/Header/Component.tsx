import Link from 'next/link'
import React from 'react'

import { Mark } from '@/components/Mark'
import { getCompany, getGlobal } from '@/data/site'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[]; cta: MenuLink }

export async function Header() {
  const [{ items, cta }, c] = await Promise.all([getGlobal<Nav>('header'), getCompany()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label={`${c.name}, prima pagină`} className="brand" href="/">
          <Mark />
          <span>
            {c.name}
            <small>{c.kind}</small>
          </span>
        </Link>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
