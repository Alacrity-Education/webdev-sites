import Link from 'next/link'
import React from 'react'

import { getCompany, getGlobal } from '@/data/site'
import { tel } from '@/utilities/phone'
import { type MenuItem, SiteMenu } from './SiteMenu'
import './site-menu.css'

export async function Header() {
  const [{ items }, { name, kind, phones }] = await Promise.all([getGlobal<{ items: MenuItem[] }>('header'), getCompany()])
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/">
          <b>{name}</b> <span>{kind}</span>
        </Link>
        <SiteMenu cta={{ label: phones[0]!, href: tel(phones[0]!) }} items={items} />
      </div>
    </header>
  )
}
