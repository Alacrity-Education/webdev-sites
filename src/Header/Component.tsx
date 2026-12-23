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
        <Link aria-label={`${c.name}, pagina principală`} className="brand" href="/">
          <Logo />
        </Link>
        <SiteMenu cta={{ label: c.phone, href: `tel:${c.phoneHref}` }} items={items} />
      </div>
    </header>
  )
}
