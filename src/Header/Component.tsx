import Link from 'next/link'
import React from 'react'

import { getNav } from '@/heniu/data'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const { items, cta } = await getNav()
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <span>Școala de șoferi</span> <strong>HENIU</strong>
        </Link>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
