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
          <img alt="Energo Proiect Consult, prima pagină" height={62} src="/logo.svg" width={331} />
        </Link>
        <SiteMenu cta={{ label: phone.number, href: `tel:${phone.href}` }} items={items} />
      </div>
    </header>
  )
}
