import Link from 'next/link'
import React from 'react'

import { getNav } from '@/site/data'
import { Gate } from '@/site/ui'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const { items } = await getNav()
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Gate />
          <span>
            Școala Populară de Arte
            <br />
            „Tudor Jarda” Cluj-Napoca
          </span>
        </Link>
        <SiteMenu items={items as MenuItem[]} />
      </div>
    </header>
  )
}
