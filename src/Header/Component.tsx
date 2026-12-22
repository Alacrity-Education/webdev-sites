import Link from 'next/link'
import React from 'react'

import { getNav } from '@/site/data'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const { items } = await getNav()
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={784} src="/logo.svg" width={444} />
          <span>
            Ordinul Cavalerilor
            <br />
            de Mediaș
          </span>
        </Link>
        <SiteMenu items={items as MenuItem[]} />
      </div>
    </header>
  )
}
