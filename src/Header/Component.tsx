import Link from 'next/link'
import React from 'react'
import { getCompany, getGlobal } from '@/data/site'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export type Nav = { items: MenuItem[] }

export async function Header() {
  const [{ items }, c] = await Promise.all([getGlobal<Nav>('header'), getCompany()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="Proexrom, prima pagină" height={265} src="/images/logo-proexrom.svg" width={459} />
        </Link>
        <SiteMenu cta={{ label: c.phone, href: `tel:${c.phoneHref}` }} items={items} />
      </div>
    </header>
  )
}
