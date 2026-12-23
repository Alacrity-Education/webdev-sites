import Link from 'next/link'
import React from 'react'
import { Logo } from '@/components/Logo'
import { getCompany, getGlobal } from '@/data/site'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[] }

export async function Header() {
  const [{ items }, c] = await Promise.all([getGlobal<Nav>('header'), getCompany()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link aria-label={`${c.name}, prima pagină`} className="brand" href="/">
          <Logo className="brand-mark" />
          <span className="brand-name">{c.name}</span>
        </Link>
        <SiteMenu
          cta={{ label: c.phone, href: `tel:${c.phoneHref}` }}
          items={items}
          strings={{ nav: 'Meniu principal', open: 'Meniu', close: 'Închide', external: 'pe alt site' }}
        />
      </div>
    </header>
  )
}
