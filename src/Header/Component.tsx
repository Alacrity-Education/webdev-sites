import Link from 'next/link'
import React from 'react'

import { getNav } from '@/site/data'
import { Enescu } from '@/site/ui'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const { items, cta } = await getNav()
  return (
    <header className="site-header">
      <div className="header-row">
        <Link className="brand" href="/">
          <Enescu />
          <span>
            Școala Populară de Arte
            <br />
            „George Enescu” Botoșani
          </span>
        </Link>
        <SiteMenu cta={cta} items={items as MenuItem[]} />
      </div>
    </header>
  )
}
