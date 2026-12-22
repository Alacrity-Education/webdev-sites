import Link from 'next/link'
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
        <Link className="brand" href="/">
          {/* The drawing from the foundation's letterhead */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={159} src="/images/logo-familia.webp" width={300} />
          <span>
            <span className="brand-name">Fundația Familia</span> Galați
          </span>
        </Link>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
