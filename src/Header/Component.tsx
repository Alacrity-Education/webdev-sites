import Link from 'next/link'
import React from 'react'

import { getCompany, getGlobal } from '@/data/site'
import { type MenuItem, type MenuLink, SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const [{ items, cta }, { name, kind, city }] = await Promise.all([getGlobal<{ items: MenuItem[]; cta?: MenuLink }>('header'), getCompany()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={`${name}, ${kind.toLowerCase()} ${city}`} height={890} src="/logo.svg" width={1530} />
        </Link>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
