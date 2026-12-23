import Link from 'next/link'
import React from 'react'
import { getCompany, getGlobal } from '@/data/site'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[] }

export async function Header() {
  const [{ items }, c] = await Promise.all([getGlobal<Nav>('header'), getCompany()])
  const phone = c.phones[0]!
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Consild, prima pagină" height={600} src="/logo.svg" width={2369} />
        </Link>
        <SiteMenu cta={{ label: phone.number, href: `tel:${phone.href}` }} items={items} />
      </div>
    </header>
  )
}
