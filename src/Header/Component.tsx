import Link from 'next/link'
import React from 'react'

import { getNav } from '@/site/data'
import { Easel } from '@/site/ui'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const { items, cta } = await getNav()
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Easel />
          <span>
            Școala Populară
            <br />
            de Arte Tulcea
          </span>
        </Link>
        <SiteMenu cta={cta} items={items as MenuItem[]} />
      </div>
    </header>
  )
}
