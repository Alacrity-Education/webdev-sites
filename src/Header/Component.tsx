import Link from 'next/link'
import React from 'react'

import { Mark } from '@/components/Mark'
import { getClinic, getNav } from '@/data/site'
import { SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const [{ items, cta }, { name, city }] = await Promise.all([getNav(), getClinic()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <Mark />
          <span>
            {name} <small>Stomatologie, {city}</small>
          </span>
        </Link>
        <SiteMenu cta={cta} items={items} />
      </div>
    </header>
  )
}
